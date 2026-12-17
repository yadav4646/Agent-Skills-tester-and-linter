import { describe, expect, it } from "vitest";
import { createProgram, VERSION } from "../src/index.js";

describe("cli", () => {
  it("reports the package version", () => {
    const program = createProgram();
    expect(program.version()).toBe(VERSION);
  });

  it("registers the lint, scan and eval commands", () => {
    const names = createProgram().commands.map((c) => c.name());
    expect(names).toEqual(["lint", "scan", "eval"]);
  });
});
