"use client";

import CountUp from "react-countup";
import { GraduationCap, Users, Briefcase, Award } from "lucide-react";

const stats = [
  {
    icon: <GraduationCap className="w-10 h-10 text-accent" />,
    value: 500,
    label: "Educators Trained",
    suffix: "+",
  },
  {
    icon: <Users className="w-10 h-10 text-accent" />,
    value: 5,
    label: "Partner Institutions",
    suffix: "+",
  },
  {
    icon: <Briefcase className="w-10 h-10 text-accent" />,
    value: 5,
    label: "Corporate Programs",
    suffix: "+",
  },
  {
    icon: <Award className="w-10 h-10 text-accent" />,
    value: 10,
    label: "Years of Experience",
    suffix: "+",
  },
];

export function StatsSection() {
  return (
    <section id="stats" className="py-12 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center gap-2">
              {stat.icon}
              <div className="text-4xl font-bold font-headline">
                <CountUp end={stat.value} duration={3} enableScrollSpy />
                {stat.suffix}
              </div>
              <p className="text-muted-foreground font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
