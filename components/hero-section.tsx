"use client"

import { Button } from "@/components/ui/button"
import { Library, Download, TrendingUp, Zap, Star, BookMarked } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/5">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute top-1/3 -right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container relative px-4 py-24 md:py-36 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <div className="flex flex-col justify-center space-y-8 animate-slide-up">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-2 text-sm font-semibold border border-primary/20">
                <Zap className="h-4 w-4 text-primary animate-pulse" />
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                  Discover, Learn, Grow
                </span>
              </div>
              <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl xl:text-7xl/none text-balance">
                Your Gateway to
                <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                  {" "}
                  Endless Knowledge
                </span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground text-xl md:text-2xl leading-relaxed text-pretty">
                Explore thousands of curated publications, reports, and digital books. Access premium content with
                instant downloads.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                size="lg"
                className="gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 transition-all hover:scale-105 shadow-lg hover:shadow-xl"
              >
                <Library className="h-5 w-5" />
                Explore Library
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 transition-all hover:scale-105 border-2 bg-transparent hover:bg-accent/10 hover:border-accent"
              >
                <Download className="h-5 w-5" />
                Browse Collections
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-border/40">
              <div className="space-y-2 group cursor-pointer">
                <div className="flex items-center gap-2 text-primary group-hover:scale-110 transition-transform">
                  <BookMarked className="h-5 w-5" />
                  <span className="text-3xl font-bold">10K+</span>
                </div>
                <p className="text-xs text-muted-foreground">Digital Books</p>
              </div>
              <div className="space-y-2 group cursor-pointer">
                <div className="flex items-center gap-2 text-accent group-hover:scale-110 transition-transform">
                  <TrendingUp className="h-5 w-5" />
                  <span className="text-3xl font-bold">500K+</span>
                </div>
                <p className="text-xs text-muted-foreground">Downloads</p>
              </div>
              <div className="space-y-2 group cursor-pointer">
                <div className="flex items-center gap-2 text-primary group-hover:scale-110 transition-transform">
                  <Star className="h-5 w-5 fill-primary" />
                  <span className="text-3xl font-bold">100%</span>
                </div>
                <p className="text-xs text-muted-foreground">Quality</p>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 via-transparent to-accent/30 rounded-full blur-3xl animate-pulse" />
            <div className="relative w-full max-w-lg">
              <div className="grid grid-cols-2 gap-6 p-4">
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-6 shadow-2xl border border-primary/20 hover:shadow-primary/20 hover:shadow-2xl transition-all hover:-translate-y-3 duration-500 animate-float backdrop-blur">
                    <div className="h-44 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
                      <Library className="h-20 w-20 text-primary relative z-10" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-3/4" />
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-1/2" />
                    </div>
                  </div>
                  <div
                    className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-6 shadow-2xl border border-accent/20 hover:shadow-accent/20 hover:shadow-2xl transition-all hover:-translate-y-3 duration-500 animate-float backdrop-blur"
                    style={{ animationDelay: "0.3s" }}
                  >
                    <div className="h-36 bg-gradient-to-br from-accent/20 to-accent/10 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
                      <Zap className="h-16 w-16 text-accent relative z-10" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-3/4" />
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-1/2" />
                    </div>
                  </div>
                </div>
                <div className="space-y-6 pt-12">
                  <div
                    className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-6 shadow-2xl border border-primary/20 hover:shadow-primary/20 hover:shadow-2xl transition-all hover:-translate-y-3 duration-500 animate-float backdrop-blur"
                    style={{ animationDelay: "0.15s" }}
                  >
                    <div className="h-36 bg-gradient-to-br from-secondary/40 to-secondary/20 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
                      <Star className="h-16 w-16 text-primary relative z-10 fill-primary" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-3/4" />
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-1/2" />
                    </div>
                  </div>
                  <div
                    className="bg-gradient-to-br from-card to-card/80 rounded-3xl p-6 shadow-2xl border border-primary/20 hover:shadow-primary/20 hover:shadow-2xl transition-all hover:-translate-y-3 duration-500 animate-float backdrop-blur"
                    style={{ animationDelay: "0.45s" }}
                  >
                    <div className="h-44 bg-gradient-to-br from-primary/20 to-primary/10 rounded-2xl mb-4 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent to-white/10" />
                      <BookMarked className="h-20 w-20 text-primary relative z-10" />
                    </div>
                    <div className="space-y-3">
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-3/4" />
                      <div className="h-3 bg-gradient-to-r from-muted to-muted/50 rounded-full w-1/2" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
