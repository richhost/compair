import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { API } from "typescript/async";
import {
  isIdentifier,
  isInterfaceDeclaration,
  isPropertySignatureDeclaration,
} from "typescript/ast/is";
import { propsRows } from "../docs/src/data/api.js";

const repoRoot = path.resolve(import.meta.dirname, "..");
const rootTsc = path.join(repoRoot, "node_modules", ".bin", "tsc");
const svelteCheck = path.join(
  repoRoot,
  "packages",
  "svelte",
  "node_modules",
  ".bin",
  "svelte-check",
);

function run(cmd: string, args: string[], cwd: string, label: string) {
  const res = spawnSync(cmd, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  if (res.status !== 0) {
    console.error(`[check-examples] FAIL: ${label}`);
    if (res.stdout) console.error(res.stdout.trim());
    if (res.stderr) console.error(res.stderr.trim());
    process.exit(res.status ?? 1);
  }
  console.log(`[check-examples] OK: ${label}`);
}

// 1. Typecheck core, react, solid examples
for (const pkg of ["core", "react", "solid"] as const) {
  run(
    rootTsc,
    ["-p", "tsconfig.examples.json", "--noEmit"],
    path.join(repoRoot, "packages", pkg),
    `@compair/${pkg} example`,
  );
}

// 2. Typecheck svelte example
run(
  svelteCheck,
  ["--tsconfig", "./tsconfig.examples.json"],
  path.join(repoRoot, "packages", "svelte"),
  "@compair/svelte example",
);

// 3. Parse + compile + typecheck vue example
{
  const vueDir = path.join(repoRoot, "packages", "vue");
  const req = createRequire(path.join(vueDir, "package.json"));
  const sfc = req("vue/compiler-sfc") as typeof import("vue/compiler-sfc");
  const vueFile = path.join(vueDir, "examples", "basic.vue");
  const source = readFileSync(vueFile, "utf8");
  const { descriptor, errors } = sfc.parse(source, { filename: vueFile });

  if (errors.length > 0) {
    console.error("[check-examples] FAIL: @compair/vue SFC parse", errors);
    process.exit(1);
  }

  const compiled = sfc.compileScript(descriptor, {
    id: "compair-example",
    inlineTemplate: false,
  });

  if (descriptor.template) {
    const tpl = sfc.compileTemplate({
      source: descriptor.template.content,
      filename: vueFile,
      id: "compair-example",
      compilerOptions: { bindingMetadata: compiled.bindings },
    });
    if (tpl.errors.length > 0) {
      console.error("[check-examples] FAIL: @compair/vue template", tpl.errors);
      process.exit(1);
    }
  }

  const tempTs = path.join(vueDir, ".example-check.ts");
  const tempTsconfig = path.join(vueDir, ".tsconfig.example-check.json");
  try {
    writeFileSync(tempTs, compiled.content, "utf8");
    writeFileSync(
      tempTsconfig,
      JSON.stringify({
        extends: "./tsconfig.json",
        include: [".example-check.ts"],
      }),
      "utf8",
    );
    run(
      rootTsc,
      ["-p", ".tsconfig.example-check.json", "--noEmit"],
      vueDir,
      "@compair/vue example",
    );
  } finally {
    rmSync(tempTs, { force: true });
    rmSync(tempTsconfig, { force: true });
  }
}

// 4. API parity check: CompareSliderOptions keys vs docs/src/data/api.ts propsRows
{
  const typesPath = path.join(repoRoot, "packages", "core", "src", "types.ts");
  const typesSource = readFileSync(typesPath, "utf8");
  const api = new API();
  const coreKeys: string[] = [];
  try {
    const retained = await api.createSourceFile(typesPath, typesSource);
    try {
      for (const node of retained.sourceFile.statements) {
        if (
          isInterfaceDeclaration(node) &&
          node.name.text === "CompareSliderOptions"
        ) {
          for (const member of node.members) {
            if (
              isPropertySignatureDeclaration(member) &&
              isIdentifier(member.name)
            ) {
              coreKeys.push(member.name.text);
            }
          }
        }
      }
    } finally {
      await retained.dispose();
    }
  } finally {
    await api.close();
  }

  const docKeys = propsRows.map((row) => row.name);
  const missingInDocs = coreKeys.filter((k) => !docKeys.includes(k));
  const extraInDocs = docKeys.filter((k) => !coreKeys.includes(k));

  if (missingInDocs.length > 0 || extraInDocs.length > 0) {
    console.error("[check-examples] FAIL: API parity mismatch");
    if (missingInDocs.length > 0) {
      console.error("  Missing in docs/src/data/api.ts:", missingInDocs);
    }
    if (extraInDocs.length > 0) {
      console.error("  Extra in docs/src/data/api.ts:", extraInDocs);
    }
    process.exit(1);
  }
  console.log(
    `[check-examples] OK: API parity (${coreKeys.length} CompareSliderOptions keys)`,
  );
}
