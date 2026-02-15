import { type SVGProps, useId } from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/misc/layout/сontainer";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";

interface AboutHero {
  badge?: string;
  title?: string;
  subtitle?: string;
  description?: string;
  button1?: string;
  button2?: string;
}

interface AboutMission {
  quote?: string;
  paragraph1?: string;
  paragraph2?: string;
}

interface AboutValueItem {
  icon?: string;
  title?: string;
  description?: string;
}

interface AboutValues {
  title?: string;
  items?: AboutValueItem[];
}

interface AboutTeamMember {
  name?: string;
  title?: string;
  imageUrl?: string;
}

interface AboutTeam {
  title?: string;
  description?: string;
  members?: AboutTeamMember[];
}

interface AboutLegal {
  title?: string;
  items?: unknown[];
}

export interface About00Props {
  className?: string;
  hero?: AboutHero;
  mission?: AboutMission;
  values?: AboutValues;
  team?: AboutTeam;
  legal?: AboutLegal;
  statsTitle?: string;
  imageAlts?: [string, string, string, string];
}

const STATS = ["10x", "1", "100%", "4"] as const;

const DEFAULT_IMAGE_ALTS: [string, string, string, string] = [
  "Charter team member working",
  "Modern workspace setup",
  "Team collaboration",
  "Founding team collaboration",
];

