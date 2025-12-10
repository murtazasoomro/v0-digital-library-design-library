"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Library, Search, Menu, X, User, LogIn, Sparkles, BookOpen, Flame, Crown, Zap } from "lucide-react"
import Link from "next/link"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/20 shadow-2xl">
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 backdrop-blur-xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(99,102,241,0.3),transparent_50%),radial-gradient(circle_at_70%_80%,rgba(236,72,153,0.3),transparent_50%)]"></div>
      </div>

      <div className="relative container flex h-24 items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-4 transition-all hover:scale-105 group">
            <div className="relative animate-float">
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-white/50 via-pink-400 to-purple-500 opacity-70 blur-2xl group-hover:opacity-100 transition-all duration-500 animate-pulse-glow"></div>
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-white/40 via-pink-300 to-purple-400 opacity-50 blur-xl transition-all duration-500"></div>

              <div className="relative rounded-3xl bg-gradient-to-br from-white via-pink-100 to-purple-200 p-[3px] shadow-2xl">
                <div className="rounded-3xl bg-gradient-to-br from-indigo-700 via-purple-700 to-pink-700 p-4">
                  <Library className="h-8 w-8 text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.9)]" />
                </div>
              </div>

              <div className="absolute -top-1 -right-1 animate-pulse">
                <Sparkles className="h-5 w-5 text-yellow-300 drop-shadow-[0_0_10px_rgba(253,224,71,1)]" />
              </div>
            </div>

            <div className="hidden md:block">
              <h1 className="text-3xl font-bold text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] tracking-tight">
                Digital Library
              </h1>
              <p className="text-sm text-white/95 font-semibold tracking-wider drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
                Knowledge • Innovation • Excellence
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 bg-white/15 backdrop-blur-md rounded-2xl p-2 border border-white/30 shadow-2xl">
            <Link
              href="#latest"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold hover:bg-white/25 transition-all duration-300 group relative overflow-hidden text-base"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 via-orange-400/30 to-orange-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <Flame className="h-5 w-5 group-hover:scale-125 transition-transform relative z-10 text-orange-300 drop-shadow-[0_0_8px_rgba(251,146,60,0.8)]" />
              <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Latest</span>
            </Link>
            <Link
              href="#categories"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold hover:bg-white/25 transition-all duration-300 group relative overflow-hidden text-base"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-teal-400/0 via-teal-400/30 to-teal-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <BookOpen className="h-5 w-5 group-hover:scale-125 transition-transform relative z-10 text-teal-300 drop-shadow-[0_0_8px_rgba(94,234,212,0.8)]" />
              <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Categories</span>
            </Link>
            <Link
              href="#featured"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold hover:bg-white/25 transition-all duration-300 group relative overflow-hidden text-base"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-yellow-400/30 to-yellow-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <Crown className="h-5 w-5 group-hover:scale-125 transition-transform relative z-10 text-yellow-300 drop-shadow-[0_0_8px_rgba(253,224,71,0.8)]" />
              <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Featured</span>
            </Link>
            <Link
              href="#trending"
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-white font-bold hover:bg-white/25 transition-all duration-300 group relative overflow-hidden text-base"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-pink-400/0 via-pink-400/30 to-pink-400/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <Zap className="h-5 w-5 group-hover:scale-125 transition-transform relative z-10 text-pink-300 drop-shadow-[0_0_8px_rgba(244,114,182,0.8)]" />
              <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Trending</span>
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex items-center gap-2 w-96">
            <div className="relative w-full group">
              <div className="absolute -inset-1 bg-gradient-to-r from-white/50 via-pink-400 to-purple-500 rounded-2xl opacity-60 group-hover:opacity-90 group-focus-within:opacity-90 transition-all duration-500 blur-lg"></div>
              <div className="relative flex items-center">
                <div className="absolute left-4 flex items-center justify-center w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm">
                  <Search className="h-5 w-5 text-white z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
                </div>
                <Input
                  type="search"
                  placeholder="Search thousands of books..."
                  className="pl-16 pr-4 h-14 bg-white/20 backdrop-blur-md border-white/40 text-white placeholder:text-white/80 focus:border-white/60 focus:bg-white/30 transition-all rounded-2xl font-semibold shadow-2xl text-base"
                />
                <div className="absolute right-3 px-3 py-1.5 bg-white/25 rounded-lg text-xs font-bold text-white border border-white/40 backdrop-blur-sm">
                  ⌘K
                </div>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden hover:bg-white/20 text-white h-12 w-12 rounded-xl border border-white/30 backdrop-blur-sm"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>

          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 h-12 px-6 hover:bg-white/25 text-white font-bold transition-all group rounded-xl border border-white/40 backdrop-blur-md relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
              <div className="relative p-2 rounded-lg bg-white/20 group-hover:scale-110 transition-transform">
                <User className="h-5 w-5" />
              </div>
              <span className="relative text-base drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Account</span>
            </Button>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-2xl opacity-80 group-hover:opacity-100 transition-all duration-300 blur-lg animate-pulse-glow"></div>
              <Button
                size="sm"
                className="relative h-12 px-7 gap-2 bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 hover:from-yellow-400 hover:via-orange-400 hover:to-pink-400 text-white border-0 shadow-2xl transition-all group rounded-xl font-bold overflow-hidden text-base"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500"></div>
                <LogIn className="h-5 w-5 group-hover:rotate-12 transition-transform relative z-10" />
                <span className="relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">Sign In</span>
                <Sparkles className="h-4 w-4 relative z-10 animate-pulse" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-white/30 bg-gradient-to-b from-indigo-700/98 via-purple-700/98 to-pink-700/98 backdrop-blur-2xl animate-slide-up shadow-2xl">
          <nav className="container flex flex-col gap-3 px-4 py-8">
            <div className="relative group mb-4">
              <div className="absolute -inset-1 bg-gradient-to-r from-white/40 via-pink-400 to-purple-500 rounded-2xl opacity-60 group-hover:opacity-90 transition-opacity blur-lg"></div>
              <div className="relative flex items-center">
                <div className="absolute left-4 flex items-center justify-center w-10 h-10 rounded-xl bg-white/20">
                  <Search className="h-5 w-5 text-white z-10" />
                </div>
                <Input
                  type="search"
                  placeholder="Search books..."
                  className="pl-16 h-14 bg-white/20 backdrop-blur-md border-white/40 text-white placeholder:text-white/80 rounded-2xl font-semibold"
                />
              </div>
            </div>

            <Link
              href="#latest"
              className="flex items-center gap-4 text-white font-bold hover:bg-white/20 transition-all py-4 px-5 rounded-2xl group border border-white/30 backdrop-blur-sm"
            >
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-orange-400/40 to-pink-500/40 group-hover:scale-110 transition-transform">
                <Flame className="h-6 w-6 text-orange-200" />
              </div>
              <span className="text-lg">Latest Books</span>
            </Link>

            <Link
              href="#categories"
              className="flex items-center gap-4 text-white font-bold hover:bg-white/20 transition-all py-4 px-5 rounded-2xl group border border-white/30 backdrop-blur-sm"
            >
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-400/40 to-purple-500/40 group-hover:scale-110 transition-transform">
                <BookOpen className="h-6 w-6 text-teal-200" />
              </div>
              <span className="text-lg">Categories</span>
            </Link>

            <Link
              href="#featured"
              className="flex items-center gap-4 text-white font-bold hover:bg-white/20 transition-all py-4 px-5 rounded-2xl group border border-white/30 backdrop-blur-sm"
            >
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-yellow-400/40 to-pink-500/40 group-hover:scale-110 transition-transform">
                <Crown className="h-6 w-6 text-yellow-200" />
              </div>
              <span className="text-lg">Featured</span>
            </Link>

            <Link
              href="#trending"
              className="flex items-center gap-4 text-white font-bold hover:bg-white/20 transition-all py-4 px-5 rounded-2xl group border border-white/30 backdrop-blur-sm"
            >
              <div className="p-2.5 rounded-xl bg-gradient-to-br from-purple-400/40 to-teal-500/40 group-hover:scale-110 transition-transform">
                <Zap className="h-6 w-6 text-purple-200" />
              </div>
              <span className="text-lg">Trending</span>
            </Link>

            <div className="flex flex-col gap-3 pt-6 border-t border-white/30 mt-4">
              <Button
                variant="outline"
                size="sm"
                className="h-14 gap-3 justify-start bg-white/15 hover:bg-white/25 border-white/40 text-white font-bold backdrop-blur-sm rounded-xl"
              >
                <div className="p-2 rounded-lg bg-white/20">
                  <User className="h-5 w-5" />
                </div>
                <span className="text-base">My Account</span>
              </Button>

              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-xl opacity-80 blur"></div>
                <Button
                  size="sm"
                  className="relative w-full h-14 gap-3 justify-start bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 text-white border-0 rounded-xl font-bold"
                >
                  <LogIn className="h-5 w-5" />
                  <span className="text-base">Sign In Now</span>
                  <Sparkles className="h-4 w-4 ml-auto animate-pulse" />
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
