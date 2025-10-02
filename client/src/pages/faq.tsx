import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground mb-12">
          Find answers to common questions about Random Name Chaos
        </p>
        
        <Accordion type="single" collapsible className="space-y-4">
          <AccordionItem value="item-1" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-what-is">
              What is Random Name Chaos?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Random Name Chaos is a free, privacy-first name generator that helps you create unique names across multiple categories including baby names, fantasy characters, sci-fi personas, pets, superheroes, mythological figures, and more. All generation happens in your browser with no data sent to servers.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-categories">
              What categories are available?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              We offer 11+ categories: Baby Names, Fantasy, Sci-Fi/Space, Pets, Superheroes, Mythological, Usernames, Surnames, Pirates, Steampunk, and Comedy. Each category contains carefully curated names with meanings and origins.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-filters">
              How do the filters work?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              You can filter names by gender (male, female, neutral), starting letter, syllable count (1-5), and quantity (1-50 names). Combine multiple filters to find exactly what you need. The "Clear Filters" button resets everything to defaults.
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
              Yes! You can download names as a TXT file (plain list) or CSV file (with metadata like gender, syllables, meaning, and origin). You can also copy individual names or share all names to clipboard with one click.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6" className="border rounded-lg px-6">
            <AccordionTrigger className="text-left" data-testid="faq-privacy">
              Is my data private?
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              Absolutely! Random Name Chaos runs entirely in your browser. We don't collect, store, or transmit any personal data. Your favorites and preferences are saved only in your browser's local storage and never leave your device.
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
              Absolutely! Random Name Chaos is fully responsive and works great on phones, tablets, and desktops. All features including filters, favorites, and exports work seamlessly on mobile devices.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </div>
  );
}
