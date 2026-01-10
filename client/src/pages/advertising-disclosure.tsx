import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, Heart, CheckCircle, Mail } from "lucide-react";
import { SEO } from "@/components/seo";

export default function AdvertisingDisclosure() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Advertising Disclosure | Naming Legacy"
        description="Learn how Naming Legacy is funded through advertising partnerships. We believe in full transparency about our revenue sources while maintaining editorial independence."
        canonical="https://naminglegacy.com/advertising-disclosure"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <article className="prose prose-lg dark:prose-invert max-w-none">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Advertising Disclosure</h1>
          
          <p className="text-sm text-muted-foreground mb-8">
            Last Updated: January 10, 2026
          </p>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <Shield className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-semibold mb-2 mt-0">Our Commitment to Transparency</h2>
                <p className="mb-0">
                  At Naming Legacy, we believe you deserve complete transparency about how our website is funded. This page explains our advertising relationships and how we maintain the integrity of our content while supporting the free resources we provide.
                </p>
              </div>
            </div>
          </div>

          <h2>How Naming Legacy is Funded</h2>
          <p>
            Naming Legacy is a free resource dedicated to helping parents discover meaningful baby names from cultures around the world. To keep our content freely accessible to everyone, we may display advertisements and participate in affiliate programs.
          </p>

          <h3>Types of Advertising We May Display</h3>
          <ul>
            <li>
              <strong>Display Advertisements:</strong> We may show banner ads, sidebar ads, and in-content advertisements through advertising networks like Google AdSense. These ads are served by third parties and are clearly distinguishable from our editorial content.
            </li>
            <li>
              <strong>Affiliate Links:</strong> Some links on our website may be affiliate links. This means if you click on a link and make a purchase, we may receive a small commission at no additional cost to you. Affiliate links will always be clearly disclosed.
            </li>
            <li>
              <strong>Sponsored Content:</strong> On rare occasions, we may publish sponsored articles or reviews. Any sponsored content will be clearly labeled as "Sponsored," "Advertisement," or "Paid Partnership" at the beginning of the content.
            </li>
          </ul>

          <div className="bg-muted/50 rounded-lg p-6 my-8">
            <div className="flex items-start gap-4">
              <Heart className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold mb-2 mt-0">Editorial Independence</h3>
                <p className="mb-0">
                  Our editorial content is never influenced by advertisers. The names, cultural information, and advice we provide are based on thorough research by our team, led by Lee Szkotnicki, PhD. We will never recommend a product, service, or name simply because an advertiser paid us to do so.
                </p>
              </div>
            </div>
          </div>

          <h2>Our Advertising Standards</h2>
          <p>
            We are committed to maintaining high standards for any advertisements displayed on our website:
          </p>

          <div className="grid gap-4 my-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Family-Friendly Content:</strong> We only allow advertisements that are appropriate for families and expectant parents. We do not accept ads for adult content, gambling, tobacco, or other inappropriate products.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Clear Labeling:</strong> All advertisements are clearly distinguishable from our editorial content. Sponsored content and affiliate links are always disclosed.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Respectful of Cultures:</strong> We do not accept advertisements that demean, mock, or misrepresent any cultural tradition featured on our website.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>No Misleading Claims:</strong> We do not accept advertisements that make false or misleading claims about products or services.
              </div>
            </div>
          </div>

          <h2>FTC Compliance</h2>
          <p>
            Naming Legacy complies with the Federal Trade Commission (FTC) guidelines regarding endorsements and testimonials. In accordance with FTC regulations:
          </p>
          <ul>
            <li>We clearly disclose any material connections between ourselves and advertisers</li>
            <li>Affiliate relationships are disclosed before or near any affiliate links</li>
            <li>Sponsored content is labeled prominently at the beginning of the content</li>
            <li>We only endorse products or services we believe provide genuine value to our readers</li>
          </ul>

          <h2>Children's Privacy (COPPA)</h2>
          <p>
            As a website that serves expectant parents and families, we take children's privacy seriously. Our website is designed for adults, and we do not knowingly collect personal information from children under 13. We comply with the Children's Online Privacy Protection Act (COPPA) and work with advertising partners who share this commitment.
          </p>

          <h2>Third-Party Advertisers</h2>
          <p>
            Third-party advertising networks may use cookies, web beacons, and similar technologies to serve ads based on your prior visits to our website or other websites. These technologies allow advertising networks to recognize your browser and device. For more information about how these technologies are used, please review our <Link href="/privacy-policy" className="text-primary hover:underline">Privacy Policy</Link>.
          </p>
          <p>
            You can opt out of personalized advertising by visiting:
          </p>
          <ul>
            <li><a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a></li>
            <li><a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Network Advertising Initiative Opt-Out</a></li>
            <li><a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Digital Advertising Alliance Opt-Out</a></li>
          </ul>

          <h2>Questions or Concerns</h2>
          <p>
            If you have any questions about our advertising practices or wish to report an inappropriate advertisement, please contact us:
          </p>
          <div className="bg-muted/30 rounded-lg p-4 my-4 flex items-center gap-3">
            <Mail className="w-5 h-5 text-primary" />
            <a href="mailto:leeszkotnicki@gmail.com" className="text-primary hover:underline" data-testid="link-contact-email">
              leeszkotnicki@gmail.com
            </a>
          </div>

          <h2>Updates to This Disclosure</h2>
          <p>
            We may update this Advertising Disclosure from time to time to reflect changes in our advertising practices or legal requirements. When we make significant changes, we will update the "Last Updated" date at the top of this page.
          </p>

          <div className="border-t border-border pt-8 mt-8">
            <p className="text-sm text-muted-foreground">
              Thank you for supporting Naming Legacy. Your use of our website helps us continue providing free, high-quality resources to families around the world.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
