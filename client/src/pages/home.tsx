import { useTheme } from "next-themes";
import { Link } from "wouter";
import { Sun, Moon, MessageSquare, Zap, Settings, Shield, Download, Heart, Lightbulb, Twitter, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { NameGenerator } from "@/components/name-generator";
import { getNameStats } from "@/lib/name-generator";

export default function Home() {
  const { theme, setTheme } = useTheme();
  const stats = getNameStats();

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
      description: "Explore 2,600+ authentic names from 8 global cultural traditions.",
      color: "text-secondary",
      bgColor: "bg-secondary/10",
    },
  ];

  const categoryCards = [
    { emoji: "🧝", title: "Fantasy Names", description: "Elves, dwarves, dragons, and magical creatures", gradient: "from-primary/10 to-primary/5", border: "border-primary/20" },
    { emoji: "🚀", title: "Sci-Fi Names", description: "Space explorers, aliens, and futuristic characters", gradient: "from-secondary/10 to-secondary/5", border: "border-secondary/20" },
    { emoji: "👶", title: "Baby Names", description: "Traditional and modern names for your little one", gradient: "from-success/10 to-success/5", border: "border-success/20" },
    { emoji: "🐾", title: "Pet Names", description: "Perfect names for cats, dogs, and exotic pets", gradient: "from-accent to-accent/50", border: "border-border" },
    { emoji: "⚡", title: "Mythological", description: "Names inspired by gods and ancient legends", gradient: "from-primary/10 to-primary/5", border: "border-primary/20" },
    { emoji: "🦸", title: "Superhero/Villain", description: "Heroic and villainous character names", gradient: "from-secondary/10 to-secondary/5", border: "border-secondary/20" },
    { emoji: "🎮", title: "Usernames", description: "Cool gamer tags and online identities", gradient: "from-success/10 to-success/5", border: "border-success/20" },
    { emoji: "🏴‍☠️", title: "Special Collections", description: "Pirates, steampunk, comedy, and more", gradient: "from-accent to-accent/50", border: "border-border" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Naming Legacy
                </h1>
                <p className="text-xs text-muted-foreground hidden sm:block">Discover global baby names</p>
              </div>
            </div>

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
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-accent/50 px-4 py-2 rounded-full mb-6">
            <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-accent-foreground">Free • No Sign-up Required</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
            Discover Baby Names
            <br className="hidden sm:block" />
            <span className="text-foreground">From Around the World</span>
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore authentic baby names from 8 rich cultural traditions including Indian, Chinese, Japanese, Arabic, African, Irish, Biblical, and English/American heritage. 
            Find the perfect name with meanings, origins, and cultural significance.
          </p>

          {/* Category Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto mb-8">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-primary" data-testid="stat-categories">{stats.categories}+</div>
                <div className="text-sm text-muted-foreground">Categories</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-secondary" data-testid="stat-names">{stats.totalNames}+</div>
                <div className="text-sm text-muted-foreground">Names</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-success" data-testid="stat-free">100%</div>
                <div className="text-sm text-muted-foreground">Free</div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-accent-foreground" data-testid="stat-possibilities">∞</div>
                <div className="text-sm text-muted-foreground">Possibilities</div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Main Generator Interface */}
        <section id="generator">
          <NameGenerator />
        </section>

        {/* Features Section */}
        <section className="mt-16 mb-12">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Naming Legacy?</h2>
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
        <section id="categories" className="mt-16 mb-12">
          <h2 className="text-3xl font-bold text-center mb-4">Explore Cultural Traditions</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            From ancient traditions to modern favorites, discover baby names from diverse cultures around the world.
          </p>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categoryCards.map((card, index) => (
              <Card key={index} className={`bg-gradient-to-br ${card.gradient} border ${card.border} hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer`}>
                <CardContent className="p-6">
                  <div className="text-3xl mb-3">{card.emoji}</div>
                  <h3 className="font-semibold mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground">{card.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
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
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a 
                    href="#categories" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-name-meanings"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Name Meanings
                  </a>
                </li>
                <li>
                  <a 
                    href="#generator" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-naming-guide"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Naming Guide
                  </a>
                </li>
                <li>
                  <a 
                    href="#categories" 
                    className="text-muted-foreground hover:text-foreground transition-colors"
                    data-testid="link-blog"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Blog
                  </a>
                </li>
                <li><Link href="/faq" className="text-muted-foreground hover:text-foreground transition-colors" data-testid="link-faq">FAQ</Link></li>
              </ul>
            </div>

            {/* Connect */}
            <div>
              <h4 className="font-semibold mb-4">Connect</h4>
              <div className="flex gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 p-0 bg-accent hover:bg-primary hover:text-primary-foreground"
                  data-testid="link-twitter"
                >
                  <Twitter className="w-5 h-5" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-10 h-10 p-0 bg-accent hover:bg-primary hover:text-primary-foreground"
                  data-testid="link-github"
                >
                  <Github className="w-5 h-5" />
                </Button>
              </div>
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
