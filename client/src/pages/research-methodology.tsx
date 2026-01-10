import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Search, BookOpen, Globe, CheckCircle, Database } from "lucide-react";
import { SEO } from "@/components/seo";

export default function ResearchMethodology() {
  return (
    <div className="min-h-screen bg-background">
      <SEO 
        title="Research Methodology | Naming Legacy"
        description="Learn how we research, verify, and curate our database of 3,900+ baby names from 8 cultural traditions. Our commitment to accuracy and cultural respect."
        canonical="https://naminglegacy.com/research-methodology"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button variant="ghost" className="mb-8" data-testid="button-back" asChild>
          <Link href="/">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </Button>

        <article className="prose prose-lg dark:prose-invert max-w-none">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">Research Methodology</h1>
          
          <p className="text-sm text-muted-foreground mb-8">
            Last Updated: January 10, 2026
          </p>

          <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-4">
              <Search className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
              <div>
                <h2 className="text-xl font-semibold mb-2 mt-0">Our Research Approach</h2>
                <p className="mb-0">
                  Naming Legacy's database of 3,900+ baby names is built on careful research, multiple source verification, and deep respect for cultural traditions. This page explains how we research, verify, and maintain our name database and educational content.
                </p>
              </div>
            </div>
          </div>

          <h2>Name Database Development</h2>
          <p>
            Our name database covers eight major cultural traditions: Indian, Chinese, Japanese, Arabic, African, Irish, Biblical, and English/American heritage. Each name in our database includes:
          </p>
          <ul>
            <li>Verified meaning and origin</li>
            <li>Gender classification</li>
            <li>Syllable count for matching preferences</li>
            <li>Cultural context and significance</li>
          </ul>

          <h2>Source Categories</h2>
          <p>
            We draw from multiple categories of sources to ensure accuracy and cultural authenticity:
          </p>

          <div className="grid gap-6 my-8">
            <div className="bg-muted/30 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <BookOpen className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2 mt-0">Academic Sources</h3>
                  <p className="mb-0 text-sm">
                    Peer-reviewed studies on onomastics (the study of names), cultural anthropology texts, linguistic research, and historical records provide the foundation for understanding naming traditions.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <Globe className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2 mt-0">Cultural Organizations</h3>
                  <p className="mb-0 text-sm">
                    We reference materials from cultural heritage organizations, religious institutions, and community groups that preserve and document naming traditions within their cultures.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-muted/30 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <Database className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-lg font-semibold mb-2 mt-0">Official Records</h3>
                  <p className="mb-0 text-sm">
                    Government naming registries, census data, and official vital statistics help us understand naming trends and verify the contemporary usage of traditional names.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <h2>Verification Process</h2>
          <p>
            Every name in our database undergoes a verification process before inclusion:
          </p>

          <div className="grid gap-4 my-6">
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Multi-Source Verification:</strong> Name meanings are confirmed through at least two independent sources before we publish them.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Cultural Context Review:</strong> We verify that names are appropriate and respectful within their cultural context.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Character Accuracy:</strong> For names with special characters, diacritical marks, or non-Latin scripts (Chinese, Japanese, Arabic), we verify proper character display and romanization.
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <strong>Pronunciation Guidance:</strong> When providing pronunciation guides, we reference native speaker resources and established transliteration systems.
              </div>
            </div>
          </div>

          <h2>Cultural Traditions Covered</h2>
          <p>
            Our research covers eight distinct cultural naming traditions:
          </p>

          <div className="overflow-x-auto my-6">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/50">
                  <th className="text-left p-3 font-semibold">Tradition</th>
                  <th className="text-left p-3 font-semibold">Primary Sources</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border">
                  <td className="p-3">Indian</td>
                  <td className="p-3">Sanskrit texts, regional linguistic studies, Hindu/Sikh/Muslim naming conventions</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">Chinese</td>
                  <td className="p-3">Character dictionaries, five elements theory, generational naming practices</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">Japanese</td>
                  <td className="p-3">Kanji dictionaries, seasonal naming traditions, stroke count analysis</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">Arabic</td>
                  <td className="p-3">Islamic naming traditions, Classical Arabic linguistics, regional variations</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">African</td>
                  <td className="p-3">Regional ethnographic studies, day-naming systems, tribal naming customs</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">Irish</td>
                  <td className="p-3">Gaelic language resources, Celtic mythology, saint name traditions</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">Biblical</td>
                  <td className="p-3">Hebrew and Greek etymology, scriptural references, theological scholarship</td>
                </tr>
                <tr className="border-b border-border">
                  <td className="p-3">English/American</td>
                  <td className="p-3">Historical naming records, Social Security data, literary traditions</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Limitations and Acknowledgments</h2>
          <p>
            We acknowledge certain limitations in our research:
          </p>
          <ul>
            <li><strong>Regional Variations:</strong> Names can have different meanings or pronunciations across regions within the same culture. We try to note significant variations but cannot capture every local nuance.</li>
            <li><strong>Evolving Traditions:</strong> Naming customs evolve over time. We strive to present both traditional and contemporary perspectives.</li>
            <li><strong>Translation Complexity:</strong> Some concepts don't translate directly between languages. We work to convey meaning accurately while acknowledging translation limitations.</li>
          </ul>

          <h2>Continuous Improvement</h2>
          <p>
            Our research is ongoing. We continuously:
          </p>
          <ul>
            <li>Add new names to our database</li>
            <li>Update existing entries with new information</li>
            <li>Incorporate reader feedback and corrections</li>
            <li>Review and update cultural context information</li>
          </ul>

          <h2>Community Feedback</h2>
          <p>
            We welcome input from cultural community members, linguists, and parents who can help us improve accuracy. If you have expertise in any of our covered traditions and notice an error or have suggestions, please contact us at <a href="mailto:leeszkotnicki@gmail.com" className="text-primary hover:underline">leeszkotnicki@gmail.com</a>.
          </p>

          <div className="border-t border-border pt-8 mt-8">
            <p className="text-sm text-muted-foreground">
              Our commitment to rigorous research reflects our respect for the families we serve and the cultures whose traditions we document. For questions about our methodology, please <a href="mailto:leeszkotnicki@gmail.com" className="text-primary hover:underline">contact us</a>.
            </p>
          </div>
        </article>
      </div>
    </div>
  );
}
