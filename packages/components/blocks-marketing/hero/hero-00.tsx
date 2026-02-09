import { Sparkles } from "lucide-react";

import { cn } from "@/lib/utils";

import { Container } from "@/components/blocks-marketing/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Hero00Props {
  className?: string;
}

const Hero00 = ({ className }: Hero00Props) => {
  return (
    <section className={cn("relative overflow-hidden py-32", className)}>
      <Container>
        {/* Background pattern with dots */}
        <div className="absolute inset-0 -z-10 h-full w-full bg-[radial-gradient(var(--primary)_1px,transparent_1px)] [background-size:20px_20px] opacity-25"></div>

        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <Badge
              variant="outline"
              className="mb-6 bg-background px-4 py-1.5 text-sm"
            >
              Welcome <Sparkles className="ml-1 size-3.5" />
            </Badge>

            <h1 className="bg-linear-to-r from-foreground to-foreground/70 bg-clip-text text-5xl font-bold text-transparent md:text-6xl lg:text-7xl">
              Your partner for growth and success
            </h1>

            <p className="mt-6 max-w-xl text-xl text-muted-foreground">
              We help businesses and partners achieve their goals through
              reliable services, transparent processes, and long-term cooperation.
            </p>

            <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center">
              <Button size="lg" className="w-full sm:w-auto" asChild>
                <a href="#contact">Contact us</a>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <a href="#about">Learn more</a>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export { Hero00 };
