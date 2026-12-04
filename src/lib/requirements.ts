export const REQUIREMENT_STATUSES = [
  "new",
  "nations_review",
  "assessed",
  "withdrawn",
] as const;

export type RequirementStatus = (typeof REQUIREMENT_STATUSES)[number];

export type Requirement = {
  id: string;
  version: number;
  title: string | null;
  department: string | null;
  priority: number | null;
  status: RequirementStatus | null;
  receivedAt: string;
};

export type RequirementPatch = Partial<
  Pick<Requirement, "title" | "department" | "priority" | "status">
>;

export const STATUS_OPTIONS: { value: RequirementStatus; label: string }[] = [
  { value: "new", label: "New" },
  { value: "nations_review", label: "Regional review" },
  { value: "assessed", label: "Assessed" },
  { value: "withdrawn", label: "Closed" },
];

export const PRIORITY_OPTIONS = [1, 2, 3, 4, 5] as const;

const STATUS_SET: ReadonlySet<string> = new Set(REQUIREMENT_STATUSES);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseNullableString(value: unknown): string | null {
  if (value === null) {
    return null;
  }

  if (typeof value === "string") {
    return value;
  }

  throw new Error("Requirements could not be loaded.");
}

function parseStatus(value: unknown): RequirementStatus | null {
  if (value === null) {
    return null;
  }

  if (typeof value === "string" && STATUS_SET.has(value)) {
    return value as RequirementStatus;
  }

  throw new Error("Requirements could not be loaded.");
}

function parsePriority(value: unknown): number | null {
  if (value === null) {
    return null;
  }

  if (typeof value === "number" && Number.isInteger(value)) {
    return value;
  }

  throw new Error("Requirements could not be loaded.");
}

function parseRequirement(value: unknown): Requirement {
  if (!isRecord(value)) {
    throw new Error("Requirements could not be loaded.");
  }

  if (typeof value.id !== "string" || value.id.length === 0) {
    throw new Error("Requirements could not be loaded.");
  }

  if (typeof value.version !== "number" || !Number.isInteger(value.version)) {
    throw new Error("Requirements could not be loaded.");
  }

  if (typeof value.receivedAt !== "string") {
    throw new Error("Requirements could not be loaded.");
  }

  return {
    id: value.id,
    version: value.version,
    title: parseNullableString(value.title),
    department: parseNullableString(value.department),
    priority: parsePriority(value.priority),
    status: parseStatus(value.status),
    receivedAt: value.receivedAt,
  };
}

export function parseRequirements(value: unknown): Requirement[] {
  if (!Array.isArray(value)) {
    throw new Error("Requirements could not be loaded.");
  }

  return value.map(parseRequirement);
}

export function formatReceivedDate(iso: string): string {
  const date = new Date(iso);

  if (Number.isNaN(date.getTime())) {
    return iso;
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(date);
}

export function priorityColors(priority: number): {
  background: string;
  color: string;
} {
  if (priority === 1) {
    return { background: "#137333", color: "#ffffff" };
  }

  if (priority >= 2 && priority <= 4) {
    return { background: "#b06000", color: "#ffffff" };
  }

  if (priority === 5) {
    return { background: "#b3261e", color: "#ffffff" };
  }

  return { background: "#5f6368", color: "#ffffff" };
}