const About00 = ({ className, hero, mission, values, team, statsTitle, imageAlts }: About00Props) => {
  const alts = imageAlts ?? DEFAULT_IMAGE_ALTS;
  const statItems = values?.items?.slice(0, 4) ?? [
    { title: "Transparency", description: "" },
    { title: "Partnership", description: "" },
    { title: "Innovation", description: "" },
    { title: "Responsibility", description: "" },
  ];

  return (
    <section className={cn("py-32", className)}>
      {/* Hero Section */}
      <section className="relative py-10 md:py-12 lg:py-15">
        <Container className="max-w-5xl">
        <div className="">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
            {hero?.title ?? "Our mission is your success"}
            {hero?.subtitle ? (
              <>
                <br />
                {hero.subtitle}
              </>
            ) : null}
          </h1>
          <p className="mt-4 max-w-2xl text-2xl text-muted-foreground md:text-3xl">
            {hero?.description ?? "We build transparent and ethical financial solutions for everyone."}
          </p>
        </div>
        {/* Background decoration */}
        <>
          <div className="absolute -inset-40 z-[-1] [mask-image:radial-gradient(circle_at_center,black_0%,black_20%,transparent_80%)]">
            <PlusSigns className="h-full w-full text-foreground/[0.05]" />
          </div>
        </>
        </Container>
      </section>

      {/* Stats Section */}
      <section className="border-y py-5">
        <Container className="max-w-5xl">
        <h2 className="font-mono text-sm font-semibold tracking-widest text-accent-foreground">
          {statsTitle ?? "By the numbers"}
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div>
            <h3 className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              {STATS[0]}
            </h3>
            <p className="mt-1 font-medium text-muted-foreground">{statItems[0]?.title ?? "Transparency"}</p>
          </div>
          <div>
            <h3 className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              {STATS[1]}
            </h3>
            <p className="mt-1 font-medium text-muted-foreground">{statItems[1]?.title ?? "Partnership"}</p>
          </div>
          <div>
            <h3 className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              {STATS[2]}
            </h3>
            <p className="mt-1 font-medium text-muted-foreground">
              {statItems[2]?.title ?? "Innovation"}
            </p>
          </div>
          <div>
            <h3 className="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
              {STATS[3]}
            </h3>
            <p className="mt-1 font-medium text-muted-foreground">
              {statItems[3]?.title ?? "Responsibility"}
            </p>
          </div>
        </div>
        </Container>
      </section>

      {/* Mission Section */}
      <section className="py-10 md:py-12 lg:py-15">
        <Container className="max-w-5xl">
        <div className="max-w-2xl space-y-5 md:space-y-8 lg:space-y-10">
          <p className="text-lg">
            {mission?.quote ?? "Our mission is to make financial services accessible, transparent, and ethical for everyone."}
          </p>

          <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
            {values?.title ?? "Our Principles"}
          </h2>
          <p className="text-lg">
            {mission?.paragraph1 ?? "We are a financial platform operating on principles of fairness and transparency. We offer solutions that serve people first."}
          </p>
          <p className="text-lg">
            {mission?.paragraph2 ?? "We believe that finance should serve people, not the other way around. We build our work on principles of mutual benefit."}
          </p>
        </div>
        </Container>
      </section>

      {/* Image Grid Section */}
      <section className="my-5 overflow-x-hidden pb-10 md:my-8 md:pb-12 lg:my-12 lg:pb-15">
        <Container className="max-w-5xl">
          <Carousel opts={{ align: "start" }}>
            <CarouselContent>
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <div className="relative h-[330px] lg:h-[440px] xl:h-[600px]">
                  <img
                    src="/images/image.svg"
                    alt={alts[0]}
                    className="h-full w-full object-cover"
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <div className="relative h-[330px] lg:h-[440px] xl:h-[600px]">
                  <img
                    src="/images/image.svg"
                    alt={alts[1]}
                    className="h-full w-full object-cover"
                  />
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full md:basis-1/2 lg:basis-1/3">
                <div className="relative h-[330px] lg:h-[440px] xl:h-[600px]">
                  <img
                    src="/images/image.svg"
                    alt={alts[2]}
                    className="h-full w-full object-cover"
                  />
                </div>
              </CarouselItem>
            </CarouselContent>
          </Carousel>
        </Container>
      </section>

      {/* CoreAPI Section */}
      <section>
        <Container>
        <div className="mr-0 ml-auto max-w-2xl space-y-5 md:space-y-8 lg:space-y-10">
          <p className="text-lg">
            {mission?.paragraph1 ?? "We are a financial platform operating on principles of fairness and transparency. We offer solutions that serve people first."}
          </p>

          <h2 className="text-2xl font-medium tracking-tight md:text-3xl">
            {values?.title ?? "Our Principles"}
          </h2>

          <p className="text-lg">
            {mission?.paragraph2 ?? "We believe that finance should serve people, not the other way around. We build our work on principles of mutual benefit."}
          </p>
        </div>
        </Container>
      </section>

      {/* Founding Team Section */}
      <section className="py-10 md:py-12 lg:py-15">
        <Container>
        <div className="grid gap-5 md:grid-cols-2 md:gap-10 lg:gap-16">
          <div className="order-2 md:order-1">
            <h2 className="text-4xl font-semibold tracking-tight md:text-4xl">
              {team?.title ?? "Key People"}
            </h2>
            <p className="mt-5 text-lg md:mt-6">
              {team?.description ?? "Our team consists of experienced professionals who share our values and strive to achieve common goals."}
            </p>
          </div>
          <img
            src={team?.members?.[0]?.imageUrl ?? "/images/image.svg"}
            alt={alts[3]}
            width={480}
            height={400}
            className="order-1 object-cover md:order-2"
          />
        </div>
        </Container>
      </section>
    </section>
  );
};

interface PlusSignsProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

const PlusSigns = ({ className, ...props }: PlusSignsProps) => {
  const GAP = 16;
  const STROKE_WIDTH = 1;
  const PLUS_SIZE = 6;
  const id = useId();
  const patternId = `plus-pattern-${id}`;

  return (
    <svg width={GAP * 2} height={GAP * 2} className={className} {...props}>
      <defs>
        <pattern
          id={patternId}
          x="0"
          y="0"
          width={GAP}
          height={GAP}
          patternUnits="userSpaceOnUse"
        >
          <line
            x1={GAP / 2}
            y1={(GAP - PLUS_SIZE) / 2}
            x2={GAP / 2}
            y2={(GAP + PLUS_SIZE) / 2}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
          />
          <line
            x1={(GAP - PLUS_SIZE) / 2}
            y1={GAP / 2}
            x2={(GAP + PLUS_SIZE) / 2}
            y2={GAP / 2}
            stroke="currentColor"
            strokeWidth={STROKE_WIDTH}
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export { About00 };
