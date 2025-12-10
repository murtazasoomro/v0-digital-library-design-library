"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Library, Download, Lock, Calendar, FileText, Star, Eye, Bookmark, Share2 } from "lucide-react"

const books = [
  {
    id: 1,
    title: "Modern Digital Marketing Strategies",
    department: "Business & Marketing",
    category: "Marketing",
    date: "2024-06-15",
    pages: 245,
    downloads: 12340,
    isPremium: false,
    rating: 4.8,
    image: "/modern-digital-marketing-book-cover-blue-gradient.jpg",
  },
  {
    id: 2,
    title: "Data Science Fundamentals",
    department: "Technology & AI",
    category: "Technology",
    date: "2024-05-20",
    pages: 380,
    downloads: 21560,
    isPremium: false,
    rating: 4.9,
    image: "/data-science-artificial-intelligence-book-cover-pu.jpg",
  },
  {
    id: 3,
    title: "Creative Design Principles",
    department: "Design & Arts",
    category: "Design",
    date: "2024-04-10",
    pages: 198,
    downloads: 8760,
    isPremium: true,
    rating: 4.7,
    image: "/creative-design-principles-book-cover-colorful.jpg",
  },
  {
    id: 4,
    title: "Financial Planning & Wealth Management",
    department: "Finance & Investment",
    category: "Finance",
    date: "2024-03-25",
    pages: 312,
    downloads: 15430,
    isPremium: false,
    rating: 4.6,
    image: "/finance-wealth-management-book-cover-gold-green.jpg",
  },
  {
    id: 5,
    title: "Sustainable Architecture & Urban Design",
    department: "Architecture",
    category: "Architecture",
    date: "2024-02-18",
    pages: 456,
    downloads: 23410,
    isPremium: true,
    rating: 4.9,
    image: "/sustainable-architecture-modern-building-book-cove.jpg",
  },
  {
    id: 6,
    title: "Psychology of Human Behavior",
    department: "Psychology & Health",
    category: "Psychology",
    date: "2024-01-30",
    pages: 167,
    downloads: 9340,
    isPremium: false,
    rating: 4.5,
    image: "/psychology-human-behavior-book-cover-teal.jpg",
  },
]

export function LatestBooks() {
  const [filter, setFilter] = useState<"all" | "free" | "premium">("all")

  const filteredBooks = books.filter((book) => {
    if (filter === "free") return !book.isPremium
    if (filter === "premium") return book.isPremium
    return true
  })

  return (
    <section id="latest" className="py-20 md:py-32 bg-gradient-to-b from-background to-muted/20">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 animate-fade-in">
          <div className="space-y-3">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-balance bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
              Latest Publications
            </h2>
            <p className="text-muted-foreground text-lg">
              Discover our newest collection of digital books and resources
            </p>
          </div>

          <div className="flex gap-2">
            <Button
              variant={filter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("all")}
              className={filter === "all" ? "bg-gradient-to-r from-primary to-primary/80 shadow-lg" : "bg-transparent"}
            >
              All Books
            </Button>
            <Button
              variant={filter === "free" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("free")}
              className={filter === "free" ? "bg-gradient-to-r from-primary to-primary/80 shadow-lg" : "bg-transparent"}
            >
              Free Access
            </Button>
            <Button
              variant={filter === "premium" ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter("premium")}
              className={
                filter === "premium" ? "bg-gradient-to-r from-accent to-accent/80 shadow-lg" : "bg-transparent"
              }
            >
              Premium
            </Button>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredBooks.map((book, index) => (
            <Card
              key={book.id}
              className="group overflow-hidden border-border/50 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 hover:-translate-y-3 animate-slide-up bg-gradient-to-br from-card to-card/50 backdrop-blur"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader className="p-0">
                <div className="relative h-72 bg-muted overflow-hidden">
                  <img
                    src={book.image || "/placeholder.svg"}
                    alt={book.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    {book.isPremium && (
                      <Badge className="bg-gradient-to-r from-accent to-accent/80 text-accent-foreground gap-1 shadow-lg">
                        <Lock className="h-3 w-3" />
                        Premium
                      </Badge>
                    )}
                    <Badge variant="secondary" className="gap-1 backdrop-blur bg-white/90">
                      <Star className="h-3 w-3 fill-yellow-500 text-yellow-500" />
                      {book.rating}
                    </Badge>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Button
                      size="sm"
                      variant="secondary"
                      className="flex-1 gap-2 backdrop-blur bg-white/90 hover:bg-white"
                    >
                      <Eye className="h-3 w-3" />
                      Preview
                    </Button>
                    <Button size="sm" variant="secondary" className="gap-2 backdrop-blur bg-white/90 hover:bg-white">
                      <Bookmark className="h-3 w-3" />
                      Bookmark
                    </Button>
                    <Button size="sm" variant="secondary" className="gap-2 backdrop-blur bg-white/90 hover:bg-white">
                      <Share2 className="h-3 w-3" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="font-bold text-lg line-clamp-2 group-hover:text-primary transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-sm text-muted-foreground line-clamp-1">{book.department}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="text-xs">
                    {book.category}
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {new Date(book.date).toLocaleDateString("en-US", { month: "short", year: "numeric" })}
                  </div>
                  <div className="flex items-center gap-1">
                    <FileText className="h-3 w-3" />
                    {book.pages} pages
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Download className="h-3 w-3" />
                  {book.downloads.toLocaleString()} downloads
                </div>
              </CardContent>

              <CardFooter className="p-6 pt-0 gap-2">
                <Button
                  className="flex-1 gap-2 bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-lg"
                  disabled={book.isPremium}
                >
                  <Download className="h-4 w-4" />
                  Download
                </Button>
                <Button variant="outline" className="gap-2 bg-transparent hover:bg-primary/10 hover:border-primary">
                  <Library className="h-4 w-4" />
                  Read
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="flex justify-center mt-16 animate-fade-in" style={{ animationDelay: "0.8s" }}>
          <Button
            size="lg"
            className="gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 shadow-lg hover:shadow-xl transition-all hover:scale-105"
          >
            View All Publications
            <Library className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
