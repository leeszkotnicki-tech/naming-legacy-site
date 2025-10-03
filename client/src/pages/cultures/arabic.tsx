import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function ArabicCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="400 Arabic Baby Names - Islamic Traditions & Meanings | Naming Legacy"
        description="Discover 400 Arabic baby names with rich cultural significance. Learn about prophetic names, divine attributes, Islamic ceremonies, and customs."
        canonical="https://randomnamechaos.com/cultures/arabic"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🇸🇦</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Arabic Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Explore 400 beautiful Arabic names with rich cultural and religious significance
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Arabic naming traditions reflect centuries of cultural heritage, religious devotion, and familial pride. Names connect individuals to family lineage, express faith, and carry profound meanings that shape identity across generations.
          </p>

          <h2>Structure and Significance</h2>
          <p>
            Traditional Arabic names can include multiple components: the given name (ism), patronymic chain (nasab), nickname (laqab), honorific (kunya), and origin marker (nisba). Modern practice typically uses simplified versions while maintaining cultural connections.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Prophetic Names</h3>
                <p className="text-sm text-muted-foreground">Names of prophets like Muhammad, Ibrahim, and Yusuf are highly favored in Islamic tradition.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Divine Attributes</h3>
                <p className="text-sm text-muted-foreground">Names like Abdul-Rahman (servant of the Merciful) connect to Allah's 99 names.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Virtue Names</h3>
                <p className="text-sm text-muted-foreground">Names expressing qualities like Amin (trustworthy), Karim (generous), and Salim (safe, perfect).</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Nature & Beauty</h3>
                <p className="text-sm text-muted-foreground">Names like Layla (night), Noor (light), and Yasmin (jasmine) reflect natural beauty.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular Arabic Names</h2>
          <p>
            Contemporary Arabic names blend traditional values with modern appeal:
          </p>
          <ul>
            <li><strong>Adam (آدم):</strong> The first human, meaning "man" or "earth"</li>
            <li><strong>Layla (ليلى):</strong> Night, dark beauty</li>
            <li><strong>Zayn (زين):</strong> Beauty, grace</li>
            <li><strong>Amira (أميرة):</strong> Princess, leader</li>
            <li><strong>Malik (مالك):</strong> King, owner</li>
            <li><strong>Sara (سارة):</strong> Pure, happy</li>
          </ul>

          <h2>Naming Customs</h2>
          <p>
            Islamic tradition includes the aqiqah ceremony on the seventh day after birth, where the child is officially named. The ceremony includes announcing the name, shaving the baby's hair, and reciting the call to prayer.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse Arabic Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 400 authentic Arabic names with rich meanings
            </p>
            <Button size="lg" asChild data-testid="button-browse-arabic-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
