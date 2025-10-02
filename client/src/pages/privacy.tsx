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
            <p className="mb-4">
              This website uses Google AdSense to display advertisements. Google, as a third-party vendor, uses cookies to serve ads on this site.
            </p>
            <p className="mb-4">
              Google's use of advertising cookies enables it and its partners to serve ads based on your visit to this site and/or other sites on the Internet. Google AdSense may collect information such as:
            </p>
            <ul className="list-disc pl-6 mb-4 space-y-2">
              <li>Your IP address</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Pages visited on our site</li>
              <li>Time and date of visits</li>
              <li>Referring website addresses</li>
            </ul>
            <p className="mb-4">
              <strong>Your Choices:</strong> You may opt out of personalized advertising by visiting <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Ads Settings</a>. Alternatively, you can opt out of a third-party vendor's use of cookies by visiting the <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Network Advertising Initiative opt-out page</a>.
            </p>
            <p>
              For more information about Google's advertising practices, please visit <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google's Advertising Policy</a> and <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">Google Privacy Policy</a>.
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
