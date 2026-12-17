import { Command } from "commander";
import { VERSION } from "./version.js";

function notYetAvailable(name: string, milestone: string): () => void {
  return () => {
    process.stderr.write(`skillcheck ${name}: not available yet (planned for ${milestone}).\n`);
    process.exitCode = 2;
  };
}

export function createProgram(): Command {
  const program = new Command()
    .name("skillcheck")
    .description("Test, lint and security-scan Agent Skills.")
    .version(VERSION, "-v, --version");

  program
    .command("lint")
    .description("Check skills against the Agent Skills format and token budgets")
    .argument("[paths...]", "skill directories or repositories", ["."])
    .option("--json", "print machine-readable JSON")
    .action(notYetAvailable("lint", "v0.1"));

  program
    .command("scan")
    .description("Scan skills and agent instruction files for malicious instructions")
    .argument("[paths...]", "skill directories or repositories", ["."])
    .option("--json", "print machine-readable JSON")
    .option("--sarif <file>", "write a SARIF report")
    .action(notYetAvailable("scan", "v0.2"));

  program
    .command("eval")
    .description("A/B test whether a skill improves task success")
    .argument("[suite]", "eval suite file", "skillcheck.eval.yaml")
    .option("--runs <n>", "runs per task and arm")
    .option("--max-cost <usd>", "stop when estimated spend reaches this amount")
    .action(notYetAvailable("eval", "v0.3"));

  return program;
}
