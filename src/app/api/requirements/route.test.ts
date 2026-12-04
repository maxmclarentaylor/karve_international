import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/requirements/route";

describe("GET /api/requirements", () => {
  it("returns the requirements stored in the JSON file", async () => {
    const response = GET();
    const body: unknown = await response.json();

    expect(response.status).toBe(200);
    expect(body).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          id: "REQ-0412",
          status: "nations_review",
          priority: 5,
        }),
        expect.objectContaining({
          id: "REQ-0413",
          department: null,
          priority: null,
        }),
        expect.objectContaining({ id: "REQ-0377", status: "withdrawn" }),
      ]),
    );
  });
});
