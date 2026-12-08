import Link from "next/link";
import { ArrowRight, Cog, Layers, Ruler, Wrench, Factory } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

const services = [
  {
    title: "CNC Milling",
    description:
      "Multi-axis milling of complex components with tight-tolerance repeatability for production and prototype runs.",
    icon: Cog,
  },
  {
    title: "Precision Turning",
    description:
      "CNC turning expertise for precision-turned shafts, fittings, and cylindrical parts across demanding industries.",
    icon: Ruler,
  },
  {
    title: "Metal Fabrication",
    description:
      "Custom metal fabrication and forming for engineering-grade assemblies, brackets, and structural components.",
    icon: Factory,
  },
  {
    title: "Engineering Solutions",
    description:
      "Design-for-manufacture engineering support that reduces cost and accelerates paths from drawing to production.",
    icon: Layers,
  },
  {
    title: "Assembly & Integration",
    description:
      "Sub-assembly and integration services delivering finished, inspected components ready for your production line.",
    icon: Wrench,
  },
];

export default function WlrTemplatesServicesOverview() {
  return (
    <section className="w-full bg-white py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#0f172a] md:text-[30px]">
          Explore Comprehensive Solutions
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#475569]">
          From precision turning to full assembly, Northwell Precision
          Manufacturing supports every stage of industrial component production.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="flex flex-col overflow-hidden rounded-lg border border-[#e2e8f0] bg-white shadow-[0_2px_8px_rgba(15,23,42,0.06)]"
              >
                <CardContent className="p-0">
                  <div className="flex h-32 items-center justify-center bg-[#f1f5f9]">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#2563eb] ring-1 ring-[#e2e8f0]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                  </div>
                </CardContent>
                <CardHeader className="px-4 pt-4">
                  <CardTitle className="text-base font-bold text-[#0f172a]">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-[13px] leading-relaxed text-[#475569]">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="mt-auto px-4 pb-4 pt-2">
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563eb] hover:text-[#1d4ed8]"
                  >
                    Learn more
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
