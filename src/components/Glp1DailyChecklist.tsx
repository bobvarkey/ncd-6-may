import { Card } from "@/components/ui/card";
import {
  GLP1_DAILY_CHECKLIST_ID,
  GLP1_DAILY_CHECKLIST_INTRO,
  GLP1_DAILY_CHECKLIST_ITEMS,
} from "@/data/glp1-daily-checklist";

const INTRO_ID = "glp1-daily-checklist-intro";

export const Glp1DailyChecklist = () => (
  <Card
    id={GLP1_DAILY_CHECKLIST_ID}
    data-testid="glp1-daily-checklist"
    className="p-6 bg-card border border-border scroll-mt-24 min-w-0"
    aria-labelledby={INTRO_ID}
  >
    <p id={INTRO_ID} className="text-lg font-semibold text-foreground mb-4">
      {GLP1_DAILY_CHECKLIST_INTRO}
    </p>
    <ol className="list-decimal pl-6 space-y-3 text-base text-foreground marker:font-semibold marker:text-primary">
      {GLP1_DAILY_CHECKLIST_ITEMS.map((item) => (
        <li key={item} className="break-words">
          {item}
        </li>
      ))}
    </ol>
  </Card>
);

export default Glp1DailyChecklist;
