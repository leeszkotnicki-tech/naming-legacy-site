import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ArrowLeft, ArrowRight, Sparkles, RefreshCw } from "lucide-react";
import { SEO } from "@/components/seo";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  id: number;
  question: string;
  options: {
    text: string;
    scores: Record<string, number>;
    culture?: string | null;
  }[];
}

interface NameStyle {
  id: string;
  title: string;
  emoji: string;
  description: string;
  traits: string[];
  recommendedCategories: string[];
  sampleNames: { name: string; meaning: string; origin: string }[];
  color: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "When you imagine introducing your child, what feeling do you want to evoke?",
    options: [
      { text: "A sense of timeless elegance and tradition", scores: { classic: 2, heritage: 1 } },
      { text: "Curiosity and intrigue—something memorable", scores: { unique: 2, creative: 1 } },
      { text: "Warmth and approachability", scores: { modern: 2, nature: 1 } },
      { text: "Strength and confidence", scores: { bold: 2, heritage: 1 } },
    ],
  },
  {
    id: 2,
    question: "Which setting resonates most with you?",
    options: [
      { text: "A cozy library filled with antique books", scores: { classic: 2, heritage: 1 } },
      { text: "A vibrant art gallery with modern installations", scores: { creative: 2, unique: 1 } },
      { text: "A peaceful garden at sunrise", scores: { nature: 2, spiritual: 1 } },
      { text: "A mountaintop with sweeping views", scores: { bold: 2, nature: 1 } },
    ],
  },
  {
    id: 3,
    question: "Which cultural tradition do you want your baby's name to come from?",
    options: [
      { text: "Indian", scores: { heritage: 2 }, culture: "Indian" },
      { text: "Chinese", scores: { heritage: 2 }, culture: "Chinese" },
      { text: "Japanese", scores: { heritage: 2, nature: 1 }, culture: "Japanese" },
      { text: "Arabic", scores: { heritage: 2, spiritual: 1 }, culture: "Arabic" },
      { text: "African", scores: { heritage: 2, bold: 1 }, culture: "African" },
      { text: "Irish", scores: { heritage: 2, nature: 1 }, culture: "Irish" },
      { text: "Biblical", scores: { heritage: 2, spiritual: 2 }, culture: "Biblical" },
      { text: "English/American", scores: { classic: 2, modern: 1 }, culture: "English/American" },
      { text: "I'm open to names from any culture", scores: { unique: 1, modern: 1 }, culture: null },
    ],
  },
  {
    id: 4,
    question: "What's most important when choosing a name?",
    options: [
      { text: "It honors family history or cultural roots", scores: { heritage: 2, classic: 1 } },
      { text: "It's unique—unlikely to have classmates with the same name", scores: { unique: 2, creative: 1 } },
      { text: "It has a beautiful, deep meaning", scores: { spiritual: 2, heritage: 1 } },
      { text: "It sounds strong and commands respect", scores: { bold: 2, modern: 1 } },
    ],
  },
  {
    id: 5,
    question: "How do you feel about names with religious or spiritual significance?",
    options: [
      { text: "Love them—faith and meaning are central to our family", scores: { spiritual: 2, heritage: 1 } },
      { text: "Open to them if the name sounds beautiful", scores: { classic: 1, spiritual: 1 } },
      { text: "Prefer names with secular or nature-based meanings", scores: { nature: 2, modern: 1 } },
      { text: "Not a priority, but wouldn't rule them out", scores: { modern: 1, unique: 1 } },
    ],
  },
  {
    id: 6,
    question: "Which name length do you prefer?",
    options: [
      { text: "Short and punchy (1-2 syllables)", scores: { bold: 2, modern: 1 } },
      { text: "Medium and balanced (2-3 syllables)", scores: { classic: 2, nature: 1 } },
      { text: "Long and melodic (3+ syllables)", scores: { heritage: 2, creative: 1 } },
      { text: "Doesn't matter—the meaning is what counts", scores: { spiritual: 2, unique: 1 } },
    ],
  },
  {
    id: 7,
    question: "Your child's name should be...",
    options: [
      { text: "Easy to spell and pronounce anywhere in the world", scores: { modern: 2, classic: 1 } },
      { text: "Authentic to our culture, even if others need to learn it", scores: { heritage: 2, bold: 1 } },
      { text: "Artistic and evocative—pronunciation can be taught", scores: { creative: 2, unique: 1 } },
      { text: "Connected to nature or the natural world", scores: { nature: 2, spiritual: 1 } },
    ],
  },
  {
    id: 8,
    question: "Pick a word that resonates with you:",
    options: [
      { text: "Legacy", scores: { heritage: 2, classic: 1 } },
      { text: "Adventure", scores: { bold: 2, unique: 1 } },
      { text: "Harmony", scores: { nature: 2, spiritual: 1 } },
      { text: "Innovation", scores: { creative: 2, modern: 1 } },
    ],
  },
  {
    id: 9,
    question: "How do you feel about names that are currently trending?",
    options: [
      { text: "Love them—popular for a reason!", scores: { modern: 2, classic: 1 } },
      { text: "Actively avoid them—want something distinctive", scores: { unique: 2, creative: 1 } },
      { text: "Don't mind if the name has deep roots or meaning", scores: { heritage: 1, spiritual: 1 } },
      { text: "Prefer timeless names that won't feel dated", scores: { classic: 2, bold: 1 } },
    ],
  },
];

