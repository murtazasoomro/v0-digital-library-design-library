import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { LatestBooks } from "@/components/latest-books"
import { FeaturedCategories } from "@/components/featured-categories"
import { Footer } from "@/components/footer"

export default function DigitalLibraryPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <LatestBooks />
      <FeaturedCategories />
      <Footer />
    </main>
  )
}
