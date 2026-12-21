# WebKit patches for AOT on ppc64le: work in progress

Not a release. These apply to oven-sh/WebKit after the six patches of
`bun-v1.5.0-ppc64` (`webkit-ppc64-001` to `006`), in the order of `series`.

- 0007 to 0021 and 0023: the AOT port (relocations, calls of operations,
  stubs, the tests of testaot). The machine back end is not written, and no
  image is loaded yet.
- 0022, 0025, 0026, 0028 and 0029: fixes to `MacroAssemblerPPC64.h`, which
  the released builds use too, and `testmasm` on ppc64le.
- 0024: the opcode generator in TypeScript, for builds from source on other
  CPUs.
- 0027: three predicates of the AOT run time.

0029 has not been reviewed nor run against the test files of bun.
