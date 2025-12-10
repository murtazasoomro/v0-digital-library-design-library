"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  Briefcase,
  GraduationCap,
  HeartPulse,
  Leaf,
  Scale,
  Trees,
  ShieldCheck,
  Microscope,
  Lightbulb,
  Palette,
  BarChart3,
  Rocket,
} from "lucide-react"

const categories = [
  {
    icon: Briefcase,
    title: "Business",
    count: 234,
    gradient: "from-blue-500 to-blue-600",
    lightBg: "bg-blue-50 dark:bg-blue-950/30",
    textColor: "text-blue-600 dark:text-blue-400",
  },
  {
    icon: GraduationCap,
    title: "Education",
    count: 456,
    gradient: "from-emerald-500 to-emerald-600",
    lightBg: "bg-emerald-50 dark:bg-emerald-950/30",
    textColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: HeartPulse,
    title: "Health",
    count: 189,
    gradient: "from-rose-500 to-rose-600",
    lightBg: "bg-rose-50 dark:bg-rose-950/30",
    textColor: "text-rose-600 dark:text-rose-400",
  },
  {
    icon: Leaf,
    title: "Agriculture",
    count: 312,
    gradient: "from-amber-500 to-amber-600",
    lightBg: "bg-amber-50 dark:bg-amber-950/30",
    textColor: "text-amber-600 dark:text-amber-400",
  },
  {
    icon: Scale,
    title: "Legal & Law",
    count: 567,
    gradient: "from-purple-500 to-purple-600",
    lightBg: "bg-purple-50 dark:bg-purple-950/30",
    textColor: "text-purple-600 dark:text-purple-400",
  },
  {
    icon: Trees,
    title: "Environment",
    count: 145,
    gradient: "from-green-500 to-green-600",
    lightBg: "bg-green-50 dark:bg-green-950/30",
    textColor: "text-green-600 dark:text-green-400",
  },
  {
    icon: ShieldCheck,
    title: "Security",
    count: 223,
    gradient: "from-slate-500 to-slate-600",
    lightBg: "bg-slate-50 dark:bg-slate-950/30",
    textColor: "text-slate-600 dark:text-slate-400",
  },
  {
    icon: Microscope,
    title: "Research",
    count: 398,
    gradient: "from-indigo-500 to-indigo-600",
    lightBg: "bg-indigo-50 dark:bg-indigo-950/30",
    textColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    count: 276,
    gradient: "from-yellow-500 to-yellow-600",
    lightBg: "bg-yellow-50 dark:bg-yellow-950/30",
    textColor: "text-yellow-600 dark:text-yellow-400",
  },
  {
    icon: Palette,
    title: "Arts & Design",
    count: 189,
    gradient: "from-pink-500 to-pink-600",
    lightBg: "bg-pink-50 dark:bg-pink-950/30",
    textColor: "text-pink-600 dark:text-pink-400",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    count: 423,
    gradient: "from-cyan-500 to-cyan-600",
    lightBg: "bg-cyan-50 dark:bg-cyan-950/30",
    textColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    icon: Rocket,
    title: "Technology",
    count: 567,
    gradient: "from-violet-500 to-violet-600",
    lightBg: "bg-violet-50 dark:bg-violet-950/30",
    textColor: "text-violet-600 dark:text-violet-400",
  },
]

export function FeaturedCategories() {
  return (
    <section id="categories" className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/30">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Browse by Category
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore publications organized by topics and specialties
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <Card
                key={category.title}
                className="group cursor-pointer border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10 hover:-translate-y-2 animate-slide-up bg-gradient-to-br from-card to-card/50"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="relative">
                      <div
                        className={`absolute inset-0 rounded-xl bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-300`}
                      ></div>
                      <div
                        className={`relative rounded-xl p-3.5 ${category.lightBg} transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl`}
                      >
                        <Icon className={`h-6 w-6 ${category.textColor}`} />
                      </div>
                    </div>
                    <div className="flex-1 space-y-1">
                      <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-sm text-muted-foreground font-medium">{category.count} publications</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
