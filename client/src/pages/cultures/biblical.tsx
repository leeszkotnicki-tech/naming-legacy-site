import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function BiblicalCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="268 Biblical Baby Names from Scripture | Naming Legacy"
        description="Discover 268 biblical baby names from Old and New Testament. Learn about prophets, patriarchs, apostles, and spiritual significance of scriptural names."
        canonical="https://randomnamechaos.com/cultures/biblical"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">✝️</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Biblical Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Discover 268 timeless names from biblical tradition and scripture
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Biblical names carry thousands of years of spiritual significance, connecting children to sacred texts and religious heritage. These timeless names span Old and New Testament traditions, offering deep meaning and cross-cultural recognition.
          </p>

          <h2>Spiritual Significance</h2>
          <p>
            Biblical names aren't just historical—they represent faith, values, and spiritual aspirations. Many biblical names directly mean attributes of God or express gratitude for divine blessings.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Patriarchal Names</h3>
                <p className="text-sm text-muted-foreground">Names of biblical patriarchs like Abraham, Isaac, and Jacob carry covenant significance.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Prophe

tic Names</h3>
                <p className="text-sm text-muted-foreground">Names of prophets like Isaiah, Jeremiah, and Daniel express divine calling.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Virtue Names</h3>
                <p className="text-sm text-muted-foreground">Names expressing faith, grace, hope, and other spiritual virtues.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">New Testament</h3>
                <p className="text-sm text-muted-foreground">Names of apostles, disciples, and early Christians like Peter, Paul, and Mary.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular Biblical Names</h2>
          <p>
            Timeless biblical names that remain beloved across generations:
          </p>
          <ul>
            <li><strong>Noah:</strong> Rest, comfort—builder of the ark</li>
            <li><strong>Sarah:</strong> Princess—wife of Abraham and matriarch</li>
            <li><strong>David:</strong> Beloved—shepherd king and psalmist</li>
            <li><strong>Ruth:</strong> Companion, friend—model of loyalty</li>
            <li><strong>Samuel:</strong> God has heard—prophet and judge</li>
            <li><strong>Abigail:</strong> Father's joy—wise and beautiful woman</li>
          </ul>

          <h2>Cross-Cultural Appeal</h2>
          <p>
            Biblical names transcend specific denominations and cultures. Used by Christians, Jews, and others worldwide, these names offer universal recognition while maintaining deep spiritual roots. Many biblical names have been adapted into multiple languages, creating familiar variations across cultures.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse Biblical Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 268 authentic biblical names with spiritual significance
            </p>
            <Button size="lg" asChild data-testid="button-browse-biblical-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
