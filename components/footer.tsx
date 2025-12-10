import { Library, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Github, Instagram } from "lucide-react"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30">
      <div className="container px-4 py-12 md:px-6 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="rounded-xl bg-gradient-to-br from-primary via-primary to-accent p-2.5 shadow-lg shadow-primary/30">
                <Library className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Digital Library</h3>
                <p className="text-xs text-muted-foreground">Knowledge Hub</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Your gateway to curated digital publications, reports, and educational resources from various domains.
            </p>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#latest" className="text-muted-foreground hover:text-primary transition-colors">
                  Latest Publications
                </Link>
              </li>
              <li>
                <Link href="#categories" className="text-muted-foreground hover:text-primary transition-colors">
                  Browse Categories
                </Link>
              </li>
              <li>
                <Link href="#departments" className="text-muted-foreground hover:text-primary transition-colors">
                  Departments
                </Link>
              </li>
              <li>
                <a
                  href="https://www.sindh.gov.pk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Sindh Government Portal
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Resources</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  How to Download
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Premium Access
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Copyright Policy
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">
                  Help & Support
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h4 className="font-semibold">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                <span className="text-muted-foreground">Digital Library Headquarters</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary shrink-0" />
                <span className="text-muted-foreground">+1-234-567-8900</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary shrink-0" />
                <a
                  href="mailto:hello@digitallibrary.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  hello@digitallibrary.com
                </a>
              </li>
            </ul>
            <div className="flex gap-3 pt-2">
              <a
                href="#"
                className="rounded-full bg-muted p-2.5 text-muted-foreground hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all hover:scale-110 shadow-sm hover:shadow-md"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-muted p-2.5 text-muted-foreground hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all hover:scale-110 shadow-sm hover:shadow-md"
              >
                <Twitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-muted p-2.5 text-muted-foreground hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all hover:scale-110 shadow-sm hover:shadow-md"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-muted p-2.5 text-muted-foreground hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all hover:scale-110 shadow-sm hover:shadow-md"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-full bg-muted p-2.5 text-muted-foreground hover:bg-gradient-to-br hover:from-primary hover:to-primary/80 hover:text-primary-foreground transition-all hover:scale-110 shadow-sm hover:shadow-md"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border/40 pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Digital Library. All rights reserved. | Your Knowledge Partner</p>
        </div>
      </div>
    </footer>
  )
}
