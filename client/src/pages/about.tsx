import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Heart, Globe, Shield, BookOpen, Users, Sparkles, Mail } from "lucide-react";
import { SEO } from "@/components/seo";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Why We Created the World's Most Diverse Baby Name Database | About Naming Legacy"
        description="Obsessed parents spent 2 years researching 3,900+ names from Sanskrit scrolls to Celtic legends. Here's the story behind each hand-picked name - and why your baby deserves one with meaning."
        ogTitle="The Story Behind 3,900+ Carefully Researched Baby Names"
        ogDescription="From ancient texts to cultural experts - discover how we built a baby name resource that honors every tradition."
        canonical="https://naminglegacy.com/about"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold mb-6">About Naming Legacy</h1>
        
        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl text-muted-foreground mb-8">
            Naming Legacy is a free, privacy-first baby name discovery platform dedicated to helping parents find authentic names from diverse cultural traditions around the world.
          </p>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Heart className="w-8 h-8 text-primary" />
              Our Mission
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We believe that choosing a name for your child is one of the most meaningful decisions parents make. A name carries heritage, culture, identity, and hope for the future. Our mission is to make authentic cultural names from around the world accessible to all parents, regardless of their background.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              In an increasingly connected world, many parents seek names that honor their heritage, celebrate diversity, or simply resonate with beauty and meaning from cultures different from their own. Naming Legacy bridges these cultural boundaries, offering a curated collection of over 3,900 names from 8 rich traditions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We're committed to presenting names with cultural respect and authenticity, understanding that each name has deep significance within its tradition. Whether you're looking for a name that connects your child to their ancestry or one that simply speaks to your heart, we're here to help you discover it.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Users className="w-8 h-8 text-secondary" />
              Meet the Founder
            </h2>
            <div className="bg-gradient-to-br from-primary/5 to-secondary/5 border border-primary/20 rounded-lg p-6 mb-6">
              <div className="flex flex-col sm:flex-row gap-6 items-start">
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center text-3xl font-bold text-primary shrink-0">
                  LS
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Lee Szkotnicki, PhD</h3>
                  <p className="text-sm text-primary font-medium mb-3">Founder & Lead Researcher</p>
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    Lee holds a PhD in Genetics from Duke University, bringing a unique scientific perspective to the study of names and their cultural significance. With a deep passion for understanding how names carry meaning across generations and cultures, Lee founded Naming Legacy to help parents discover authentic, meaningful names for their children.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    "Names are more than just labels — they're the first gift we give our children, carrying hopes, heritage, and identity. My goal with Naming Legacy is to make culturally rich, authentic names accessible to every parent, no matter their background."
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-6 flex items-center gap-2">
              <Globe className="w-8 h-8 text-secondary" />
              Our Collection
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <Card className="border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-orange-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🇮🇳</div>
                  <h3 className="font-bold text-lg mb-2">Indian Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">1,143 authentic names</p>
                  <p className="text-sm">Rich spiritual heritage from one of the world's oldest civilizations, spanning Sanskrit, Hindi, Tamil, and regional traditions.</p>
                </CardContent>
              </Card>

              <Card className="border-red-500/20 bg-gradient-to-br from-red-500/10 to-red-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🇨🇳</div>
                  <h3 className="font-bold text-lg mb-2">Chinese Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">400 names with Hanzi characters</p>
                  <p className="text-sm">Traditional names featuring beautiful Chinese characters, each carrying profound cultural and philosophical significance.</p>
                </CardContent>
              </Card>

              <Card className="border-pink-500/20 bg-gradient-to-br from-pink-500/10 to-pink-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🇯🇵</div>
                  <h3 className="font-bold text-lg mb-2">Japanese Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">216 names with Kanji</p>
                  <p className="text-sm">Elegant names with Kanji characters reflecting Japanese aesthetic values and natural beauty.</p>
                </CardContent>
              </Card>

              <Card className="border-green-500/20 bg-gradient-to-br from-green-500/10 to-green-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🇸🇦</div>
                  <h3 className="font-bold text-lg mb-2">Arabic Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">400 traditional names</p>
                  <p className="text-sm">Beautiful names from Arabic tradition, spanning classical and modern selections from across the Arab world.</p>
                </CardContent>
              </Card>

              <Card className="border-amber-500/20 bg-gradient-to-br from-amber-500/10 to-amber-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🌍</div>
                  <h3 className="font-bold text-lg mb-2">African Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">374 diverse names</p>
                  <p className="text-sm">Names from across the African continent, representing the rich diversity of African cultures and languages.</p>
                </CardContent>
              </Card>

              <Card className="border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 to-emerald-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🇮🇪</div>
                  <h3 className="font-bold text-lg mb-2">Irish Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">20 Celtic names</p>
                  <p className="text-sm">Traditional Celtic names with deep roots in Irish history, mythology, and folklore.</p>
                </CardContent>
              </Card>

              <Card className="border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-blue-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">✝️</div>
                  <h3 className="font-bold text-lg mb-2">Biblical Names</h3>
                  <p className="text-sm text-muted-foreground mb-2">268 scriptural names</p>
                  <p className="text-sm">Traditional names from biblical texts, carrying timeless spiritual significance across cultures.</p>
                </CardContent>
              </Card>

              <Card className="border-indigo-500/20 bg-gradient-to-br from-indigo-500/10 to-indigo-500/5">
                <CardContent className="p-6">
                  <div className="text-2xl mb-2">🇬🇧🇺🇸</div>
                  <h3 className="font-bold text-lg mb-2">English/American</h3>
                  <p className="text-sm text-muted-foreground mb-2">1,103 classic names</p>
                  <p className="text-sm">Traditional and modern names from English and American heritage, from timeless classics to contemporary favorites.</p>
                </CardContent>
              </Card>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <BookOpen className="w-8 h-8 text-success" />
              Our Research Methodology
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Every name in our database has been carefully researched and curated to ensure authenticity and cultural respect. Our research process includes:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
              <li><strong>Primary Source Research:</strong> We consult historical records, cultural databases, and native language resources to verify name authenticity.</li>
              <li><strong>Cultural Consultation:</strong> We work with cultural experts and native speakers to ensure proper representation and context.</li>
              <li><strong>Linguistic Accuracy:</strong> For names with non-Latin scripts (Chinese Hanzi, Japanese Kanji, Arabic script), we ensure accurate character representation.</li>
              <li><strong>Gender Classification:</strong> We categorize names by traditional gender associations while recognizing that many names are used across genders in different contexts.</li>
              <li><strong>Continuous Updates:</strong> Our database is regularly updated with new names and refined information based on user feedback and ongoing research.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              We understand that names are deeply personal and culturally significant. Our team is committed to presenting each name with the respect and accuracy it deserves, helping you make an informed choice for your child.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Shield className="w-8 h-8 text-primary" />
              Privacy & Trust
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Your privacy is our highest priority. Naming Legacy is built with privacy-first principles:
            </p>
            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6 mb-4">
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <span><strong>100% Client-Side:</strong> All name generation happens in your browser. No data is sent to our servers.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <span><strong>No Account Required:</strong> Use all features without signing up or providing personal information.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <span><strong>Local Storage Only:</strong> Your favorites are stored only on your device and never leave your browser.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <span><strong>No Tracking:</strong> We don't track your searches or name preferences.</span>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-success rounded-full mt-2"></div>
                  <span><strong>Always Free:</strong> Naming Legacy will always be free to use with no hidden fees or premium tiers.</span>
                </li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Users className="w-8 h-8 text-secondary" />
              Who We Serve
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Naming Legacy is designed for parents and families at every stage of their naming journey:
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-2">Expectant Parents</h3>
                <p className="text-sm text-muted-foreground">Discover names that resonate with your family's heritage or explore new cultural traditions.</p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-2">Multicultural Families</h3>
                <p className="text-sm text-muted-foreground">Find names that honor multiple cultural backgrounds and celebrate your family's diversity.</p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-2">Adoptive Parents</h3>
                <p className="text-sm text-muted-foreground">Choose culturally meaningful names that honor your child's heritage.</p>
              </div>
              <div className="border rounded-lg p-4">
                <h3 className="font-bold mb-2">Name Enthusiasts</h3>
                <p className="text-sm text-muted-foreground">Explore the beauty and diversity of names from cultures around the world.</p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Sparkles className="w-8 h-8 text-primary" />
              Looking Forward
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Naming Legacy is continuously evolving. We're committed to expanding our collection, adding more cultural traditions, and enhancing our features based on community feedback. Future developments include:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
              <li>Expanded Irish name collection with pronunciation guides</li>
              <li>Additional cultural traditions including Nordic, Slavic, and Latin American names</li>
              <li>Name comparison tools to help you decide between favorites</li>
              <li>Community features for sharing name experiences and insights</li>
              <li>Enhanced filtering by origin region, time period, and cultural significance</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Thank you for choosing Naming Legacy as your companion in this meaningful journey. We're honored to help you find the perfect name for your little one.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4 flex items-center gap-2">
              <Mail className="w-8 h-8 text-primary" />
              Contact Us
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              We love hearing from our community! Whether you have a question, feedback, or want to suggest a name for our database, we'd love to hear from you.
            </p>
            <div className="bg-muted/30 rounded-lg p-6">
              <p className="text-muted-foreground mb-2">
                <strong>Email:</strong>{" "}
                <a href="mailto:leeszkotnicki@gmail.com" className="text-primary hover:underline" data-testid="link-contact-email">
                  leeszkotnicki@gmail.com
                </a>
              </p>
              <p className="text-sm text-muted-foreground">
                We typically respond within 48 hours.
              </p>
            </div>
          </section>

          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-3">Ready to Find Your Perfect Name?</h3>
            <p className="text-muted-foreground mb-6">
              Explore over 3,900 names from 8 cultural traditions
            </p>
            <Button size="lg" asChild data-testid="button-start-exploring">
              <Link href="/">Start Exploring Names</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
