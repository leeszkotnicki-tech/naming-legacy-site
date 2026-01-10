import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, BookOpen, CheckCircle, Users, Shield } from "lucide-react";
import { SEO } from "@/components/seo";

export default function EditorialGuidelines() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Editorial Guidelines | Naming Legacy"
        description="Learn about our content standards, fact-checking process, and commitment to accurate, respectful cultural information at Naming Legacy."
        canonical="https://naminglegacy.com/editorial-guidelines"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <article className="prose prose-lg dark:prose-invert max-w-none">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Editorial Guidelines</h1>
          
          <p className="text-sm text-muted-foreground mb-8">
            Last Updated: January 10, 2026
          </p>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <BookOpen className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-semibold mb-2 mt-0">Our Commitment to Quality</h2>
                <p className="mb-0">
                  At Naming Legacy, we believe every family deserves access to accurate, respectful, and meaningful information about baby names from cultures around the world. These editorial guidelines govern how we create, review, and maintain our content.
                </p>
              </div>
            </div>
          </div>

          <h2>Content Authorship</h2>
          <p>
            All content on Naming Legacy is written and reviewed by <strong>Lee Szkotnicki, PhD</strong>, who holds a doctorate in Genetics from Duke University. Lee's academic background provides a foundation for rigorous research methodology, attention to detail, and commitment to accuracy.
          </p>
          <p>
            As the sole author and editor, Lee takes personal responsibility for the quality and accuracy of all published content.
          </p>

          <h2>Content Standards</h2>
          <p>
            Every piece of content published on Naming Legacy must meet the following standards:
          </p>

          <div className="grid gap-4 my-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Accuracy:</strong> All name meanings, origins, and cultural information are verified through multiple reliable sources before publication.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Cultural Respect:</strong> We present naming traditions with genuine respect for their cultural origins. We do not appropriate, mock, or misrepresent any cultural practice.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Originality:</strong> All articles are original works. We do not copy content from other sources. When referencing external research or traditions, we provide proper context.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Clarity:</strong> We write in plain, accessible language that parents from any background can understand, while preserving cultural nuance.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Helpfulness:</strong> Every piece of content should genuinely help parents in their naming journey, not just fill space.
              </div>
            </div>
          </div>

          <h2>What We Publish</h2>
          <ul>
            <li>In-depth guides to naming traditions from 8 major cultural traditions</li>
            <li>Curated lists of authentic baby names with verified meanings</li>
            <li>Educational articles about cultural naming ceremonies and customs</li>
            <li>Practical advice for parents navigating the naming process</li>
            <li>Trend analysis based on naming data and cultural shifts</li>
          </ul>

          <h2>What We Don't Publish</h2>
          <ul>
            <li>Content that mocks or demeans any cultural tradition</li>
            <li>Unverified or speculative name meanings</li>
            <li>Clickbait or sensationalized content</li>
            <li>Paid content disguised as editorial (all sponsored content is clearly labeled)</li>
            <li>Content copied from other websites</li>
          </ul>

          <div className="bg-muted/50 rounded-lg p-6 my-8">
            <div className="flex items-start gap-4">
              <Users className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2 mt-0">Cultural Sensitivity</h3>
                <p className="mb-0">
                  We recognize that naming traditions are deeply personal and sacred to many cultures. When covering traditions outside our direct experience, we consult academic sources, cultural organizations, and community feedback to ensure respectful and accurate representation.
                </p>
              </div>
            </div>
          </div>

          <h2>Editorial Independence</h2>
          <p>
            Our editorial content is never influenced by advertisers or sponsors. We do not accept payment to recommend specific names or products. Any sponsored content or affiliate relationships are clearly disclosed, and these commercial relationships never affect our editorial recommendations.
          </p>

          <h2>Fact-Checking Process</h2>
          <p>
            Before publishing any article, we:
          </p>
          <ol>
            <li>Verify name meanings through at least two independent sources</li>
            <li>Cross-reference cultural information with academic texts or cultural organization resources</li>
            <li>Check pronunciation guides with native speaker resources when available</li>
            <li>Review for any potentially offensive or culturally inappropriate content</li>
            <li>Ensure proper diacritical marks and special characters are correctly displayed</li>
          </ol>

          <h2>Corrections and Updates</h2>
          <p>
            Despite our best efforts, errors can occur. When we discover an error—or when a reader brings one to our attention—we:
          </p>
          <ul>
            <li>Investigate promptly</li>
            <li>Correct verified errors within 48 hours</li>
            <li>Note significant corrections at the bottom of affected articles</li>
            <li>Thank readers who help us improve accuracy</li>
          </ul>
          <p>
            To report an error or suggest a correction, please email us at <a href="mailto:leeszkotnicki@gmail.com" className="text-primary hover:underline">leeszkotnicki@gmail.com</a>.
          </p>

          <h2>Content Updates</h2>
          <p>
            We regularly review and update our content to ensure it remains accurate and relevant. Articles are updated when:
          </p>
          <ul>
            <li>New research or information becomes available</li>
            <li>Naming trends shift significantly</li>
            <li>Reader feedback identifies areas for improvement</li>
            <li>Annual reviews identify outdated information</li>
          </ul>

          <div className="border-t border-border pt-8 mt-8">
            <p className="text-sm text-muted-foreground">
              These guidelines reflect our commitment to serving families with integrity. If you have questions about our editorial practices, please <a href="mailto:leeszkotnicki@gmail.com" className="text-primary hover:underline">contact us</a>.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
