import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import Glp1MuscleNutrition from "./Glp1MuscleNutrition";
import {
  GLP1_MUSCLE_NUTRITION_ID,
  glp1MuscleNutrition,
} from "@/data/glp1-muscle-nutrition";

const EN = "\u2013";

const TITLE = "Preserving muscle and nutrition during GLP-1 therapy";
const GOALS =
  "Preserve strength, mobility, and nutritional intake on GLP-1 or dual GIP/GLP-1 agonists, especially in adults aged 65+ and those with frailty, weakness, or poor appetite.";
const FUNCTIONAL_MONITORING =
  "Screen for malnutrition at baseline and follow-up. Repeat handgrip and usual gait speed using the same method. Consider five-times sit-to-stand, SPPB, or Timed Up and Go. Investigate worsening function, more falls, or persistently poor intake and reassess the current dose and any planned increase.";
const PROTEIN_AND_EXERCISE = `Start near 1.2 g protein/kg/day in older adults. Consider 1.2${EN}1.6 g/kg/day during active weight loss when appropriate. Agree on a reference weight in obesity and individualize in CKD. Spread protein across meals, involve a dietitian if intake is poor, and add progressive resistance training 2${EN}3 days/week, with walking as tolerated.`;
const BODY_COMPOSITION =
  "Use DXA or BIA to estimate lean mass. Consider MRI or CT for muscle size and fat infiltration if results would change management. Interpret changes alongside strength and mobility.";
const HYPOGLYCAEMIA =
  "Review insulin and sulfonylureas and monitor glucose when starting or increasing therapy, especially if intake falls. The prescriber may need to reduce doses.";
const MULTIVITAMIN = `Consider a daily multivitamin${EN}mineral supplement if substantially reduced intake makes it difficult to meet nutritional needs.`;
const VITAMIN_B12 =
  "Consider testing with long-term metformin or PPI use, especially with anaemia or neuropathy.";
const IRON =
  "If anaemia or iron deficiency is suspected, check CBC, ferritin, and transferrin saturation. Treat confirmed deficiency and investigate its cause.";
const VITAMIN_D_AND_CALCIUM =
  "Assess intake, deficiency risk, and bone health. Test or supplement as indicated.";
const FOLATE_AND_MAGNESIUM = "Test selectively based on diet, symptoms, and medications.";

const PARAGRAPHS = [
  GOALS,
  FUNCTIONAL_MONITORING,
  PROTEIN_AND_EXERCISE,
  BODY_COMPOSITION,
  HYPOGLYCAEMIA,
  MULTIVITAMIN,
  VITAMIN_B12,
  IRON,
  VITAMIN_D_AND_CALCIUM,
  FOLATE_AND_MAGNESIUM,
];

const HEADINGS = [
  TITLE,
  "Goals",
  "Functional monitoring",
  "Protein and exercise",
  "Body composition",
  "Hypoglycaemia",
  "Multivitamin",
  "Targeted testing",
  "Vitamin B12",
  "Iron",
  "Vitamin D and calcium",
  "Folate and magnesium",
];

afterEach(() => {
  window.location.hash = "";
});

describe("GLP-1 muscle and nutrition data", () => {
  it("keeps Dr Varkey's wording, British spellings, and en-dashes", () => {
    const raw = readFileSync("src/data/glp1-muscle-nutrition.json", "utf8");
    expect(raw).toContain(`1.2${EN}1.6`);
    expect(raw).toContain(`2${EN}3`);
    expect(raw).toContain(`multivitamin${EN}mineral`);
    expect(raw).not.toContain("1.2-1.6");
    expect(raw).not.toContain("2-3 days");
    expect(raw).not.toContain("multivitamin-mineral");
    expect(raw).toContain("hypoglycaemia");
    expect(raw).not.toContain("hypoglycemia");
    expect(raw).toContain("anaemia");
    expect(raw).not.toContain("anemia");

    expect(glp1MuscleNutrition).toEqual({
      title: TITLE,
      goals: GOALS,
      functional_monitoring: FUNCTIONAL_MONITORING,
      protein_and_exercise: PROTEIN_AND_EXERCISE,
      body_composition: BODY_COMPOSITION,
      hypoglycaemia: HYPOGLYCAEMIA,
      multivitamin: MULTIVITAMIN,
      targeted_testing: {
        vitamin_B12: VITAMIN_B12,
        iron: IRON,
        vitamin_D_and_calcium: VITAMIN_D_AND_CALCIUM,
        folate_and_magnesium: FOLATE_AND_MAGNESIUM,
      },
    });
    expect(GLP1_MUSCLE_NUTRITION_ID).toBe("glp1-muscle-nutrition");
  });
});

describe("GLP-1 muscle and nutrition card", () => {
  it("renders the anchor and every sentence verbatim", () => {
    render(<Glp1MuscleNutrition />);
    const card = document.getElementById("glp1-muscle-nutrition");
    expect(card).not.toBeNull();
    expect(card).toBe(screen.getByTestId("glp1-muscle-nutrition"));
    expect(card).toHaveClass("scroll-mt-24");
    expect(card).toHaveAttribute("aria-labelledby", "glp1-muscle-nutrition-title");

    const headings = Array.from(card!.querySelectorAll("h2, h3, h4")).map((el) => el.textContent);
    expect(headings).toEqual(HEADINGS);
    expect(card!.querySelector("h2")).toHaveAttribute("id", "glp1-muscle-nutrition-title");

    const paragraphs = Array.from(card!.querySelectorAll("p")).map((el) => el.textContent);
    expect(paragraphs).toEqual(PARAGRAPHS);
    expect(card!.textContent).toBe(
      [
        TITLE,
        "Goals",
        GOALS,
        "Functional monitoring",
        FUNCTIONAL_MONITORING,
        "Protein and exercise",
        PROTEIN_AND_EXERCISE,
        "Body composition",
        BODY_COMPOSITION,
        "Hypoglycaemia",
        HYPOGLYCAEMIA,
        "Multivitamin",
        MULTIVITAMIN,
        "Targeted testing",
        "Vitamin B12",
        VITAMIN_B12,
        "Iron",
        IRON,
        "Vitamin D and calcium",
        VITAMIN_D_AND_CALCIUM,
        "Folate and magnesium",
        FOLATE_AND_MAGNESIUM,
      ].join(""),
    );
  });

  it("scrolls the anchor into view when the hash is set", () => {
    const scrollIntoView = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scrollIntoView;
    window.location.hash = "#glp1-muscle-nutrition";

    render(<Glp1MuscleNutrition />);

    expect(scrollIntoView).toHaveBeenCalledWith({ block: "start" });
    expect(document.getElementById("glp1-muscle-nutrition")).not.toBeNull();
    Element.prototype.scrollIntoView = original;
  });

  it("does not scroll when the hash is a different anchor", () => {
    const scrollIntoView = vi.fn();
    const original = Element.prototype.scrollIntoView;
    Element.prototype.scrollIntoView = scrollIntoView;
    window.location.hash = "#glp1-daily-checklist";

    render(<Glp1MuscleNutrition />);

    expect(scrollIntoView).not.toHaveBeenCalled();
    Element.prototype.scrollIntoView = original;
  });
});
