import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SEO } from "@/components/seo";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Baby Name Generator FAQ: Your Questions Answered | Naming Legacy"
        description="How does the free name generator work? Are names really private? Can you filter by culture? Get instant answers to everything parents ask before choosing their baby's name."
        ogTitle="Got Questions About Finding the Perfect Baby Name?"
        ogDescription="Privacy, filters, cultural authenticity - everything you need to know before using our free baby name generator."
        canonical="https://naminglegacy.com/faq"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground mb-12">
          Find answers to common questions about Naming Legacy
        </p>
        
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-what-is">
              What is Naming Legacy?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Naming Legacy is a free, privacy-first baby name generator that helps you discover authentic names from 8 rich cultural traditions including Indian, Chinese, Japanese, Arabic, African, Irish, Biblical, and English/American heritage. All generation happens in your browser with no data sent to servers.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-categories">
              What cultural traditions are available?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              We offer 8 cultural traditions: Indian (1,143 names), Chinese (400 names with Hanzi characters), Japanese (216 names with Kanji characters), Arabic (400 names), African (374 names), Irish (20 names), Biblical (268 names), and English/American (1,103 names).
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-filters">
              How do the filters work?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              You can filter names by cultural tradition, gender (boy, girl, any), starting letter, syllable count (1-5), and quantity (1-50 names). Combine multiple filters to find exactly what you need. The "Clear Filters" button resets everything to defaults.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-favorites">
              How do favorites work?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Click the heart icon on any generated name to save it to your favorites. Your favorites are stored locally in your browser and persist across sessions. You can export favorites or clear them all at any time.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-export">
              Can I export the generated names?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Yes! You can download names as a TXT file (plain list) or CSV file (with metadata like gender and syllables). You can also copy individual names or share all names to clipboard with one click.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-privacy">
              Is my data private?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Absolutely! Naming Legacy runs entirely in your browser. We don't collect, store, or transmit any personal data. Your favorites and preferences are saved only in your browser's local storage and never leave your device.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-commercial">
              Can I use these names commercially?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Yes! You can use the generated names for any purpose including commercial projects, books, games, products, businesses, or creative works. We don't claim any rights to the names you generate.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-8" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-unique">
              Are the names unique?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Names are randomly selected from our curated database, so you may see the same name multiple times across different sessions. We recommend checking trademark databases and domain availability if you need a name for commercial use.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-9" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-dark-mode">
              Does it support dark mode?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Yes! Click the sun/moon icon in the header to toggle between light and dark themes. Your preference is saved locally and will be remembered on future visits.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-10" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-mobile">
              Is it mobile-friendly?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Absolutely! Naming Legacy is fully responsive and works great on phones, tablets, and desktops. All features including filters, favorites, and exports work seamlessly on mobile devices.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
