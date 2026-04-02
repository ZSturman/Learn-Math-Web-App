import { getAllLessons, getRoadmapNodes, getTracks } from "@/lib/content";
import { validateCurriculum } from "@/lib/validation";

describe("curriculum architecture", () => {
  it("passes the curriculum validator", () => {
    expect(validateCurriculum()).toBe(true);
  });

  it("contains the expected breadth of tracks and lessons", () => {
    expect(getTracks()).toHaveLength(3);
    expect(getAllLessons()).toHaveLength(18);
    expect(getRoadmapNodes().length).toBeGreaterThan(10);
  });
});
