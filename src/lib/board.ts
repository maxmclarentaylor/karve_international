import type { RequirementStatus } from "@/lib/requirements";

export type BoardColumn = {
  key: string;
  label: string;
  matches: (status: RequirementStatus | null) => boolean;
};

export const BOARD_COLUMNS: BoardColumn[] = [
  {
    key: "new",
    label: "New",
    matches: (status) => status === null || status === "new",
  },
  {
    key: "regional-review",
    label: "Regional review",
    matches: (status) => status === "nations_review",
  },
  {
    key: "assessed",
    label: "Assessed",
    matches: (status) => status === "assessed",
  },
  {
    key: "closed",
    label: "Closed",
    matches: (status) => status === "withdrawn",
  },
];
