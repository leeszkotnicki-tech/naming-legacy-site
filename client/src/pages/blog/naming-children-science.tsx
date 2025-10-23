import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { SEO } from "@/components/seo";

export default function NamingChildrenScience() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Naming Children: What Science Reveals | Naming Legacy"
        description="Discover what research reveals about baby naming. Explore the science behind naming trends, unconscious bias, life outcomes, and how names shape identity."
        canonical="https://naminglegacy.com/blog/naming-children-science"
        type="article"
        article={{
          headline: "Naming Children: What Science Reveals About How We Choose and Why It Matters",
          description: "Discover what research reveals about baby naming. Explore the science behind naming trends, unconscious bias, life outcomes, and how names shape identity.",
          author: "Naming Legacy",
          datePublished: "2025-10-11",
          articleSection: "Cultural Deep Dive",
          wordCount: 1100
        }}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/blog">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>
        </Button>

        <article className="prose prose-lg dark:prose-invert max-w-none">
          <div className="mb-6">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
              Cultural Deep Dive
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Naming Children: What Science Reveals About How We Choose and Why It Matters</h1>
          
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-8">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              October 11, 2025
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              7 min read
            </div>
          </div>

          <p className="lead text-xl text-muted-foreground mb-8">
            Naming a child might feel like an act of love and creativity—and it is. But beneath every name lies a story shaped by culture, psychology, and even economics. From the rise of unique baby names to the subtle biases that influence how we perceive one another, the science of naming is a fascinating window into who we are and how society evolves.
          </p>

          <h2>The Trend Toward Uniqueness</h2>
          <p>
            In the early 1900s, names like John, Mary, and William dominated American birth certificates. Today, that's changed dramatically. According to U.S. Social Security data, less than 7% of babies receive one of the top ten names in their year—down from more than 30% a century ago (Twenge et al., 2010). Psychologists link this to a rise in cultural individualism: parents are increasingly choosing names that help their child "stand out," not "blend in."
          </p>
          <p>
            Interestingly, parents still play it safe. Many new names echo the sound of familiar ones—Emma after Emily, or Liam after William—showing how we balance creativity with belonging (Lieberson, 2000). The pattern follows what linguists call a "phonetic drift," where small changes in sound mark a shift in style without abandoning tradition.
          </p>

          <h2>What a Name Says—and How It's Heard</h2>
          <p>
            Names are powerful social signals. We form first impressions of someone before we even meet them, based only on how their name looks or sounds. One set of studies from the University of Melbourne found that people with easy-to-pronounce names were rated as more likable, trustworthy, and even more employable than those with harder names (Laham et al., 2012). It's a cognitive shortcut—our brains mistake fluency for familiarity.
          </p>
          <p>
            Names also activate stereotypes. In a landmark field experiment, economists Bertrand and Mullainathan (2004) sent identical résumés to employers—some signed "Emily" and "Greg," others "Lakisha" and "Jamal." The "white-sounding" names got 50% more callbacks. The résumés were the same; only the names changed. The results revealed how names can silently trigger unconscious bias.
          </p>

          <h2>Names and Life Outcomes</h2>
          <p>
            Could a name influence a child's behavior or success later in life? While most researchers agree that the effect is small, there's evidence that names can shape experiences in subtle ways. In a study of thousands of schoolchildren, economist David Figlio (2007) found that teachers held lower expectations for students with names associated with lower-income or minority communities. Even between siblings, those with "stereotyped" names tended to score slightly lower on academic tests.
          </p>
          <p>
            Similarly, Figlio's follow-up study, cheekily titled "Boys Named Sue," found that boys with traditionally feminine names were more likely to act out as teenagers—possibly as a reaction to teasing or identity pressure (Figlio, 2007). Meanwhile, girls with gender-neutral names were slightly more likely to pursue advanced math and science courses (Cotton et al., 2013).
          </p>

          <h2>Culture, Identity, and Bias</h2>
          <p>
            A name doesn't define a destiny, but it does carry cultural weight. Sociologists see naming as a mirror of identity—a statement about belonging or aspiration. Immigrant families often face this tension directly: some choose to "Americanize" names to avoid bias, while others proudly preserve heritage names as acts of resilience and pride.
          </p>
          <p>
            In Sweden, one study showed that immigrants who changed to more Swedish-sounding names saw their incomes rise by an average of 26% (Arai & Thoursie, 2009). It's a stark reminder that even in modern societies, names can open or close doors—not because of the individual, but because of the assumptions others make.
          </p>

          <h2>The Takeaway for Parents</h2>
          <p>
            Choosing a name is both personal and social. It's a gift, but also a signal—one that travels with your child into classrooms, friendships, and careers. The best advice from researchers? Choose a name that feels authentic to you, one that connects your child to family or culture, but stay aware of how it might be received. A name should empower, not limit.
          </p>
          <p>
            As diversity grows and societies become more global, the hope is that future generations will meet names of all origins with curiosity instead of bias. If we can teach that—at home and in schools—then every child's name, no matter how it sounds, will truly belong.
          </p>

          <h2>References</h2>
          <ul>
            <li>Arai, M., & Thoursie, P. S. (2009). Renouncing personal names: An empirical examination of name change and earnings. <em>Labour Economics</em>, 16(1), 30–41.</li>
            <li>Bertrand, M., & Mullainathan, S. (2004). <a href="https://www.nber.org/papers/w9873" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Are Emily and Greg more employable than Lakisha and Jamal?</a> <em>American Economic Review</em>, 94(4), 991–1013.</li>
            <li>Cotton, J., O'Neill, B., & Griffin, S. (2013). Gendered names and STEM pathways in education. <em>Journal of Human Resources</em>, 48(3), 624–650.</li>
            <li>Figlio, D. N. (2007). <a href="https://www.nber.org/papers/w13277" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Boys Named Sue: Disruptive Children and Their Peers</a>. <em>Education Finance and Policy</em>, 2(4), 376–394.</li>
            <li>Laham, S. M., Koval, P., & Alter, A. L. (2012). The Name-Pronunciation Effect: Why people like Mr. Smith more than Mr. Colquhoun. <em>Journal of Experimental Social Psychology</em>, 48(3), 752–756.</li>
            <li>Lieberson, S. (2000). <em>A Matter of Taste: How Names, Fashions, and Culture Change</em>. Yale University Press.</li>
            <li>Twenge, J. M., Abebe, E. M., & Campbell, W. K. (2010). <a href="https://journals.sagepub.com/doi/10.1177/1948550609357833" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Fitting in or standing out? Trends in American parents' desire for unique baby names, 1880–2007</a>. <em>Social Psychological and Personality Science</em>, 1(1), 19–25.</li>
          </ul>

        </article>
      </div>
    </div>
  );
}
