import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function AfricanCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="374 African Baby Names from Diverse Cultures & Traditions | Naming Legacy"
        description="Discover 374 authentic African baby names across the continent. Explore Swahili, Yoruba, Akan day names from West, East, and Southern Africa."
        canonical="https://randomnamechaos.com/cultures/african"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🌍</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">African Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Discover 374 diverse names from across the African continent
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            African naming traditions reflect the continent's incredible diversity, encompassing thousands of ethnic groups, languages, and cultural practices. Names often tell stories, mark circumstances of birth, or express family hopes and values.
          </p>

          <h2>The Diversity of African Names</h2>
          <p>
            Africa's 54 countries and thousands of ethnic groups create rich naming diversity. From Swahili names in East Africa to Yoruba names in West Africa, each tradition carries unique cultural significance and linguistic beauty.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Circumstantial Names</h3>
                <p className="text-sm text-muted-foreground">Many African cultures name children based on birth circumstances, day of week, or season.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Proverb Names</h3>
                <p className="text-sm text-muted-foreground">Some names are shortened proverbs, carrying wisdom and cultural values.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Spiritual Names</h3>
                <p className="text-sm text-muted-foreground">Names expressing gratitude to ancestors, gods, or the divine.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Virtue Names</h3>
                <p className="text-sm text-muted-foreground">Names expressing desired qualities like strength, wisdom, or beauty.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular African Names</h2>
          <p>
            Names from across the African continent with beautiful meanings:
          </p>
          <ul>
            <li><strong>Amara (Igbo):</strong> Grace, mercy</li>
            <li><strong>Kofi (Akan):</strong> Born on Friday</li>
            <li><strong>Zuri (Swahili):</strong> Beautiful, good</li>
            <li><strong>Kwame (Akan):</strong> Born on Saturday</li>
            <li><strong>Asha (Swahili):</strong> Life, hope</li>
            <li><strong>Jabari (Swahili):</strong> Brave, fearless</li>
          </ul>

          <h2>Regional Traditions</h2>
          <p>
            West African naming often includes day names (naming children after the day of their birth). East African names frequently draw from Swahili, a language that blends Bantu and Arabic influences. Southern African names may incorporate click sounds unique to languages like Xhosa and Zulu.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse African Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 374 authentic African names from diverse cultures
            </p>
            <Button size="lg" asChild data-testid="button-browse-african-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
