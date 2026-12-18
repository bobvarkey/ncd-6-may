import doc from "./glp1-muscle-nutrition.json";

export const GLP1_MUSCLE_NUTRITION_ID = "glp1-muscle-nutrition";

export type Glp1MuscleNutritionTargetedTesting = {
  vitamin_B12: string;
  iron: string;
  vitamin_D_and_calcium: string;
  folate_and_magnesium: string;
};

export type Glp1MuscleNutrition = {
  title: string;
  goals: string;
  functional_monitoring: string;
  protein_and_exercise: string;
  body_composition: string;
  hypoglycaemia: string;
  multivitamin: string;
  targeted_testing: Glp1MuscleNutritionTargetedTesting;
};

export const glp1MuscleNutrition: Glp1MuscleNutrition = doc;

export const GLP1_MUSCLE_NUTRITION_PROSE = [
  ["goals", "Goals"],
  ["functional_monitoring", "Functional monitoring"],
  ["protein_and_exercise", "Protein and exercise"],
  ["body_composition", "Body composition"],
  ["hypoglycaemia", "Hypoglycaemia"],
  ["multivitamin", "Multivitamin"],
] as const satisfies readonly (readonly [
  keyof Omit<Glp1MuscleNutrition, "title" | "targeted_testing">,
  string,
])[];

export const GLP1_MUSCLE_NUTRITION_TARGETED_TESTING = [
  ["vitamin_B12", "Vitamin B12"],
  ["iron", "Iron"],
  ["vitamin_D_and_calcium", "Vitamin D and calcium"],
  ["folate_and_magnesium", "Folate and magnesium"],
] as const satisfies readonly (readonly [keyof Glp1MuscleNutritionTargetedTesting, string])[];
