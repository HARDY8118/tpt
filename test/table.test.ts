import { mkdtempSync, rmSync, writeFileSync } from "fs";
import { tmpdir } from "os";
import { join } from "path";
import tpt from "../src/tpt";

function render(table: object) {
  const dir = mkdtempSync(join(tmpdir(), "tpt-table-"));
  const file = join(dir, "slides.json");
  const write = jest.spyOn(process.stdout, "write").mockReturnValue(true);
  try {
    const slides = [{ content: [{ type: "table", ...table }] }];
    writeFileSync(file, JSON.stringify({ slides }));
    new tpt(file).nextSlide();
    // Skip the screen clear that precedes every slide.
    return write.mock.calls.slice(1).map(([chunk]) => chunk).join("");
  } finally {
    write.mockRestore();
    rmSync(dir, { recursive: true, force: true });
  }
}

test("tables align wide characters and preserve zero and empty cells", () => {
  expect(
    render({ headers: ["City", "Sum"], items: [["東京", 0], ["A", ""]] })
  ).toBe("| City | Sum |\n|------|-----|\n| 東京 | 0   |\n| A    |     |\n");
});

test("tables can have one column and no headers", () => {
  expect(render({ items: [[-1], ["abc"]] })).toBe("| -1  |\n| abc |\n");
});

test.each([
  {},
  { items: [] },
  { items: [[]] },
  { items: [1, 2] },
  { items: [[1, 2], [3]] },
  { items: [[null]] },
  { items: [["two\nlines"]] },
  { items: [[1]], headers: ["a", "b"] },
  { items: [[1]], headers: [1] },
])("rejects invalid table data %p", table => {
  expect(() => render(table)).toThrow("Invalid table");
});
