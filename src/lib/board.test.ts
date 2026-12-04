import { describe, expect, it } from "vitest";
import { BOARD_COLUMNS } from "@/lib/board";
import { REQUIREMENT_STATUSES, type RequirementStatus } from "@/lib/requirements";

describe("BOARD_COLUMNS", () => {
  it("maps each API status onto one analyst-facing column", () => {
    const statuses: Array<RequirementStatus | null> = [null, ...REQUIREMENT_STATUSES];

    for (const status of statuses) {
      const matches = BOARD_COLUMNS.filter((column) => column.matches(status));
      expect(matches).toHaveLength(1);
    }

    expect(BOARD_COLUMNS.find((column) => column.matches("nations_review"))?.label).toBe(
      "Regional review",
    );
    expect(BOARD_COLUMNS.find((column) => column.matches("withdrawn"))?.label).toBe("Closed");
    expect(BOARD_COLUMNS.find((column) => column.matches(null))?.label).toBe("New");
  });
});