const nameStyles: NameStyle[] = [
  {
    id: "heritage",
    title: "The Heritage Keeper",
    emoji: "🏛️",
    description: "You value tradition, ancestry, and names that connect your child to their cultural roots. For you, a name is a bridge between generations—a way to honor the past while blessing the future.",
    traits: ["Culturally connected", "Family-oriented", "Respectful of tradition", "Meaningful"],
    recommendedCategories: ["Indian", "Arabic", "Biblical", "Irish"],
    sampleNames: [
      { name: "Arjun", meaning: "Bright, shining warrior", origin: "Indian (Sanskrit)" },
      { name: "Fatima", meaning: "Captivating, one who abstains", origin: "Arabic" },
      { name: "Saoirse", meaning: "Freedom, liberty", origin: "Irish Gaelic" },
      { name: "Elijah", meaning: "My God is Yahweh", origin: "Biblical Hebrew" },
    ],
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "classic",
    title: "The Timeless Traditionalist",
    emoji: "📜",
    description: "You're drawn to names that have stood the test of time. Elegant, refined, and universally respected—these names never go out of style. You believe in the power of simplicity and grace.",
    traits: ["Elegant", "Timeless", "Sophisticated", "Universally appealing"],
    recommendedCategories: ["English/American", "Biblical", "Irish"],
    sampleNames: [
      { name: "Charlotte", meaning: "Free woman", origin: "French/English" },
      { name: "William", meaning: "Resolute protector", origin: "Germanic/English" },
      { name: "Elizabeth", meaning: "Pledged to God", origin: "Hebrew/English" },
      { name: "James", meaning: "Supplanter", origin: "Hebrew/English" },
    ],
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    id: "unique",
    title: "The Trailblazer",
    emoji: "✨",
    description: "You want your child to stand out from day one. Rare, distinctive, and unforgettable—you seek names that are as unique as the individual who will carry them. You're not afraid to be different.",
    traits: ["Distinctive", "Memorable", "Independent-minded", "Adventurous"],
    recommendedCategories: ["African", "Japanese", "Chinese"],
    sampleNames: [
      { name: "Zephyrine", meaning: "West wind", origin: "Greek" },
      { name: "Amara", meaning: "Grace, eternal", origin: "African (Igbo)" },
      { name: "Kaito", meaning: "Ocean, sea + soar, fly", origin: "Japanese" },
      { name: "Xiulan", meaning: "Elegant orchid", origin: "Chinese" },
    ],
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "nature",
    title: "The Nature Poet",
    emoji: "🌿",
    description: "You find beauty in the natural world and want your child's name to reflect that connection. From flowers to seasons, rivers to stars—nature's poetry inspires your naming journey.",
    traits: ["Earth-connected", "Peaceful", "Organic", "Poetic"],
    recommendedCategories: ["Japanese", "Irish", "English/American"],
    sampleNames: [
      { name: "Sakura", meaning: "Cherry blossom", origin: "Japanese" },
      { name: "River", meaning: "Flowing body of water", origin: "English" },
      { name: "Rowan", meaning: "Little red one (rowan tree)", origin: "Irish/Scottish" },
      { name: "Aurora", meaning: "Dawn", origin: "Latin" },
    ],
    color: "from-green-500/20 to-emerald-500/20",
  },
  {
    id: "bold",
    title: "The Strength Seeker",
    emoji: "⚔️",
    description: "You want a name that projects power, confidence, and resilience. Names with strong sounds and meanings of courage, protection, or leadership speak to your vision for your child's future.",
    traits: ["Powerful", "Confident", "Leadership-oriented", "Resilient"],
    recommendedCategories: ["Arabic", "African", "Biblical", "Indian"],
    sampleNames: [
      { name: "Khalid", meaning: "Eternal, immortal", origin: "Arabic" },
      { name: "Imara", meaning: "Strong, firm", origin: "African (Swahili)" },
      { name: "Gabriel", meaning: "God is my strength", origin: "Biblical Hebrew" },
      { name: "Veer", meaning: "Brave, warrior", origin: "Indian (Sanskrit)" },
    ],
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    id: "spiritual",
    title: "The Soul Seeker",
    emoji: "🕊️",
    description: "For you, a name is more than sound—it's a prayer, a blessing, a spiritual anchor. You seek names with profound meanings that connect your child to something greater than themselves.",
    traits: ["Spiritually minded", "Deeply meaningful", "Faith-connected", "Contemplative"],
    recommendedCategories: ["Biblical", "Indian", "Arabic"],
    sampleNames: [
      { name: "Aadhya", meaning: "First power, beginning", origin: "Indian (Sanskrit)" },
      { name: "Noor", meaning: "Light, divine light", origin: "Arabic" },
      { name: "Seraphina", meaning: "Fiery, burning ones (angels)", origin: "Hebrew/Latin" },
      { name: "Emmanuel", meaning: "God is with us", origin: "Biblical Hebrew" },
    ],
    color: "from-sky-500/20 to-cyan-500/20",
  },
  {
    id: "creative",
    title: "The Creative Visionary",
    emoji: "🎨",
    description: "You see naming as an art form. Whether it's unusual spellings, invented names, or rare finds from distant cultures—you want a name that's as creative and expressive as your child will be.",
    traits: ["Artistic", "Expressive", "Unconventional", "Imaginative"],
    recommendedCategories: ["Japanese", "Chinese", "African"],
    sampleNames: [
      { name: "Hikari", meaning: "Light, radiance", origin: "Japanese" },
      { name: "Zuri", meaning: "Beautiful", origin: "African (Swahili)" },
      { name: "Liora", meaning: "My light", origin: "Hebrew" },
      { name: "Mingyu", meaning: "Bright jade", origin: "Chinese" },
    ],
    color: "from-fuchsia-500/20 to-violet-500/20",
  },
  {
    id: "modern",
    title: "The Modern Minimalist",
    emoji: "💫",
    description: "You appreciate clean, contemporary names that work seamlessly in today's global world. Accessible, fresh, and effortlessly cool—you want a name that feels current without being trendy.",
    traits: ["Contemporary", "Global-friendly", "Accessible", "Fresh"],
    recommendedCategories: ["English/American", "Japanese", "Indian"],
    sampleNames: [
      { name: "Mila", meaning: "Gracious, dear", origin: "Slavic" },
      { name: "Leo", meaning: "Lion", origin: "Latin" },
      { name: "Aria", meaning: "Air, song", origin: "Italian/Hebrew" },
      { name: "Kai", meaning: "Sea", origin: "Hawaiian/Japanese" },
    ],
    color: "from-slate-500/20 to-gray-500/20",
  },
];

