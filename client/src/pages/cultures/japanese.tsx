import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function JapaneseCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="216 Japanese Baby Names with Kanji Characters | Naming Legacy"
        description="Explore 216 elegant Japanese names with beautiful Kanji. Discover seasonal associations, nature-inspired meanings, and traditional naming customs."
        canonical="https://randomnamechaos.com/cultures/japanese"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🇯🇵</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Japanese Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Discover 216 elegant Japanese names with beautiful Kanji characters
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Japanese naming traditions represent a unique fusion of art, language, and philosophy. Through elegant Kanji characters, Japanese names convey complex meanings, seasonal associations, and aesthetic values reflecting the culture's deep appreciation for nature and harmony.
          </p>

          <h2>The Art of Kanji</h2>
          <p>
            Kanji characters in names offer remarkable flexibility—the same sound can be written with different characters, each carrying distinct meanings. This allows parents to customize both the sound and deeper significance of their child's name.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Nature-Inspired</h3>
                <p className="text-sm text-muted-foreground">Names like Sakura (cherry blossom), Haru (spring), and Yuki (snow) reflect nature's beauty.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Seasonal Names</h3>
                <p className="text-sm text-muted-foreground">Each season carries specific associations—spring (renewal), summer (vitality), autumn (maturity), winter (purity).</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Visual Balance</h3>
                <p className="text-sm text-muted-foreground">Parents consider how Kanji characters look together—their balance and overall visual harmony.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Multiple Readings</h3>
                <p className="text-sm text-muted-foreground">Kanji can have different pronunciations, offering creative naming possibilities.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular Japanese Names</h2>
          <p>
            Contemporary Japanese names blend traditional aesthetics with modern sensibilities:
          </p>
          <ul>
            <li><strong>Haruto (陽翔):</strong> Sun + soar—suggesting rising success</li>
            <li><strong>Himari (陽葵):</strong> Sun + hollyhock—brightness and beauty</li>
            <li><strong>Ren (蓮):</strong> Lotus—symbolizing purity and enlightenment</li>
            <li><strong>Yui (結衣):</strong> Tie + clothing—connection and care</li>
            <li><strong>Sakura (桜):</strong> Cherry blossom—timeless Japanese beauty</li>
            <li><strong>Aoi (葵):</strong> Hollyhock—strength and nobility</li>
          </ul>

          <h2>Naming Philosophy</h2>
          <p>
            Japanese naming philosophy values harmony, nature appreciation, and aesthetic beauty. Names express parental hopes while reflecting Japanese cultural values of balance and refinement.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse Japanese Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 216 authentic Japanese names with Kanji characters
            </p>
            <Button size="lg" asChild data-testid="button-browse-japanese-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
