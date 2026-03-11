import { computeStatusCounts } from "../prospect-helpers";
import { STATUSES } from "../../shared/schema";

describe("computeStatusCounts", () => {
  test("returns zero for every status when prospects array is empty", () => {
    const counts = computeStatusCounts([], STATUSES);
    for (const status of STATUSES) {
      expect(counts[status]).toBe(0);
    }
  });

  test("counts a single prospect in the correct status bucket", () => {
    const counts = computeStatusCounts(
      [{ status: "Applied" }],
      STATUSES,
    );
    expect(counts["Applied"]).toBe(1);
    expect(counts["Bookmarked"]).toBe(0);
  });

  test("counts multiple prospects spread across different statuses", () => {
    const prospects = [
      { status: "Bookmarked" },
      { status: "Bookmarked" },
      { status: "Applied" },
      { status: "Interviewing" },
      { status: "Offer" },
    ];
    const counts = computeStatusCounts(prospects, STATUSES);
    expect(counts["Bookmarked"]).toBe(2);
    expect(counts["Applied"]).toBe(1);
    expect(counts["Interviewing"]).toBe(1);
    expect(counts["Offer"]).toBe(1);
    expect(counts["Phone Screen"]).toBe(0);
    expect(counts["Rejected"]).toBe(0);
    expect(counts["Withdrawn"]).toBe(0);
  });

  test("includes every status key in the returned object", () => {
    const counts = computeStatusCounts([], STATUSES);
    const returnedStatuses = Object.keys(counts).sort();
    const expectedStatuses = [...STATUSES].sort();
    expect(returnedStatuses).toEqual(expectedStatuses);
  });

  test("ignores prospects with an unknown status", () => {
    const counts = computeStatusCounts(
      [{ status: "UnknownStatus" }],
      STATUSES,
    );
    const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
    expect(total).toBe(0);
  });
});
