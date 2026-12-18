import { useEffect } from "react";
import { Card } from "@/components/ui/card";
import {
  GLP1_MUSCLE_NUTRITION_ID,
  GLP1_MUSCLE_NUTRITION_PROSE,
  GLP1_MUSCLE_NUTRITION_TARGETED_TESTING,
  glp1MuscleNutrition,
} from "@/data/glp1-muscle-nutrition";

const TITLE_ID = "glp1-muscle-nutrition-title";

export const Glp1MuscleNutrition = () => {
  useEffect(() => {
    if (window.location.hash !== `#${GLP1_MUSCLE_NUTRITION_ID}`) return;
    document.getElementById(GLP1_MUSCLE_NUTRITION_ID)?.scrollIntoView({ block: "start" });
  }, []);

  return (
    <Card
      id={GLP1_MUSCLE_NUTRITION_ID}
      data-testid="glp1-muscle-nutrition"
      className="p-4 sm:p-6 bg-card border border-border scroll-mt-24 min-w-0"
      aria-labelledby={TITLE_ID}
    >
      <h2 id={TITLE_ID} className="text-xl font-heading font-bold mb-4 text-foreground break-words">
        {glp1MuscleNutrition.title}
      </h2>
      <div className="space-y-5 min-w-0">
        {GLP1_MUSCLE_NUTRITION_PROSE.map(([key, label]) => (
          <section key={key} className="min-w-0 space-y-1">
            <h3 className="text-base font-semibold text-foreground">{label}</h3>
            <p className="text-base text-foreground break-words">{glp1MuscleNutrition[key]}</p>
          </section>
        ))}
        <section className="min-w-0 space-y-3">
          <h3 className="text-base font-semibold text-foreground">Targeted testing</h3>
          <div className="space-y-3 min-w-0">
            {GLP1_MUSCLE_NUTRITION_TARGETED_TESTING.map(([key, label]) => (
              <div key={key} className="min-w-0 space-y-1 border-l-2 border-border pl-3">
                <h4 className="text-base font-semibold text-foreground break-words">{label}</h4>
                <p className="text-base text-foreground break-words">
                  {glp1MuscleNutrition.targeted_testing[key]}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Card>
  );
};

export default Glp1MuscleNutrition;
