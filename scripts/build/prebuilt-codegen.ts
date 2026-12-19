/**
 * Stands in for the code generators that only bun can run (the `codegen_bun`
 * rule) when there is no bun for the build host yet: copies their outputs
 * from a tree another machine generated with `--mode=codegen` for this
 * target. Selected with $BUN_PREBUILT_CODEGEN (see codegen.ts).
 *
 *   <jsRuntime> prebuilt-codegen.ts <prebuilt build/ dir> <buildDir> <outputs...>
 *
 * The prebuilt tree is the generating machine's `build/` directory:
 * `<profile>-codegen/{codegen,js}` and `types/`, plus `source/` for the
 * few files the generators write into the source tree.
 */
import { cpSync, existsSync, mkdirSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";

const [prebuilt, buildDir, ...outputs] = process.argv.slice(2);
if (prebuilt === undefined || buildDir === undefined) {
  throw new Error("usage: prebuilt-codegen.ts <prebuilt build dir> <buildDir> <outputs...>");
}
const profile = readdirSync(prebuilt).find(name => name.endsWith("-codegen"));
if (profile === undefined) throw new Error(`no <profile>-codegen directory in ${prebuilt}`);

for (const out of outputs) {
  const abs = resolve(buildDir, out);
  const rel = relative(buildDir, abs);
  // Outputs are under buildDir, beside it in build/ (types/), or in the source tree (`source/` in the prebuilt tree).
  const up = `..${sep}`;
  const from = rel.startsWith(up + up)
    ? join(prebuilt, "source", rel.slice(6))
    : rel.startsWith(up)
      ? join(prebuilt, rel.slice(3))
      : join(prebuilt, profile, rel);
  if (!existsSync(from)) throw new Error(`prebuilt codegen has no ${rel} (looked for ${from})`);
  mkdirSync(dirname(abs), { recursive: true });
  cpSync(from, abs);
}
// The generators also write files their edges do not declare (BunBuiltinNames+extras.h, the bundled modules in
// js/ that debug builds read at run time): bring over whatever is not there yet.
for (const dir of ["codegen", "js"]) {
  const from = join(prebuilt, profile, dir);
  if (existsSync(from)) cpSync(from, join(buildDir, dir), { recursive: true, force: false });
}
