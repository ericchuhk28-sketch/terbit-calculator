import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export interface RelatedCalculator {
  label: string;
  path: string;
  description: string;
  icon?: React.ReactNode;
}

interface RelatedCalculatorsProps {
  calculators: RelatedCalculator[];
  title?: string;
}

export default function RelatedCalculators({
  calculators,
  title = "Related Calculators"
}: RelatedCalculatorsProps) {
  if (!calculators || calculators.length === 0) return null;

  return (
    <section className="mt-12 pt-8 border-t border-border">
      <h2 className="text-2xl font-bold mb-6 text-foreground">{title}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {calculators.map((calc) => (
          <Link key={calc.path} href={calc.path}>
            <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer h-full flex flex-col">
              <div className="flex items-start gap-3 mb-3">
                {calc.icon && (
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-white" style={{ background: "var(--terbit-gradient)" }}>
                    {calc.icon}
                  </div>
                )}
                <h3 className="font-semibold text-foreground leading-tight">{calc.label}</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4 flex-grow">{calc.description}</p>
              <div className="flex items-center gap-2 text-primary text-sm font-medium">
                <span>Explore</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  );
}
