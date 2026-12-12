import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import Glp1DailyChecklist from "./Glp1DailyChecklist";
import {
  GLP1_DAILY_CHECKLIST_ID,
  GLP1_DAILY_CHECKLIST_INTRO,
  GLP1_DAILY_CHECKLIST_ITEMS,
} from "@/data/glp1-daily-checklist";

const INTRO = "A simple daily checklist for anyone on a GLP-1 medicine:";
const ITEMS = [
  "Protein at every meal, eaten first. Appetite is smaller on these medicines, so it's easy to fill up before the protein gets in.",
  "A protein shake when meals fall short. Most people undershoot their protein target on these medicines.",
  "Fiber every day, from vegetables, beans, fruit or a supplement. It helps with the constipation that is common early on.",
  "Fluids through the day. Thirst can fade along with appetite.",
  "A daily multivitamin. Eating less food means taking in fewer vitamins and minerals.",
  "Strength training a few times a week. It builds strength and helps limit muscle loss while the weight comes off.",
];

describe("GLP-1 daily checklist", () => {
  it("renders the card with its id and test id", () => {
    render(<Glp1DailyChecklist />);
    const card = document.getElementById("glp1-daily-checklist");
    expect(card).not.toBeNull();
    expect(card).toBe(screen.getByTestId("glp1-daily-checklist"));
    expect(card).toHaveClass("scroll-mt-24");
    expect(card).toHaveAttribute("aria-labelledby", "glp1-daily-checklist-intro");
  });

  it("renders the intro verbatim", () => {
    render(<Glp1DailyChecklist />);
    const intro = screen.getByText(INTRO);
    expect(intro).toHaveAttribute("id", "glp1-daily-checklist-intro");
  });

  it("renders exactly six verbatim items in an ordered list", () => {
    render(<Glp1DailyChecklist />);
    const list = screen.getByTestId("glp1-daily-checklist").querySelector("ol");
    expect(list).not.toBeNull();
    const items = Array.from(list!.querySelectorAll("li"));
    expect(items).toHaveLength(6);
    expect(list!.children).toHaveLength(6);
    items.forEach((li, i) => expect(li.textContent).toBe(ITEMS[i]));
  });

  it("keeps the data module identical to the approved text", () => {
    expect(GLP1_DAILY_CHECKLIST_ID).toBe("glp1-daily-checklist");
    expect(GLP1_DAILY_CHECKLIST_INTRO).toBe(INTRO);
    expect([...GLP1_DAILY_CHECKLIST_ITEMS]).toEqual(ITEMS);
  });
});
