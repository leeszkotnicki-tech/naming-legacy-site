import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { SEO } from "@/components/seo";
import { AuthorByline } from "@/components/author-byline";
import surnamesImage from "@assets/generated_images/arabic_surnames_ancestry_art.png";

export default function ArabicSurnamesTribalHeritage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <SEO 
        title="What Your Arabic Surname Reveals About Your Ancestry | Naming Legacy"
        description="Did you know Arabic names can encode 10 generations of family history? Decode the hidden meaning in surnames like Al-Baghdadi, Al-Tamimi, and Al-Haddad."
        canonical="https://naminglegacy.com/blog/arabic-surnames-tribal-heritage"
        type="article"
        article={{
          headline: "What Your Arabic Surname Reveals About Your Ancestry",
          description: "Did you know Arabic names can encode 10 generations of family history? Decode the hidden meaning in surnames like Al-Baghdadi, Al-Tamimi, and Al-Haddad.",
          author: "Lee Szkotnicki, PhD",
          datePublished: "2026-02-01",
          articleSection: "Cultural Deep Dive",
          wordCount: 3200
        }}
      />

      <article className="container mx-auto px-4 py-12 max-w-4xl">
        <Link href="/blog">
          <Button variant="ghost" className="mb-6" data-testid="button-back-to-blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Blog
          </Button>
        </Link>

        <header className="mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-primary">
            What Your Arabic Surname Reveals About Your Ancestry
          </h1>
          <AuthorByline date="February 1, 2026" readTime="16 min read" />
        </header>

        <img 
          src={surnamesImage} 
          alt="Arabic calligraphy showing interconnected family lineage" 
          className="w-full rounded-lg mb-8 shadow-lg"
        />

        <div className="prose prose-lg dark:prose-invert max-w-none">
          <p className="text-xl text-muted-foreground leading-relaxed">
            The study of Arabic onomastics reveals a system of identification that is perhaps among the most complex and data-rich in human history. In Arabic culture, a name is not merely a label for an individual but a condensed historical record, a genealogical map, and a social signifier that anchors the person within a specific tribe, geographic region, and religious tradition.
          </p>

          <p>
            The traditional Arabic naming system, often referred to through the lens of the <em>nisba</em> or the broader <em>ism</em> framework, operates on the principle of the "chain of names," where an individual's identity is constructed through an accumulation of ancestral references and descriptive titles. This architecture of identity serves a dual purpose: it facilitates the preservation of lineage (an essential requirement in Islamic law and tribal custom) and provides a nuanced social hierarchy that allows for immediate recognition of status and origin.
          </p>

          <h2>The Significance of the Nisba and the Narrative of Lineage</h2>
          
          <p>
            The <em>nisba</em> (adjective of relation) is central to the Arabic naming convention because it provides the ultimate context for an individual's life story. Unlike Western surnames, which may have become disconnected from their literal meanings over centuries, the nisba remains a living linguistic tool that identifies place of birth, tribal affiliation, or ancestral profession. In pre-Islamic and classical Arab societies, the ability to trace one's lineage back several generations was not just a matter of pride but a legal necessity for determining inheritance, blood money (<em>diya</em>), and tribal protection.
          </p>

          <p>
            This historical context resulted in full names that can span several lines of text. A person's formal name might include their personal name, a patronymic list of fathers and grandfathers extending back to a famous ancestor, an honorific title, and several nisbas reflecting where they lived and what they did. This complexity ensures that even in large cities where thousands might share a common first name, the unique combination of lineage and attribution remains distinct.
          </p>

          <div className="bg-primary/5 border-l-4 border-primary p-6 my-8 rounded-r-lg">
            <p className="font-semibold text-primary mb-2">Key Insight</p>
            <p className="text-sm mb-0">
              Arabic names function as portable genealogical databases. While Western names typically consist of 2-3 parts, a traditional Arabic name can include 5+ components, each encoding specific information about family history, geographic origin, profession, and social status.
            </p>
          </div>

          <h2>The Architecture of the Arabic Name: The Five Core Components</h2>
          
          <p>
            The traditional Arabic naming system is categorized into five functional components: the <em>ism</em>, the <em>kunya</em>, the <em>nasab</em>, the <em>laqab</em>, and the <em>nisba</em>. Each of these elements serves a specific sociological and linguistic purpose, and together they create a comprehensive profile of the bearer.
          </p>

          <h3>The Ism: The Personal and Aspirational Identifier</h3>
          
          <p>
            The <em>ism</em> is the personal proper name given to an individual shortly after birth, typically on the first, third, or seventh day. In Arab culture, the choice of an ism is rarely arbitrary; it is often aspirational, intended to imbue the child with certain virtues or to honor religious figures. Common names such as Muhammad (Praiseworthy), Ahmad (Most Praised), or Ali (Exalted) are chosen for their connection to the founding figures of Islam.
          </p>

          <p>
            A significant subset of Arabic isms includes <strong>theophoric names</strong>, which combine the prefix <em>Abd</em> (servant/slave) with one of the ninety-nine attributes of God (Allah). These names, such as Abdullah (Servant of God) or Abdulrahman (Servant of the Most Gracious), are highly esteemed as they signify humility and a life-long bond with the Divine. Linguistically, these names are examples of the <em>idāfah</em> (construct state) in Arabic grammar, where the two words form a single unit that should not be separated in formal address.
          </p>

          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary/10">
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Component Type</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Meaning</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Arabic Examples</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Function</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Personal (Ism)</td>
                  <td className="border border-primary/20 px-4 py-3">Individual given name</td>
                  <td className="border border-primary/20 px-4 py-3">Sami, Fatima, Omar</td>
                  <td className="border border-primary/20 px-4 py-3">Basic identifier</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Theophoric</td>
                  <td className="border border-primary/20 px-4 py-3">Servant of a Divine Attribute</td>
                  <td className="border border-primary/20 px-4 py-3">Abdulaziz, Abdulqadir</td>
                  <td className="border border-primary/20 px-4 py-3">Religious piety</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Compound (Faith)</td>
                  <td className="border border-primary/20 px-4 py-3">"X of the Faith"</td>
                  <td className="border border-primary/20 px-4 py-3">Salah al-Din, Nur al-Din</td>
                  <td className="border border-primary/20 px-4 py-3">Honorary/Descriptive</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Biblical Equivalent</td>
                  <td className="border border-primary/20 px-4 py-3">Arabic form of Biblical name</td>
                  <td className="border border-primary/20 px-4 py-3">Yusuf (Joseph), Musa (Moses)</td>
                  <td className="border border-primary/20 px-4 py-3">Prophetic honoring</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3>The Nasab: The Patronymic Chain</h3>
          
          <p>
            The <em>nasab</em> (lineage) is arguably the most critical component for the preservation of heritage. It identifies the individual as the son or daughter of their father, grandfather, and so on, using the particles <em>ibn</em> or <em>bin</em> (son of) and <em>bint</em> (daughter of). The nasab can extend for generations, creating a "pedigree" that functions as a portable genealogical record.
          </p>

          <p>
            For example, the famous scholar Ibn Khaldun's full name listed several generations of ancestors: <strong>Abdurrahman ibn Muhammad ibn Muhammad ibn Abi Bakr ibn Khalid</strong>. In classical times, this was essential for establishing tribal rights; today, while modern administration has simplified this to a "middle name" system in some countries, the cultural insistence on the biological father's name remaining part of the legal identity remains absolute.
          </p>

          <h3>The Kunya: The Honorific of Respect and Parenthood</h3>
          
          <p>
            The <em>kunya</em> is an honorific name that acknowledges an individual's status as a parent. It consists of the word <em>Abu</em> (father of) or <em>Umm</em> (mother of) followed by the name of the individual's eldest child, typically the eldest son. For example, a man whose eldest son is named Hasan becomes known as <strong>Abu Hasan</strong>.
          </p>

          <p>
            The kunya is a primary tool of social etiquette. Addressing an adult by their kunya is a sign of respect, maturity, and familiarity. It is considered impolite to address an elder or a parent by their ism alone. In many parts of the Arab world, a married woman or a man of standing will be referred to almost exclusively by their kunya in social settings. Occasionally, a kunya can be metaphorical, as in <em>Abu al-Fadl</em> (Father of Merit) or <em>Abu al-Barakat</em> (Father of Blessings), denoting the possession of a specific virtuous quality rather than actual parenthood.
          </p>

          <h3>The Laqab: Epithets, Titles, and Bynames</h3>
          
          <p>
            The <em>laqab</em> is a descriptive title or nickname that highlights a person's achievements, character, or physical attributes. Historically, laqabs were often regnal titles granted to caliphs, such as <strong>Al-Mansur</strong> (The Victorious) or <strong>Al-Rashid</strong> (The Rightly-Guided). Another common form of laqab involves religious compounds ending in <em>al-Din</em> (of the Faith), such as <strong>Salah al-Din</strong> (Saladin, meaning Rectitude of the Faith).
          </p>

          <p>
            In modern usage, the laqab has often evolved into a fixed family surname. Some laqabs describe physical traits—such as <em>Al-A'mash</em> (the one with blurred vision) or <em>Al-Tawil</em> (the tall)—and while some may have originated as nicknames that appear unflattering, they were often used purely for identification in biographical records.
          </p>

          <h3>The Nisba: The Anchor of Tribe, Place, and Trade</h3>
          
          <p>
            The <em>nisba</em> is an adjective of attribution that identifies the individual's relation to a group or a place. It is the component that most closely resembles the Western concept of a surname and is generally placed at the end of the name chain. The nisba is almost always prefixed by the definite article <em>al-</em> and ends with the suffix <em>-i</em> (masculine) or <em>-iyyah</em> (feminine).
          </p>

          <p>
            There are three primary categories of nisba:
          </p>

          <ul>
            <li><strong>Geographic:</strong> Indicating a person's city or country of origin, such as Al-Baghdadi (from Baghdad), Al-Masri (the Egyptian), or Al-Dimashqi (from Damascus).</li>
            <li><strong>Tribal:</strong> Indicating affiliation with a clan or tribe, such as Al-Tamimi (from the Banu Tamim tribe) or Al-Qurashi (from the tribe of Quraysh).</li>
            <li><strong>Occupational:</strong> Indicating an ancestral trade, such as Al-Haddad (the blacksmith), Al-Najjar (the carpenter), or Al-Khayyat (the tailor).</li>
          </ul>

          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary/10">
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Category</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Example Nisba</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Meaning/Reference</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Type of Connection</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Geographic</td>
                  <td className="border border-primary/20 px-4 py-3">Al-Shami</td>
                  <td className="border border-primary/20 px-4 py-3">From the Levant (Bilad al-Sham)</td>
                  <td className="border border-primary/20 px-4 py-3">Regional origin</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Geographic</td>
                  <td className="border border-primary/20 px-4 py-3">Al-Hijazi</td>
                  <td className="border border-primary/20 px-4 py-3">From the Hejaz (Mecca/Medina)</td>
                  <td className="border border-primary/20 px-4 py-3">Spiritual/Regional</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Tribal</td>
                  <td className="border border-primary/20 px-4 py-3">Al-Tamimi</td>
                  <td className="border border-primary/20 px-4 py-3">From the Banu Tamim tribe</td>
                  <td className="border border-primary/20 px-4 py-3">Lineage/Clan</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Tribal</td>
                  <td className="border border-primary/20 px-4 py-3">Al-Hashemi</td>
                  <td className="border border-primary/20 px-4 py-3">From the Banu Hashim clan</td>
                  <td className="border border-primary/20 px-4 py-3">Prophetic descent</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Occupational</td>
                  <td className="border border-primary/20 px-4 py-3">Al-Attar</td>
                  <td className="border border-primary/20 px-4 py-3">The perfume vendor/druggist</td>
                  <td className="border border-primary/20 px-4 py-3">Professional trade</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Occupational</td>
                  <td className="border border-primary/20 px-4 py-3">Al-Hallaj</td>
                  <td className="border border-primary/20 px-4 py-3">The dresser of cotton</td>
                  <td className="border border-primary/20 px-4 py-3">Professional trade</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Regional Divergence in Arabic Naming Practices</h2>
          
          <p>
            While the five-part system is the classical ideal, the application of Arabic surnames varies significantly across the modern Arab world, influenced by local dialects, administrative history, and colonial legacies.
          </p>

          <h3>The Gulf States and the Arabian Peninsula</h3>
          
          <p>
            The Gulf region (Saudi Arabia, Kuwait, UAE, Qatar, Oman) exhibits the strongest preservation of tribal nisbas. In these societies, Bedouin heritage is a primary pillar of identity, and surnames like Al-Rashid, Al-Sabah, or Al-Thani carry immense political and social weight. Here, many family names begin with <em>Āl</em> (meaning "family" or "house of"), such as <strong>Āl Suʻūd</strong> (The House of Saud). This <em>Āl</em> is linguistically distinct from the definite article <em>al-</em> and specifically denotes a dynastic lineage. In official documents, the use of <em>bin</em> or <em>ibn</em> to separate names is still frequent, though it may be omitted in digitized records.
          </p>

          <h3>The Levant: Lebanon, Syria, and Palestine</h3>
          
          <p>
            Levantine surnames are a complex mosaic reflecting centuries of interaction between Arab, Ottoman, and European influences. In Lebanon and Syria, the laqab often takes precedence over the nisba as the primary family name. Furthermore, the Levant has a high density of Christian Arabs whose names often incorporate Arabic equivalents of saints' names or specific Christian titles like <strong>Khoury</strong> (Priest) or <strong>Haddad</strong> (Blacksmith, also common among Muslims).
          </p>

          <h3>Egypt and the Maghreb</h3>
          
          <p>
            In Egypt, the naming system was standardized early for state bureaucracy, leading to a simplified structure where a person's full legal name is often a sequence of given names: [Personal Name][Father's Name][Grandfather's Name][Family Name]. A unique feature of Egyptian onomastics is the regional phonetic shift; for instance, the letter <em>jim</em> (pronounced as 'j' in most Arab countries) is pronounced as a hard 'g' in Egypt, turning the name Jamal into <strong>Gamal</strong>.
          </p>

          <p>
            In the Maghreb (Morocco, Algeria, Tunisia), French colonial history has deeply impacted naming. Names are frequently transliterated using French phonetic conventions, and the prefix <em>Bu</em> or <em>Bou</em> (a dialectal variation of <em>Abu</em>) is common in North African kunyas and surnames, such as <strong>Boumediene</strong> or <strong>Bouteflika</strong>.
          </p>

          <div className="bg-primary/5 border-l-4 border-primary p-6 my-8 rounded-r-lg">
            <p className="font-semibold text-primary mb-2">Regional Insight</p>
            <p className="text-sm mb-0">
              The distinction between <em>Āl</em> (dynastic house) and <em>al-</em> (definite article) is crucial in Gulf naming. <em>Āl Saud</em> refers to the ruling dynasty of Saudi Arabia, while <em>al-Saud</em> would grammatically mean "the happiness." This subtle difference carries enormous social and political significance.
            </p>
          </div>

          <h2>Modern Usage and the Preservation of Maternal Identity</h2>
          
          <p>
            The transition to modern statehood required fixed surnames for taxation, identification cards, and passports, which led to the "freezing" of certain nisbas or laqabs as permanent family names. However, even in the modern context, certain traditional values remain entrenched.
          </p>

          <h3>Retention of Surnames by Women</h3>
          
          <p>
            One of the most defining characteristics of Arabic and Islamic naming culture is that <strong>women do not change their surnames upon marriage</strong>. A woman retains her maiden name—which includes her father's given name and her ancestral family name—throughout her life. This practice is legally and religiously mandated to ensure that lineage is never obscured. Changing a woman's name to her husband's is generally discouraged in Islamic jurisprudence because it might imply a change in biological affiliation. While children almost universally take the father's family name, the mother's distinct identity is preserved as a matter of honor and legal clarity.
          </p>

          <h3>The Father's Name as a Middle Name</h3>
          
          <p>
            In modern administrative settings across the Arab world, the concept of a "middle name" is usually filled by the father's given name (<em>ism</em>). This is not an optional middle name in the Western sense but an integral part of the individual's official identity. If a child named Ahmed has a father named Khalid and a family name Al-Farsi, their full name is automatically <strong>Ahmed Khalid Al-Farsi</strong>. This ensures that every individual carries their primary patronymic link within their basic identifier.
          </p>

          <h2>Challenges of Diaspora and Romanization</h2>
          
          <p>
            The migration of Arab communities to the West has introduced significant challenges regarding the transliteration and adaptation of these complex names into Latin scripts.
          </p>

          <h3>The Ambiguity of Transliteration</h3>
          
          <p>
            Arabic orthography presents several hurdles for standardized romanization. Short vowels are often not written in Arabic documents, and the language contains consonants (like the guttural <em>Ain</em>, <em>H</em>, and <em>Qaf</em>) that have no direct equivalents in English or French. Consequently, a single Arabic name can have dozens of "correct" spellings in the diaspora:
          </p>

          <ul>
            <li><strong>Muhammad</strong> can be rendered as Mohammed, Mohamed, Mahomet, or Mohamad.</li>
            <li><strong>Hussein</strong> may appear as Hossein, Husayn, or Hussain.</li>
            <li><strong>Qaddafi</strong> is often spelled Gaddafi because the letter Qaf is pronounced as a 'G' in the Libyan dialect.</li>
          </ul>

          <h3>Western Administrative Misconceptions</h3>
          
          <p>
            One of the most pervasive issues in Western contexts is the misunderstanding of compound names, particularly theophoric names beginning with <em>Abdul</em>. Because Abdul means "servant of the," it is grammatically incomplete without the following name of God. Addressing someone as "Mr. Abdul" is linguistically nonsensical to an Arabic speaker; they should be addressed by the full compound (e.g., <strong>Mr. Abdul-Rahman</strong>) or by their actual family name (e.g., <strong>Mr. Al-Ahmad</strong>).
          </p>

          <p>
            Similarly, Western systems often struggle with the particle <em>ibn</em> or <em>bin</em>. Many immigrants have had <em>bin</em> erroneously recorded as a middle name, leading to individuals being addressed as "Mr. Bin." These challenges highlight the friction between a lineage-based naming tradition and a surname-based Western bureaucracy.
          </p>

          <div className="overflow-x-auto my-8">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-primary/10">
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Arabic Name Feature</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Western Interpretation Issue</th>
                  <th className="border border-primary/20 px-4 py-3 text-left font-semibold">Linguistic/Cultural Reality</th>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Abdul-X</td>
                  <td className="border border-primary/20 px-4 py-3">Addressing as "Mr. Abdul"</td>
                  <td className="border border-primary/20 px-4 py-3">Compound requires the second word</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Ibn/Bin</td>
                  <td className="border border-primary/20 px-4 py-3">Treated as a middle name</td>
                  <td className="border border-primary/20 px-4 py-3">Particle indicating "son of"</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">Father's Ism</td>
                  <td className="border border-primary/20 px-4 py-3">Treated as an optional middle name</td>
                  <td className="border border-primary/20 px-4 py-3">Mandatory part of the full identity</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">No Name Change</td>
                  <td className="border border-primary/20 px-4 py-3">Expecting wife to take husband's name</td>
                  <td className="border border-primary/20 px-4 py-3">Women retain birth lineage for life</td>
                </tr>
                <tr className="hover:bg-muted/50">
                  <td className="border border-primary/20 px-4 py-3">The Definite Article 'Al-'</td>
                  <td className="border border-primary/20 px-4 py-3">Alphabetized under 'A'</td>
                  <td className="border border-primary/20 px-4 py-3">Prefixes like 'the' are often ignored</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Biblical and Shared Abrahamic Heritage</h2>
          
          <p>
            The richness of Arabic surnames is further enhanced by its connection to the broader Abrahamic tradition. Many common Arabic names are the linguistic equivalents of biblical names well-known in English, reflecting the region's deep religious history.
          </p>

          <p>Arabic naming equivalents include:</p>
          
          <ul>
            <li><strong>Ibrahim</strong> for Abraham</li>
            <li><strong>Musa</strong> for Moses</li>
            <li><strong>Yusuf</strong> for Joseph</li>
            <li><strong>Ishaq</strong> for Isaac</li>
            <li><strong>Maryam</strong> for Mary</li>
            <li><strong>Da'ud</strong> for David</li>
          </ul>

          <p>
            These names appear as isms and frequently form the basis of nasabs and kunyas across both Muslim and Christian Arab families, serving as a reminder of a shared cultural and religious foundation.
          </p>

          <h2>Conclusion: The Persistence of Onomastic Identity</h2>
          
          <p>
            Arabic surnames and tribal heritage represent a resilient and sophisticated system of social data management that has survived for over a millennium. While the forces of globalization, Western administrative standards, and digital databases have pressured these names into simpler formats, the underlying logic of the ism, nasab, and nisba continues to thrive.
          </p>

          <p>
            The Arabic name remains a vessel for cultural identity—it tells the world not only who a person is as an individual, but also who their father was, where their family originated, and what tribe they call their own. In an era of increasing migration, the preservation of these naming conventions, including the unique retention of birth names by women and the honoring of ancestral trades through the nisba, ensures that the narrative of Arab lineage remains a living, breathing part of the modern global landscape.
          </p>

          <p>
            Through the nisba, the Arab world maintains a tether to its past, ensuring that even as families disperse across the globe, the map of their history is carried within their very names.
          </p>

          <div className="bg-gradient-to-r from-primary/10 to-primary/5 p-8 rounded-lg my-12">
            <h3 className="text-xl font-semibold mb-4">Explore Arabic Names</h3>
            <p className="mb-4">
              Ready to discover beautiful Arabic names with deep meanings and cultural significance? Our name generator includes hundreds of authentic Arabic names from diverse traditions across the Arab world.
            </p>
            <Link href="/">
              <Button className="w-full sm:w-auto" data-testid="button-try-generator">
                Try the Name Generator
              </Button>
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
