import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

interface RelatedCalculator {
  label: string;
  path: string;
  description: string;
}

interface RelatedCalculatorsProps {
  calculators: RelatedCalculator[];
  title?: string;
}

export default function RelatedCalculators({ calculators, title = "Related Calculators" }: RelatedCalculatorsProps) {
  return (
    <div className="mt-12 pt-8 border-t border-border">
      <h3 className="text-xl font-semibold mb-6">{title}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {calculators.map((calc) => (
          <Link key={calc.path} href={calc.path}>
            <a className="group p-4 rounded-lg border border-border hover:border-primary hover:bg-accent transition-colors">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h4 className="font-medium text-foreground group-hover:text-primary transition-colors">
                    {calc.label}
                  </h4>
                  <p className="text-sm text-muted-foreground mt-1">{calc.description}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0 mt-1" />
              </div>
            </a>
          </Link>
        ))}
      </div>
    </div>
  );
}