export default function NameStyleQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [showResults, setShowResults] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [selectedCulture, setSelectedCulture] = useState<string | null>(null);

  const handleAnswer = (optionIndex: number) => {
    setSelectedOption(optionIndex);
    const option = questions[currentQuestion].options[optionIndex];
    
    // Check if this question has culture options (question 3)
    if ('culture' in option) {
      setSelectedCulture(option.culture || null);
    }
    
    setTimeout(() => {
      const newScores = { ...scores };
      Object.entries(option.scores).forEach(([style, score]) => {
        newScores[style] = (newScores[style] || 0) + score;
      });
      setScores(newScores);

      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedOption(null);
      } else {
        setShowResults(true);
      }
    }, 300);
  };

  const getTopStyle = (): NameStyle => {
    const sortedStyles = Object.entries(scores).sort(([, a], [, b]) => b - a);
    const topStyleId = sortedStyles[0]?.[0] || "classic";
    return nameStyles.find((s) => s.id === topStyleId) || nameStyles[1];
  };

  const getSecondaryStyle = (): NameStyle | null => {
    const sortedStyles = Object.entries(scores).sort(([, a], [, b]) => b - a);
    if (sortedStyles.length > 1 && sortedStyles[1][1] > 2) {
      const secondStyleId = sortedStyles[1][0];
      return nameStyles.find((s) => s.id === secondStyleId) || null;
    }
    return null;
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScores({});
    setShowResults(false);
    setSelectedOption(null);
    setSelectedCulture(null);
  };

  // Get recommended categories based on user's culture selection
  const getRecommendedCategories = (): string[] => {
    if (selectedCulture) {
      // User selected a specific culture - prioritize that culture
      return [selectedCulture];
    }
    // User is open to any culture - use the style's default recommendations
    return getTopStyle().recommendedCategories;
  };

  // Culture-specific sample names
  const cultureSampleNames: Record<string, { name: string; meaning: string; origin: string }[]> = {
    "Indian": [
      { name: "Arjun", meaning: "Bright, shining warrior", origin: "Sanskrit" },
      { name: "Priya", meaning: "Beloved, dear one", origin: "Sanskrit" },
      { name: "Aarav", meaning: "Peaceful, calm", origin: "Sanskrit" },
      { name: "Ananya", meaning: "Unique, matchless", origin: "Sanskrit" },
    ],
    "Chinese": [
      { name: "Wei", meaning: "Greatness, power", origin: "Chinese" },
      { name: "Mei", meaning: "Beautiful, plum blossom", origin: "Chinese" },
      { name: "Chen", meaning: "Dawn, morning", origin: "Chinese" },
      { name: "Ling", meaning: "Spirit, soul", origin: "Chinese" },
    ],
    "Japanese": [
      { name: "Haruki", meaning: "Shining sun", origin: "Japanese" },
      { name: "Sakura", meaning: "Cherry blossom", origin: "Japanese" },
      { name: "Yuki", meaning: "Snow, happiness", origin: "Japanese" },
      { name: "Kenji", meaning: "Wise second son", origin: "Japanese" },
    ],
    "Arabic": [
      { name: "Omar", meaning: "Flourishing, long-lived", origin: "Arabic" },
      { name: "Fatima", meaning: "Captivating, one who abstains", origin: "Arabic" },
      { name: "Zayn", meaning: "Beauty, grace", origin: "Arabic" },
      { name: "Layla", meaning: "Night, dark beauty", origin: "Arabic" },
    ],
    "African": [
      { name: "Kwame", meaning: "Born on Saturday", origin: "Akan (Ghana)" },
      { name: "Amara", meaning: "Grace, eternal", origin: "Igbo (Nigeria)" },
      { name: "Zuri", meaning: "Beautiful", origin: "Swahili" },
      { name: "Jabari", meaning: "Brave one", origin: "Swahili" },
    ],
    "Irish": [
      { name: "Liam", meaning: "Strong-willed warrior", origin: "Irish Gaelic" },
      { name: "Saoirse", meaning: "Freedom, liberty", origin: "Irish Gaelic" },
      { name: "Declan", meaning: "Full of goodness", origin: "Irish Gaelic" },
      { name: "Niamh", meaning: "Bright, radiant", origin: "Irish Gaelic" },
    ],
    "Biblical": [
      { name: "Elijah", meaning: "My God is Yahweh", origin: "Hebrew" },
      { name: "Naomi", meaning: "Pleasantness", origin: "Hebrew" },
      { name: "Gabriel", meaning: "God is my strength", origin: "Hebrew" },
      { name: "Ruth", meaning: "Compassionate friend", origin: "Hebrew" },
    ],
    "English/American": [
      { name: "Charlotte", meaning: "Free woman", origin: "French/English" },
      { name: "William", meaning: "Resolute protector", origin: "Germanic/English" },
      { name: "Emma", meaning: "Whole, universal", origin: "Germanic/English" },
      { name: "James", meaning: "Supplanter", origin: "Hebrew/English" },
    ],
  };

  // Get sample names based on selected culture or style
  const getSampleNames = () => {
    if (selectedCulture && cultureSampleNames[selectedCulture]) {
      return cultureSampleNames[selectedCulture];
    }
    return getTopStyle().sampleNames;
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Find Your Baby Name Style - Free Personality Quiz | Naming Legacy"
        description="Take our free quiz to discover your unique baby naming style. Get personalized name recommendations based on your personality, values, and preferences."
        canonical="https://naminglegacy.com/name-style-quiz"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/">
          <Button variant="ghost" className="mb-6" data-testid="button-back-home">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>

        {!showResults ? (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold mb-3">Find Your Name Style</h1>
              <p className="text-muted-foreground">
                Answer {questions.length} quick questions to discover your unique naming personality
              </p>
            </div>

            <div className="mb-8">
              <div className="flex justify-between text-sm text-muted-foreground mb-2">
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(progress)}% complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="mb-6">
                  <CardContent className="p-6 sm:p-8">
                    <h2 className="text-xl sm:text-2xl font-semibold mb-6" data-testid="text-question">
                      {questions[currentQuestion].question}
                    </h2>
                    <div className="space-y-3">
                      {questions[currentQuestion].options.map((option, index) => (
                        <button
                          key={index}
                          onClick={() => handleAnswer(index)}
                          disabled={selectedOption !== null}
                          className={`w-full text-left p-4 rounded-lg border transition-all duration-200 ${
                            selectedOption === index
                              ? "border-primary bg-primary/10"
                              : "border-border hover:border-primary/50 hover:bg-muted/50"
                          } ${selectedOption !== null && selectedOption !== index ? "opacity-50" : ""}`}
                          data-testid={`button-option-${index}`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-medium shrink-0">
                              {String.fromCharCode(65 + index)}
                            </span>
                            <span>{option.text}</span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">{getTopStyle().emoji}</div>
              <h1 className="text-3xl sm:text-4xl font-bold mb-2" data-testid="text-result-title">
                You are: {getTopStyle().title}
              </h1>
              {getSecondaryStyle() && (
                <p className="text-muted-foreground">
                  With hints of {getSecondaryStyle()?.title} {getSecondaryStyle()?.emoji}
                </p>
              )}
            </div>

            <Card className={`mb-8 bg-gradient-to-br ${getTopStyle().color} border-0`}>
              <CardContent className="p-6 sm:p-8">
                <p className="text-lg mb-6" data-testid="text-result-description">{getTopStyle().description}</p>
                
                <div className="mb-6">
                  <h3 className="font-semibold mb-3">Your Naming Traits:</h3>
                  <div className="flex flex-wrap gap-2">
                    {getTopStyle().traits.map((trait, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-background/80 rounded-full text-sm"
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">
                    {selectedCulture ? "Your Chosen Cultural Tradition:" : "Recommended Categories for You:"}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {getRecommendedCategories().map((category, index) => {
                      const categorySlug = category.toLowerCase().replace(/[\/\s]+/g, "-").replace("american", "english-american");
                      return (
                        <Link
                          key={index}
                          href={`/cultures/${categorySlug}`}
                          className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium hover:bg-primary/30 transition-colors"
                          data-testid={`link-category-${index}`}
                        >
                          {category}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="mb-8">
              <CardContent className="p-6 sm:p-8">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  {selectedCulture ? `${selectedCulture} Names You'll Love` : "Names You'll Love"}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {getSampleNames().map((name, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-lg bg-muted/30 border border-border"
                      data-testid={`card-name-${index}`}
                    >
                      <div className="font-bold text-lg">{name.name}</div>
                      <div className="text-sm text-muted-foreground mb-1">{name.meaning}</div>
                      <div className="text-xs text-primary">{name.origin}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={resetQuiz} variant="outline" size="lg" data-testid="button-retake">
                <RefreshCw className="mr-2 h-4 w-4" />
                Take Quiz Again
              </Button>
              <Button asChild size="lg" data-testid="button-explore-names">
                <Link href="/">
                  Explore All Names
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>

            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Share your result with friends and family!
              </p>
              <div className="bg-muted/30 rounded-lg p-6 inline-block">
                <p className="font-medium">
                  I'm a <span className="text-primary">{getTopStyle().title}</span> {getTopStyle().emoji}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  Discover your baby naming style at naminglegacy.com
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
