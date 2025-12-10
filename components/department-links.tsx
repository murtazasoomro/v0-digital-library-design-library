"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Building2 } from "lucide-react"

const departments = [
  {
    name: "Finance Department",
    url: "https://finance.gos.pk/",
    description: "Budget reports, financial statements, and fiscal policies",
    publications: 234,
  },
  {
    name: "School Education & Literacy",
    url: "https://sindheducation.gov.pk",
    description: "Educational reforms, statistics, and policy documents",
    publications: 456,
  },
  {
    name: "Health Department",
    url: "https://health.sindh.gov.pk",
    description: "Healthcare policies, medical guidelines, and health reports",
    publications: 189,
  },
  {
    name: "Agriculture Department",
    url: "https://agri.sindh.gov.pk",
    description: "Agricultural reforms, crop reports, and farming guidelines",
    publications: 312,
  },
  {
    name: "Planning & Development",
    url: "https://pnd.sindh.gov.pk",
    description: "Development plans, project reports, and strategic frameworks",
    publications: 278,
  },
  {
    name: "Local Government",
    url: "https://lgdsindh.gov.pk",
    description: "Municipal policies, urban planning, and local governance",
    publications: 201,
  },
  {
    name: "Environment Department",
    url: "https://environment.sindh.gov.pk",
    description: "Environmental policies, conservation reports, and guidelines",
    publications: 145,
  },
  {
    name: "Law Department",
    url: "https://sindhlaws.gov.pk/",
    description: "Legal documents, ordinances, and judicial publications",
    publications: 567,
  },
]

export function DepartmentLinks() {
  return (
    <section id="departments" className="py-20 md:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="text-center space-y-4 mb-12">
          <div className="inline-block">
            <Badge className="mb-4" variant="outline">
              <Building2 className="h-3 w-3 mr-1" />
              Official Government Links
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-balance">
            Government of Sindh Departments
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Access official publications directly from Sindh government departments
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {departments.map((dept, index) => (
            <Card
              key={dept.name}
              className="group border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg animate-slide-up"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">{dept.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{dept.description}</p>
                  </div>
                  <Badge variant="secondary" className="shrink-0">
                    {dept.publications} docs
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Button
                  variant="outline"
                  className="w-full gap-2 group-hover:bg-primary group-hover:text-primary-foreground transition-all bg-transparent"
                  asChild
                >
                  <a href={dept.url} target="_blank" rel="noopener noreferrer">
                    Visit Department
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="inline-block border-primary/20 bg-primary/5">
            <CardContent className="p-6">
              <p className="text-sm text-muted-foreground mb-4">For complete list of all government departments</p>
              <Button asChild className="gap-2 bg-primary hover:bg-primary/90">
                <a href="https://www.sindh.gov.pk/" target="_blank" rel="noopener noreferrer">
                  Visit Government of Sindh Portal
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
