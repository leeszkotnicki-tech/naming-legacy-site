import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function ChineseCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="400 Chinese Baby Names with Hanzi Characters & Meanings | Naming Legacy"
        description="Discover 400 traditional Chinese names with beautiful Hanzi characters. Learn about Five Elements philosophy, generational naming, and character meanings."
        canonical="https://randomnamechaos.com/cultures/chinese"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🇨🇳</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Chinese Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Explore 400 traditional Chinese names featuring beautiful Hanzi characters
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Chinese naming traditions blend ancient philosophy, family heritage, and the art of character selection. Each name combines Hanzi characters that carry profound meanings and create harmonious combinations reflecting Chinese values of balance and prosperity.
          </p>

          <h2>The Art of Hanzi Selection</h2>
          <p>
            Chinese names typically consist of three parts: the family name (surname) followed by one or two characters for the given name. Parents carefully select Hanzi characters considering their meanings, stroke counts, and how they sound together.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Character Meanings</h3>
                <p className="text-sm text-muted-foreground">Each Hanzi carries specific meanings—parents choose characters expressing virtues like wisdom, strength, or beauty.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Five Elements</h3>
                <p className="text-sm text-muted-foreground">Names may incorporate the Wu Xing (five elements): wood, fire, earth, metal, and water for balance.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Generational Names</h3>
                <p className="text-sm text-muted-foreground">Many families use generation poems where siblings share one character, showing family connection.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Stroke Count</h3>
                <p className="text-sm text-muted-foreground">The number of strokes in characters can be analyzed for auspicious numerological significance.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular Chinese Names</h2>
          <p>
            Contemporary Chinese names balance traditional values with modern appeal:
          </p>
          <ul>
            <li><strong>Wei (伟):</strong> Great, magnificent—expressing hopes for achievement</li>
            <li><strong>Jing (静):</strong> Quiet, calm—reflecting the value of inner peace</li>
            <li><strong>Ming (明):</strong> Bright, clear—suggesting intelligence and clarity</li>
            <li><strong>Xiu (秀):</strong> Elegant, beautiful—expressing grace and refinement</li>
            <li><strong>Li (丽):</strong> Beautiful, pretty—traditional feminine character</li>
            <li><strong>Yun (云):</strong> Cloud—suggesting ethereal beauty and freedom</li>
          </ul>

          <h2>Naming Philosophy</h2>
          <p>
            Chinese naming philosophy reflects Confucian values, Taoist principles, and the importance of family lineage. Names express parental aspirations while maintaining harmony with family traditions and Chinese cosmology.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse Chinese Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 400 authentic Chinese names with Hanzi characters
            </p>
            <Button size="lg" asChild data-testid="button-browse-chinese-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
