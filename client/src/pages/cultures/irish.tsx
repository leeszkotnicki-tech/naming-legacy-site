import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function IrishCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="20 Irish Baby Names - Celtic Heritage & Gaelic Traditions | Naming Legacy"
        description="Explore 20 authentic Irish baby names with deep Celtic roots. Learn Gaelic mythology, pronunciation guide, Irish saints, and traditional customs."
        canonical="https://randomnamechaos.com/cultures/irish"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🇮🇪</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Irish Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Explore 20 authentic Celtic names with deep Irish heritage
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Irish naming traditions blend ancient Celtic heritage with Christian influences, creating names rich in mythology, history, and linguistic beauty. Irish names connect children to a culture of storytelling, music, and deep-rooted traditions.
          </p>

          <h2>Celtic Heritage</h2>
          <p>
            Irish names often derive from Gaelic, the ancient Celtic language of Ireland. Many names reference Irish mythology, saints, warriors, and the natural landscape of the Emerald Isle.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Mythological Names</h3>
                <p className="text-sm text-muted-foreground">Names from Celtic mythology like Finn (legendary warrior) and Oisin (young deer, famous poet).</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Saint Names</h3>
                <p className="text-sm text-muted-foreground">Names honoring Irish saints like Patrick, Brigid, and Columba who shaped Irish Christianity.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Nature Names</h3>
                <p className="text-sm text-muted-foreground">Names reflecting Ireland's landscape—rivers, hills, and the connection to nature.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Warrior Names</h3>
                <p className="text-sm text-muted-foreground">Names reflecting Ireland's warrior heritage and tales of courage and honor.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular Irish Names</h2>
          <p>
            Traditional Irish names that have gained international appeal:
          </p>
          <ul>
            <li><strong>Liam:</strong> Strong-willed warrior, short for William</li>
            <li><strong>Saoirse:</strong> Freedom, liberty (pronounced SEER-sha)</li>
            <li><strong>Finn:</strong> Fair, white—legendary warrior Finn MacCool</li>
            <li><strong>Niamh:</strong> Bright, radiant (pronounced NEEV)</li>
            <li><strong>Cian:</strong> Ancient, enduring (pronounced KEE-an)</li>
            <li><strong>Aoife:</strong> Beautiful, radiant (pronounced EE-fa)</li>
          </ul>

          <h2>Pronunciation Guide</h2>
          <p>
            Irish names often have spellings that surprise English speakers. The Gaelic language uses different pronunciation rules—for example, "bh" and "mh" sound like "v," and "dh" and "gh" can be silent or sound like "y." Learning these patterns helps appreciate Irish names' authentic beauty.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse Irish Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 20 authentic Celtic names with rich Irish heritage
            </p>
            <Button size="lg" asChild data-testid="button-browse-irish-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
