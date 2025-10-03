import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function EnglishAmericanCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="1,103 English & American Baby Names - Classic to Modern | Naming Legacy"
        description="Explore 1,103 English and American baby names from Anglo-Saxon roots to modern innovations. Discover classic, vintage, and contemporary trends."
        canonical="https://randomnamechaos.com/cultures/english-american"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🇬🇧🇺🇸</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">English & American Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Explore 1,103 classic and modern names from English and American tradition
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            English and American naming traditions blend Anglo-Saxon roots, Norman influences, biblical heritage, and modern innovations. These names represent centuries of linguistic evolution and cultural exchange, from medieval England to contemporary America.
          </p>

          <h2>Historical Evolution</h2>
          <p>
            English names evolved from Anglo-Saxon roots through Norman conquest, incorporating French, Latin, and biblical influences. American naming added new dimensions through cultural melting pot dynamics and creative innovations.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Classic Names</h3>
                <p className="text-sm text-muted-foreground">Timeless names like William, Elizabeth, James, and Catherine that span generations.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Virtue Names</h3>
                <p className="text-sm text-muted-foreground">Puritan-inspired names like Grace, Faith, Hope, and Charity expressing values.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Nature Names</h3>
                <p className="text-sm text-muted-foreground">Names like Rose, Lily, River, and Forest reflecting natural beauty.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Modern Innovations</h3>
                <p className="text-sm text-muted-foreground">Contemporary American creativity with unique spellings and new combinations.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular English & American Names</h2>
          <p>
            Names that balance tradition with contemporary appeal:
          </p>
          <ul>
            <li><strong>Oliver:</strong> Olive tree—symbol of peace and dignity</li>
            <li><strong>Emma:</strong> Universal, whole—classic and beloved</li>
            <li><strong>Henry:</strong> Home ruler—royal and distinguished</li>
            <li><strong>Charlotte:</strong> Free woman—elegant and timeless</li>
            <li><strong>Benjamin:</strong> Son of the right hand—biblical favorite</li>
            <li><strong>Amelia:</strong> Work, industrious—vintage charm</li>
          </ul>

          <h2>Naming Trends</h2>
          <p>
            English and American naming shows dynamic trends: cyclical returns to vintage names, surname-as-first-name patterns, gender-neutral naming, nature-inspired choices, and creative spellings. These trends reflect evolving cultural values while maintaining connections to heritage.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse English & American Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 1,103 names from classic to contemporary
            </p>
            <Button size="lg" asChild data-testid="button-browse-english-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
