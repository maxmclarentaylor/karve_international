import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import TriageBoard from "@/components/triage-board";
import requirements from "@/data/requirements.json";
import type { Requirement } from "@/lib/requirements";

function jsonResponse(body: unknown, status = 200) {
  return Response.json(body, { status });
}

function mockFetch(handler: (init?: RequestInit) => Promise<Response> | Response) {
  vi.stubGlobal(
    "fetch",
    vi.fn((_input: RequestInfo | URL, init?: RequestInit) => {
      if (init?.signal?.aborted) {
        return Promise.reject(new DOMException("The operation was aborted.", "AbortError"));
      }

      return handler(init);
    }),
  );
}

function card(id: string) {
  const label = screen.getByText(id);
  const article = label.closest("article");

  if (!(article instanceof HTMLElement)) {
    throw new Error(`No card for ${id}`);
  }

  return article;
}

function column(name: string) {
  return screen.getByRole("region", { name });
}

describe("TriageBoard", () => {
  beforeEach(() => {
    mockFetch(() => jsonResponse(requirements));
  });

  it("loads requirements into the column for each API status", async () => {
    render(<TriageBoard />);

    expect(await screen.findByText("REQ-0413")).toBeInTheDocument();

    expect(column("New")).toContainElement(card("REQ-0413"));
    expect(column("Regional review")).toContainElement(card("REQ-0412"));
    expect(column("Assessed")).toContainElement(card("REQ-0398"));
    expect(column("Closed")).toContainElement(card("REQ-0377"));

    expect(within(card("REQ-0412")).getByText("02/12/2026")).toBeInTheDocument();
    expect(within(card("REQ-0413")).getByText("03/12/2026")).toBeInTheDocument();
    expect(within(card("REQ-0398")).getByText("29/03/2026")).toBeInTheDocument();
    expect(within(card("REQ-0377")).getByText("14/10/2026")).toBeInTheDocument();
  });

  it("lets an analyst edit the title, department, and an existing priority", async () => {
    const user = userEvent.setup();
    render(<TriageBoard />);

    expect(await screen.findByText("REQ-0412")).toBeInTheDocument();

    const maritime = card("REQ-0412");
    const title = within(maritime).getByRole("textbox", { name: "Title" });
    await user.clear(title);
    await user.type(title, "Harbour surveillance");
    expect(title).toHaveValue("Harbour surveillance");

    const unassigned = card("REQ-0413");
    const department = within(unassigned).getByRole("textbox", { name: "Department" });
    expect(department).toHaveValue("");
    await user.type(department, "Maritime Capability");
    expect(department).toHaveValue("Maritime Capability");

    await user.click(within(maritime).getByRole("combobox", { name: "Priority" }));
    await user.click(await screen.findByRole("option", { name: "1" }));

    expect(within(maritime).getByRole("combobox", { name: "Priority" })).toHaveTextContent("1");
    expect(column("Regional review")).toContainElement(card("REQ-0412"));
  });

  it("moves a requirement when an analyst chooses a status", async () => {
    const unassigned: Requirement = {
      id: "REQ-0500",
      version: 1,
      title: "Unassigned sensor",
      department: null,
      priority: null,
      status: null,
      receivedAt: "2026-01-15T12:00:00Z",
    };
    mockFetch(() => jsonResponse([unassigned]));

    const user = userEvent.setup();
    render(<TriageBoard />);

    expect(await screen.findByText("REQ-0500")).toBeInTheDocument();
    expect(column("New")).toContainElement(card("REQ-0500"));

    await user.click(within(card("REQ-0500")).getByRole("combobox", { name: "Status" }));
    await user.click(await screen.findByRole("option", { name: "Closed" }));

    expect(column("Closed")).toContainElement(card("REQ-0500"));
    expect(within(column("New")).queryByText("REQ-0500")).not.toBeInTheDocument();
  });

  it("shows a load error and retries the request", async () => {
    let attempts = 0;
    mockFetch(() => {
      attempts += 1;
      if (attempts === 1) {
        return jsonResponse({ message: "unavailable" }, 500);
      }

      return jsonResponse(requirements);
    });

    const user = userEvent.setup();
    render(<TriageBoard />);

    expect(await screen.findByText("Requirements could not be loaded.")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("REQ-0398")).toBeInTheDocument();
    expect(column("Assessed")).toContainElement(card("REQ-0398"));
  });
});
