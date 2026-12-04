import { describe, expect, it } from "vitest";
import {
  formatReceivedDate,
  parseRequirements,
  priorityColors,
} from "@/lib/requirements";

describe("formatReceivedDate", () => {
  it("formats an instant as a UK calendar date", () => {
    expect(formatReceivedDate("2026-12-02T23:40:00Z")).toBe("02/12/2026");
    expect(formatReceivedDate("2026-03-29T00:30:00Z")).toBe("29/03/2026");
  });

  it("returns an unparseable value unchanged", () => {
    expect(formatReceivedDate("not-a-date")).toBe("not-a-date");
  });
});

describe("priorityColors", () => {
  it("uses green for 1, amber for 2 to 4, and red for 5", () => {
    expect(priorityColors(1).background).toBe("#137333");
    expect(priorityColors(2).background).toBe("#b06000");
    expect(priorityColors(3).background).toBe("#b06000");
    expect(priorityColors(4).background).toBe("#b06000");
    expect(priorityColors(5).background).toBe("#b3261e");
  });
});

describe("parseRequirements", () => {
  it("keeps null department, priority, and status", () => {
    const [requirement] = parseRequirements([
      {
        id: "REQ-0413",
        version: 2,
        title: "Sensor fusion",
        department: null,
        priority: null,
        status: null,
        receivedAt: "2026-12-03T08:05:00Z",
      },
    ]);

    expect(requirement).toMatchObject({
      id: "REQ-0413",
      department: null,
      priority: null,
      status: null,
    });
  });

  it("rejects a payload that is not a list", () => {
    expect(() => parseRequirements({ id: "REQ-0412" })).toThrow(
      "Requirements could not be loaded.",
    );
  });

  it("rejects an unknown status", () => {
    expect(() =>
      parseRequirements([
        {
          id: "REQ-0412",
          version: 7,
          title: "Surveillance",
          department: "Maritime Capability",
          priority: 5,
          status: "closed",
          receivedAt: "2026-12-02T23:40:00Z",
        },
      ]),
    ).toThrow("Requirements could not be loaded.");
  });
});
