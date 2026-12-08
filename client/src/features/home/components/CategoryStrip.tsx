import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CategoryStripProps {
  onSelect: (category: string) => void;
}

const categories = [
  "Design",
  "Engineering",
  "Marketing",
  "Data & Analytics",
  "Customer success",
];

function CategoryStrip({ onSelect }: CategoryStripProps) {
  return (
    <section
      aria-label="Job categories"
      className="border-y border-border bg-muted/50"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:gap-7 md:px-8">
        <span className="shrink-0 text-xs font-semibold text-muted-foreground">
          Explore by category
        </span>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <Button
              className="h-auto gap-2 rounded-full border-border bg-card px-3.5 py-2.5 text-xs font-normal text-muted-foreground transition hover:border-primary/40 hover:bg-primary-soft hover:text-primary"
              key={category}
              onClick={() => onSelect(category)}
              type="button"
              variant="outline"
            >
              {category}
              <ArrowUpRight size={14} />
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryStrip;
