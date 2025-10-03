import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";

export default function IndianCulture() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="1,143 Indian Baby Names - Sanskrit, Hindu & Regional Traditions | Naming Legacy"
        description="Explore 1,143 authentic Indian baby names with spiritual significance. Discover Sanskrit origins, Hindu mythology, and regional variations across India."
        canonical="https://randomnamechaos.com/cultures/indian"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-8">
          <div className="text-6xl mb-4">🇮🇳</div>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Indian Baby Names</h1>
          <p className="text-xl text-muted-foreground">
            Discover 1,143 authentic Indian names rich with spiritual significance and cultural heritage
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="lead">
            Indian naming traditions represent one of the world's most ancient and spiritually rich systems. With roots in Sanskrit, Hindu philosophy, and diverse regional cultures, Indian names carry profound meanings that reflect spiritual aspirations, divine qualities, and cosmic principles.
          </p>

          <h2>Cultural Significance</h2>
          <p>
            In Indian tradition, names are more than identifiers—they're blessings, prayers, and aspirations. Parents carefully choose names believing they influence a child's character and destiny through the vibrational qualities of sound.
          </p>

          <div className="grid sm:grid-cols-2 gap-4 not-prose my-8">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Divine Names</h3>
                <p className="text-sm text-muted-foreground">Names inspired by Hindu deities like Krishna, Lakshmi, Shiva, and Ganesh invoke divine blessings and protection.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Nature-Based</h3>
                <p className="text-sm text-muted-foreground">Names like Akash (sky), Parvati (earth), and Surya (sun) reflect divinity seen in nature.</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Virtue Names</h3>
                <p className="text-sm text-muted-foreground">Names expressing qualities like Satya (truth), Shanti (peace), and Prema (love).</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold mb-2">Regional Diversity</h3>
                <p className="text-sm text-muted-foreground">Unique patterns from Hindi, Tamil, Telugu, Bengali, and other regional traditions.</p>
              </CardContent>
            </Card>
          </div>

          <h2>Popular Indian Names</h2>
          <p>
            Modern Indian names balance traditional spiritual significance with contemporary appeal:
          </p>
          <ul>
            <li><strong>Arjun:</strong> Hero of the Bhagavad Gita, symbolizing righteousness</li>
            <li><strong>Aadhya:</strong> Beginning, first power, feminine form of primordial energy</li>
            <li><strong>Rohan:</strong> Ascending or spiritual progress</li>
            <li><strong>Ananya:</strong> Unique, without comparison</li>
            <li><strong>Vihaan:</strong> Dawn or beginning of a new era</li>
            <li><strong>Diya:</strong> Lamp or light, representing knowledge and enlightenment</li>
          </ul>

          <h2>Naming Traditions</h2>
          <p>
            Many Indian families consult a child's nakshatra (birth star) to determine auspicious first syllables. Astrologers calculate the baby's star based on birth time and location, recommending syllables that harmonize with the child's life path.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center not-prose mt-12">
            <h3 className="text-2xl font-bold mb-3">Browse Indian Baby Names</h3>
            <p className="text-muted-foreground mb-6">
              Explore 1,143 authentic Indian names with spiritual significance
            </p>
            <Button size="lg" asChild data-testid="button-browse-indian-names">
              <Link href="/">Start Exploring</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
