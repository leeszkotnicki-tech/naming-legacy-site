import { useState } from "react";
import { useTheme } from "next-themes";
import { Link } from "wouter";
import { Sun, Moon, MessageSquare, Zap, Settings, Shield, Download, Heart, Lightbulb, Twitter, Github, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NameGenerator } from "@/components/name-generator";
import { SEO } from "@/components/seo";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";

export default function Home() {
  const { theme, setTheme } = useTheme();

  const toggleDarkMode = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Generate hundreds of baby names in seconds with our optimized algorithm.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Settings,
      title: "Advanced Filters",
      description: "Filter by culture, gender, syllables, and starting letter to find your perfect name.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
    {
      icon: Shield,
      title: "100% Private",
      description: "All data stays in your browser. No tracking, no servers, no sign-up required.",
      color: "text-success",
      bgColor: "bg-success/10",
    },
    {
      icon: Download,
      title: "Easy Export",
      description: "Download your favorite names as TXT or CSV files for use anywhere.",
      color: "text-accent-foreground",
      bgColor: "bg-accent",
    },
    {
      icon: Heart,
      title: "Save Favorites",
      description: "Mark your favorite names and access them anytime in your browser.",
      color: "text-primary",
      bgColor: "bg-primary/10",
    },
    {
      icon: Lightbulb,
      title: "Cultural Diversity",
      description: "Explore 3,900+ authentic names from 8 global cultural traditions.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
  ];

  const culturalTraditions = [
    { emoji: "🇮🇳", title: "Indian Names", count: "1,143 names", description: "Rich heritage from India with deep spiritual significance", gradient: "from-orange-500/10 to-orange-500/5", border: "border-orange-500/20" },
    { emoji: "🇨🇳", title: "Chinese Names", count: "400 names", description: "Traditional names with Hanzi characters", gradient: "from-red-500/10 to-red-500/5", border: "border-red-500/20" },
    { emoji: "🇯🇵", title: "Japanese Names", count: "216 names", description: "Elegant names with Kanji characters and cultural significance", gradient: "from-pink-500/10 to-pink-500/5", border: "border-pink-500/20" },
    { emoji: "🇸🇦", title: "Arabic Names", count: "400 names", description: "Beautiful names from Arabic tradition and heritage", gradient: "from-green-500/10 to-green-500/5", border: "border-green-500/20" },
    { emoji: "🌍", title: "African Names", count: "374 names", description: "Diverse names from across the African continent", gradient: "from-amber-500/10 to-amber-500/5", border: "border-amber-500/20" },
    { emoji: "🇮🇪", title: "Irish Names", count: "20 names", description: "Celtic names with rich Irish history and folklore", gradient: "from-emerald-500/10 to-emerald-500/5", border: "border-emerald-500/20" },
    { emoji: "✝️", title: "Biblical Names", count: "268 names", description: "Traditional names from biblical texts and scripture", gradient: "from-blue-500/10 to-blue-500/5", border: "border-blue-500/20" },
    { emoji: "🇬🇧🇺🇸", title: "English/American", count: "1,103 names", description: "Classic and modern English and American names", gradient: "from-indigo-500/10 to-indigo-500/5", border: "border-indigo-500/20" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-accent/5 text-foreground">
      <SEO 
        title="3,900+ Unique Baby Names from 8 Cultures You've Never Heard Of | Naming Legacy"
        description="Tired of the same overused names? Discover rare, meaningful baby names from Indian, Chinese, Japanese, Arabic, African, Irish, Biblical & English traditions. Free generator with meanings - no signup needed!"
        ogTitle="Find Your Baby's Perfect Name from 8 World Cultures"
        ogDescription="Explore 3,900+ authentic names with deep cultural meanings. From Sanskrit to Swahili - discover the name that tells your child's unique story."
        canonical="https://naminglegacy.com"
        webSite={{
          name: "Naming Legacy",
          description: "Discover authentic baby names from 8 rich cultural traditions around the world. Free, private, no sign-up required.",
          url: "https://naminglegacy.com"
        }}
        itemList={{
          name: "Cultural Baby Name Collections",
          description: "Explore baby names from 8 diverse cultural traditions",
          numberOfItems: 8,
          itemListElement: [
            { name: "Indian Baby Names", description: "1,143 names with Sanskrit origins and spiritual meanings", position: 1 },
            { name: "English & American Baby Names", description: "1,103 classic and modern Western names", position: 2 },
            { name: "Chinese Baby Names", description: "400 names with traditional Hanzi characters", position: 3 },
            { name: "Arabic Baby Names", description: "400 names from Arabic heritage and tradition", position: 4 },
            { name: "African Baby Names", description: "374 diverse names from across the African continent", position: 5 },
            { name: "Biblical Baby Names", description: "268 names from sacred scriptures with timeless meanings", position: 6 },
            { name: "Japanese Baby Names", description: "216 elegant names with Kanji significance", position: 7 },
            { name: "Irish Baby Names", description: "20 Celtic names with rich folklore connections", position: 8 }
          ]
        }}
      />
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-lg border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <div className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Naming Legacy
                </div>
                <p className="text-xs text-muted-foreground hidden sm:block">Discover global baby names</p>
              </div>
            </div>

            {/* Navigation Links - Desktop */}
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/name-style-quiz" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors" data-testid="nav-link-quiz">
                Name Quiz ✨
              </Link>
              <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-link-blog">
                Blog
              </Link>
              <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-link-about">
                About
              </Link>
              <Link href="/faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-link-faq">
                FAQ
              </Link>
            </nav>

            <div className="flex items-center gap-2">
              {/* Dark Mode Toggle */}
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleDarkMode}
                className="p-2 rounded-lg hover:bg-accent transition-colors"
                data-testid="button-toggle-theme"
              >
                <Sun className="w-5 h-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute w-5 h-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>

              {/* Mobile Menu */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="p-2 rounded-lg hover:bg-accent transition-colors md:hidden"
                    data-testid="button-mobile-menu"
                  >
                    <Menu className="w-5 h-5" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px] sm:w-[320px]">
                  <nav className="flex flex-col gap-4 mt-8">
                    <SheetClose asChild>
                      <Link href="/" className="flex items-center gap-3 text-lg font-medium text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-nav-home">
                        Home
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/name-style-quiz" className="flex items-center gap-3 text-lg font-medium text-primary hover:text-primary/80 transition-colors py-2" data-testid="mobile-nav-quiz">
                        ✨ Name Style Quiz
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/blog" className="flex items-center gap-3 text-lg font-medium text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-nav-blog">
                        Blog
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/about" className="flex items-center gap-3 text-lg font-medium text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-nav-about">
                        About
                      </Link>
                    </SheetClose>
                    <SheetClose asChild>
                      <Link href="/faq" className="flex items-center gap-3 text-lg font-medium text-foreground hover:text-primary transition-colors py-2" data-testid="mobile-nav-faq">
                        FAQ
                      </Link>
                    </SheetClose>
                  </nav>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="text-center mb-16 animate-fade-in pt-8">
          <div className="inline-flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full mb-6">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-accent-foreground">Free • No Sign-up Required</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Discover Baby Names From Around the World
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore authentic baby names from 8 rich cultural traditions including Indian, Chinese, Japanese, Arabic, African, Irish, Biblical, and English/American heritage.
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 mt-8 mb-12">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">3,900+</div>
              <div className="text-sm text-muted-foreground">Baby Names</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">8</div>
              <div className="text-sm text-muted-foreground">Cultural Traditions</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success">100%</div>
              <div className="text-sm text-muted-foreground">Private & Free</div>
            </div>
          </div>
        </section>

        {/* Quiz CTA Banner */}
        <section className="mb-12">
          <Link href="/name-style-quiz">
            <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 border border-primary/20 rounded-2xl p-6 sm:p-8 hover:shadow-lg transition-all cursor-pointer group" data-testid="banner-quiz">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="text-4xl">✨</div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-xl font-bold mb-1">Not Sure Where to Start?</h3>
                    <p className="text-muted-foreground">Take our free 2-minute quiz to discover your unique naming style</p>
                  </div>
                </div>
                <Button size="lg" className="group-hover:bg-primary/90 transition-colors whitespace-nowrap" data-testid="button-take-quiz">
                  Take the Quiz
                </Button>
              </div>
            </div>
          </Link>
        </section>

        {/* Main Generator Interface */}
        <section id="generator" className="mb-16">
          <NameGenerator />
        </section>

        {/* Features Section */}
        <section className="mt-20 mb-16 py-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Why Choose Naming Legacy?</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            A trusted resource for parents discovering the perfect name for their baby
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className={`w-12 h-12 ${feature.bgColor} rounded-lg flex items-center justify-center mb-4`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Categories Overview */}
        <section id="categories" className="mt-20 mb-16 py-12 bg-accent/5 rounded-3xl px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4">Explore Cultural Traditions</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            From ancient traditions to modern favorites, discover baby names from diverse cultures around the world.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {culturalTraditions.map((tradition, index) => (
              <Card key={index} className={`bg-gradient-to-br ${tradition.gradient} border ${tradition.border} hover:shadow-lg transition-all hover:-translate-y-1`}>
                <CardContent className="p-6">
                  <div className="text-4xl mb-3">{tradition.emoji}</div>
                  <h3 className="font-semibold mb-1">{tradition.title}</h3>
                  <div className="text-xs font-medium text-primary mb-2">{tradition.count}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tradition.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* About */}
            <div>
              <h4 className="font-semibold mb-4">About</h4>
              <p className="text-sm text-muted-foreground">
                Naming Legacy helps you discover authentic baby names from rich cultural traditions around the world.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a 
                    href="#categories" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-all-categories"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    All Categories
                  </a>
                </li>
                <li>
                  <a 
                    href="#generator" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-how-it-works"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    How It Works
                  </a>
                </li>
                <li><Link href="/privacy" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-privacy">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-terms">Terms of Service</Link></li>
                <li><Link href="/advertising-disclosure" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-advertising-disclosure">Advertising Disclosure</Link></li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">About Us</Link></li>
                <li><Link href="/blog" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-blog">Blog & Guides</Link></li>
                <li><Link href="/editorial-guidelines" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-editorial">Editorial Guidelines</Link></li>
                <li><Link href="/research-methodology" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-research">Research Methodology</Link></li>
                <li>
                  <a 
                    href="#categories" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-cultural-traditions"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Cultural Traditions
                  </a>
                </li>
                <li><Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">FAQ</Link></li>
              </ul>
            </div>

          </div>

          <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              © 2024 Naming Legacy. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-destructive fill-destructive" />
              <span>for creative minds</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
