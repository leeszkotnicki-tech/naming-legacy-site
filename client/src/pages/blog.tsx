import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { SEO } from "@/components/seo";

const blogSeoProps = {
  title: "Baby Naming Secrets: Cultural Stories, Science & Expert Tips | Naming Legacy Blog",
  description: "Why do some names age badly? What do Indian naming ceremonies involve? How does your baby's name affect their life? Discover research-backed insights and cultural deep dives.",
  ogTitle: "The Baby Naming Blog Parents Actually Want to Read",
  ogDescription: "30 in-depth articles on naming traditions, cultural meanings, and the psychology behind names. No fluff - just fascinating insights.",
  canonical: "https://naminglegacy.com/blog"
};

export default function Blog() {
  const articles = [
    {
      slug: "arabic-names-diaspora",
      title: "The Hidden Cost of 'Anglicizing' Your Child's Arabic Name",
      description: "Research shows Arabic names get 60% fewer job callbacks. Discover how diaspora families balance heritage with integration—and the surprising strategies that work.",
      date: "February 4, 2026",
      readTime: "14 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "arabic-surnames-tribal-heritage",
      title: "What Your Arabic Surname Reveals About Your Ancestry",
      description: "Did you know Arabic names can encode 10 generations of family history? Decode the hidden meaning in surnames like Al-Baghdadi, Al-Tamimi, and Al-Haddad.",
      date: "February 1, 2026",
      readTime: "16 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "chinese-bazi-five-elements-naming",
      title: "Why Chinese Parents Consult Astrologers Before Naming Their Baby",
      description: "Your child's birth time determines which of the Five Elements they lack. Learn how Ba Zi masters select names that balance Wood, Fire, Earth, Metal, and Water.",
      date: "February 1, 2026",
      readTime: "18 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "survivalist-journal-dad-blog-renaissance",
      title: "The Survivalist's Journal: The Architecture of Chaos, Humor, and the Dad Blog Renaissance",
      description: "Explore how chaos, humor, and authenticity are reshaping parenting blogs in 2025. From the dad blog renaissance to SEO strategies for honest parenting content.",
      date: "January 13, 2026",
      readTime: "8 min read",
      category: "Parenting Trends",
    },
    {
      slug: "sibling-naming-strategies-architecture-of-identity",
      title: "The Architecture of Identity: A Comprehensive Onomastic Analysis of Sibling Naming Strategies",
      description: "An in-depth exploration of how modern families curate harmonious sibling name sets—balancing phonology, psychology, and cultural identity.",
      date: "January 6, 2026",
      readTime: "18 min read",
      category: "Onomastics",
    },
    {
      slug: "pop-culture-baby-names-2025",
      title: "From Feed to First Breath: Why Pop Culture is Dominating the 2025 Nursery",
      description: "Discover how Wicked, Taylor Swift, and viral moments are shaping 2025 baby names. From Galinda to Lavender, explore the Screen-to-Crib Pipeline and learn the pros and cons of pop culture naming.",
      date: "January 5, 2026",
      readTime: "7 min read",
      category: "Naming Trends",
    },
    {
      slug: "state-of-baby-names-2025",
      title: "The State of Baby Names in 2025: Where Style, Meaning, and Culture Collide",
      description: "From Zohran to Amy, 2025 baby names reveal two powerful trends: parents chasing bold mythic energy and others seeking calm, grounded comfort. Explore the top names and cultural forces shaping this unforgettable naming year.",
      date: "January 2, 2026",
      readTime: "8 min read",
      category: "Naming Trends",
    },
    {
      slug: "names-meaning-strength-hope-resilience",
      title: "20 Baby Names That Mean 'Warrior,' 'Hope,' and 'Unbreakable'",
      description: "From Hebrew Ethan (strong) to Swahili Imara (firm)—discover 20 powerful names from around the world that will give your child a name with real meaning.",
      date: "December 29, 2025",
      readTime: "6 min read",
      category: "Naming Guides",
    },
    {
      slug: "algorithmic-self-west-african-naming",
      title: "Born on a Wednesday? Your Akan Name Is Already Decided",
      description: "In Ghana, your day of birth determines your soul name. Discover the Akan 'Day Name' system—where Kofi means Friday-born and twins follow strict naming rules.",
      date: "December 20, 2025",
      readTime: "8 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "trendy-baby-names-2025",
      title: "The Baby Names Everyone Will Be Using in 2025 (And Why)",
      description: "Cottage-core, grandpa chic, celestial dreamers—discover which naming trends are taking over 2025 nurseries and the cultural forces behind them.",
      date: "November 28, 2025",
      readTime: "12 min read",
      category: "Naming Trends",
    },
    {
      slug: "sacred-echoes-biblical-names",
      title: "Sacred Echoes: The Stories and Meanings Behind Biblical Names",
      description: "Discover the profound stories behind biblical baby names. From Abraham to Mary, explore how names mark transformation, embed God's presence, and carry timeless meanings of faith, courage, and hope.",
      date: "October 30, 2025",
      readTime: "20 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "whispers-emerald-isle-irish-names",
      title: "Whispers of the Emerald Isle: The Magic Behind Irish Baby Names",
      description: "Discover the enchanting stories behind Irish baby names from ancient myths, saintly devotion, and nature's poetry. Explore how names like Aoife, Fionn, Saoirse, and Fiadh carry Ireland's cultural magic.",
      date: "October 29, 2025",
      readTime: "18 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "arabic-baby-names-tradition-modernity",
      title: "Beyond Muhammad: 50 Arabic Baby Names with Powerful Meanings",
      description: "From Abdullah to Zahra—discover 50 Arabic names with deep meanings, pronunciation guides, and the cultural traditions behind them. Plus: naming customs every parent should know.",
      date: "October 28, 2025",
      readTime: "22 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "irish-baby-names-guide",
      title: "How to Pronounce Saoirse, Aoife, and 40 Other Irish Names",
      description: "Struggling with Irish spelling? This guide breaks down pronunciation for Gaelic names—from Cillian (KILL-ee-an) to Niamh (NEEV)—plus their mythological meanings.",
      date: "October 27, 2025",
      readTime: "20 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "african-baby-naming-traditions",
      title: "African Baby Naming Traditions by Region",
      description: "Explore African baby naming traditions across West, East, North, Central, and Southern Africa. Learn about day names, Aqiqah ceremonies, symbolic meanings, and cultural customs from Yoruba, Akan, Somali, Zulu traditions and more.",
      date: "October 26, 2025",
      readTime: "25 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "west-india-baby-names",
      title: "West India: Heritage and Trendiness in Harmony",
      description: "Explore West Indian baby naming traditions from Maharashtra, Gujarat, Goa, and Rajasthan. Learn about Barsa ceremonies, Parsi names, Catholic traditions, and modern cosmopolitan trends.",
      date: "October 25, 2025",
      readTime: "20 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "east-india-baby-names",
      title: "East India: Tradition, Literature, and the 'Good Name' Culture",
      description: "Discover East Indian baby naming traditions from Bengali, Odia, and Assamese cultures. Learn about the unique bhalo naam and daak naam system, literary influences, and Naamkaran ceremonies.",
      date: "October 24, 2025",
      readTime: "18 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "south-india-baby-names",
      title: "South India: Cherishing Tradition and Embracing Modernity in Baby Names",
      description: "Discover South Indian baby naming traditions from Tamil, Telugu, Kannada, and Malayalam cultures. Learn about Nāmakaranam ceremonies, astrology, and modern naming trends.",
      date: "October 24, 2025",
      readTime: "15 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "north-india-baby-names",
      title: "North India: A Blend of Tradition and Trend in Baby Names",
      description: "Explore North Indian baby naming traditions from Naamkaran ceremonies to modern trends. Learn about Hindu, Sikh, and Muslim naming customs across Punjab, UP, and beyond.",
      date: "October 24, 2025",
      readTime: "13 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "digital-age-baby-naming",
      title: "Hello, World: Baby Naming in the Digital Age",
      description: "Discover how modern parents are balancing tradition with technology when choosing baby names. Learn about domain availability, Google searches, and digital identity considerations.",
      date: "October 23, 2025",
      readTime: "12 min read",
      category: "Naming Guides",
    },
    {
      slug: "naming-diwali-baby",
      title: "Naming Your Diwali Baby: How the Festival of Lights Inspires Meaningful Names",
      description: "Discover meaningful Diwali-inspired baby names rooted in Hindu tradition. Learn about the Naamkaran ceremony and light-themed names like Diya, Deepak, and Kiran.",
      date: "October 21, 2025",
      readTime: "11 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "chinese-baby-names-tradition-trends",
      title: "Chinese Baby Names: Tradition, Trends and Tips for Parents",
      description: "Explore Chinese baby naming traditions, from structure and meaning to modern trends. Learn about generation names, naming etiquette, and the top Chinese names for 2021.",
      date: "October 21, 2025",
      readTime: "13 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "names-that-age-well",
      title: "Names That Age Well vs. Names That Don't",
      description: "Discover which baby names stand the test of time and which feel dated. Expert insights on choosing names that grow gracefully from childhood to adulthood.",
      date: "October 20, 2025",
      readTime: "12 min read",
      category: "Naming Guides",
    },
    {
      slug: "baby-name-battles-family-debates",
      title: "Baby Name Battles: Surviving the Family Debates and Finding 'The One'",
      description: "Navigate partner disagreements and family pressure when choosing your baby's name. Expert strategies for resolving naming conflicts and finding the perfect name together.",
      date: "December 16, 2024",
      readTime: "10 min read",
      category: "Naming Guides",
    },
    {
      slug: "naming-children-science",
      title: "Naming Children: What Science Reveals About How We Choose and Why It Matters",
      description: "Discover what research reveals about baby naming. Explore the science behind naming trends, unconscious bias, life outcomes, and how names shape identity.",
      date: "October 11, 2025",
      readTime: "7 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "modern-naming-trends-america",
      title: "Modern Naming Trends in America: Why Today's Parents Are Rethinking What a 'Normal' Name Sounds Like",
      description: "Discover why American parents are rethinking traditional names. Explore gender-neutral trends, vintage revivals, pop culture influences, and what modern baby names reveal.",
      date: "October 11, 2025",
      readTime: "6 min read",
      category: "Naming Guides",
    },
    {
      slug: "navigating-family-pressure-naming-baby",
      title: "Navigating Family Pressure When Naming Your Baby",
      description: "Handle family pressure with confidence when choosing your baby's name. Learn communication strategies to balance tradition with personal choice.",
      date: "October 5, 2025",
      readTime: "8 min read",
      category: "Naming Guides",
    },
    {
      slug: "naming-ceremonies-across-cultures",
      title: "Naming Ceremonies Across Cultures: Sacred Traditions and Celebrations",
      description: "Discover how cultures worldwide celebrate baby naming ceremonies, from Hindu Namakarana to Islamic Aqiqah and beyond.",
      date: "October 4, 2025",
      readTime: "12 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "choosing-culturally-significant-baby-name",
      title: "How to Choose a Culturally Significant Baby Name",
      description: "A comprehensive guide to selecting a name that honors your heritage while resonating with modern sensibilities.",
      date: "October 3, 2025",
      readTime: "8 min read",
      category: "Naming Guides",
    },
    {
      slug: "indian-baby-names-spiritual-significance",
      title: "Indian Baby Names: Understanding Spiritual Significance",
      description: "Explore the deep spiritual roots of Indian names, from Sanskrit origins to regional variations across the subcontinent.",
      date: "October 3, 2025",
      readTime: "10 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "japanese-kanji-baby-names-guide",
      title: "Japanese Baby Names: A Guide to Kanji Characters",
      description: "Understanding the beautiful art of Japanese naming traditions and the significance of Kanji character combinations.",
      date: "October 3, 2025",
      readTime: "9 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "arabic-naming-traditions-customs",
      title: "Arabic Naming Traditions and Customs Explained",
      description: "Discover the rich history behind Arabic names, from classical traditions to modern naming practices.",
      date: "October 3, 2025",
      readTime: "7 min read",
      category: "Cultural Deep Dive",
    },
    {
      slug: "multicultural-baby-naming-blended-families",
      title: "Multicultural Baby Naming for Blended Families",
      description: "Practical strategies for choosing names that honor multiple cultural backgrounds and family traditions.",
      date: "October 3, 2025",
      readTime: "6 min read",
      category: "Naming Guides",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO {...blogSeoProps} />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <div className="mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Naming Legacy Blog</h1>
          <p className="text-xl text-muted-foreground max-w-3xl">
            Expert guides, cultural insights, and naming tips to help you find the perfect name for your baby
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <Card key={article.slug} className="hover:shadow-lg transition-shadow" data-testid={`article-card-${article.slug}`}>
              <CardContent className="p-6">
                <div className="mb-3">
                  <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
                    {article.category}
                  </span>
                </div>
                <h2 className="text-xl font-bold mb-3 line-clamp-2">
                  {article.title}
                </h2>
                <p className="text-muted-foreground mb-4 line-clamp-3 text-sm">
                  {article.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {article.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {article.readTime}
                  </div>
                </div>
                <Button variant="outline" size="sm" asChild data-testid={`button-read-${article.slug}`}>
                  <Link href={`/blog/${article.slug}`}>
                    Read Article
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
