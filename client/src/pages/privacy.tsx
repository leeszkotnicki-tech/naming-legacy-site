import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Privacy() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        
        <div className="prose dark:prose-invert max-w-none space-y-6 text-muted-foreground">
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Your Privacy Matters</h2>
            <p>
              Random Name Chaos is committed to protecting your privacy. This application is designed with privacy at its core.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Data Collection</h2>
            <p>
              We do not collect, store, or transmit any personal information. All name generation and favorite management happens entirely in your browser using local storage.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Local Storage</h2>
            <p>
              Your favorites and theme preferences are stored locally in your browser's localStorage. This data never leaves your device and can be cleared at any time through your browser settings.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Advertising</h2>
            <p>
              This website uses Google AdSense to display advertisements. Google AdSense may use cookies and similar technologies to collect information about your browsing activity for advertising purposes. Please see <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google's Advertising Policy</a> for more information about how Google uses data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Third-Party Services</h2>
            <p>
              We do not use any third-party analytics or tracking services ourselves. However, Google AdSense (our advertising partner) may collect certain data as described above. Your name generation and favorite management still happens entirely in your browser with no data sent to our servers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Cookies</h2>
            <p>
              We do not directly set cookies. However, Google AdSense may use cookies and similar technologies for advertising purposes. The only browser storage we use is localStorage for saving your preferences and favorites, which never leaves your device.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Changes to Privacy Policy</h2>
            <p>
              If we make any changes to this privacy policy, we will update this page. Last updated: October 2025.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
