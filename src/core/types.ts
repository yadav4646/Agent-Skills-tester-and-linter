export type Severity = "info" | "warn" | "error" | "critical";

export interface Location {
  file: string;
  line?: number;
  column?: number;
}

export interface Finding {
  ruleId: string;
  severity: Severity;
  message: string;
  location: Location;
  hint?: string;
}

export interface CommandResult {
  findings: Finding[];
  exitCode: number;
}
