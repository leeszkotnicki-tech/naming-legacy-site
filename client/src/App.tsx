import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import Home from "./pages/home";
import Privacy from "./pages/privacy";
import Terms from "./pages/terms";
import FAQ from "./pages/faq";
import About from "./pages/about";
import Blog from "./pages/blog";
import ChoosingCulturallySignificantBabyName from "./pages/blog/choosing-culturally-significant-baby-name";
import IndianBabyNamesSpiritualSignificance from "./pages/blog/indian-baby-names-spiritual-significance";
import JapaneseKanjiBabyNamesGuide from "./pages/blog/japanese-kanji-baby-names-guide";
import ArabicNamingTraditionsCustoms from "./pages/blog/arabic-naming-traditions-customs";
import MulticulturalBabyNamingBlendedFamilies from "./pages/blog/multicultural-baby-naming-blended-families";
import NamingCeremoniesAcrossCultures from "./pages/blog/naming-ceremonies-across-cultures";
import NavigatingFamilyPressureNamingBaby from "./pages/blog/navigating-family-pressure-naming-baby";
import ModernNamingTrendsAmerica from "./pages/blog/modern-naming-trends-america";
import NamingChildrenScience from "./pages/blog/naming-children-science";
import BabyNameBattlesFamilyDebates from "./pages/blog/baby-name-battles-family-debates";
import NamesThatAgeWell from "./pages/blog/names-that-age-well";
import ChineseBabyNamesTraditionTrends from "./pages/blog/chinese-baby-names-tradition-trends";
import NamingDiwaliBaby from "./pages/blog/naming-diwali-baby";
import DigitalAgeBabyNaming from "./pages/blog/digital-age-baby-naming";
import NorthIndiaBabyNames from "./pages/blog/north-india-baby-names";
import SouthIndiaBabyNames from "./pages/blog/south-india-baby-names";
import EastIndiaBabyNames from "./pages/blog/east-india-baby-names";
import WestIndiaBabyNames from "./pages/blog/west-india-baby-names";
import AfricanBabyNamingTraditions from "./pages/blog/african-baby-naming-traditions";
import IrishBabyNamesGuide from "./pages/blog/irish-baby-names-guide";
import ArabicBabyNamesTraditionModernity from "./pages/blog/arabic-baby-names-tradition-modernity";
import WhispersEmeraldIsleIrishNames from "./pages/blog/whispers-emerald-isle-irish-names";
import SacredEchoesBiblicalNames from "./pages/blog/sacred-echoes-biblical-names";
import TrendyBabyNames2025 from "./pages/blog/trendy-baby-names-2025";
import AlgorithmicSelfWestAfricanNaming from "./pages/blog/algorithmic-self-west-african-naming";
import NamesMeaningStrengthHopeResilience from "./pages/blog/names-meaning-strength-hope-resilience";
import StateOfBabyNames2025 from "./pages/blog/state-of-baby-names-2025";
import PopCultureBabyNames2025 from "./pages/blog/pop-culture-baby-names-2025";
import SiblingNamingStrategies from "./pages/blog/sibling-naming-strategies-architecture-of-identity";
import SurvivalistJournalDadBlogRenaissance from "./pages/blog/survivalist-journal-dad-blog-renaissance";
import ChineseBaziFiveElementsNaming from "./pages/blog/chinese-bazi-five-elements-naming";
import ArabicSurnamesTribalHeritage from "./pages/blog/arabic-surnames-tribal-heritage";
import ArabicNamesDiaspora from "./pages/blog/arabic-names-diaspora";
import IndianCulture from "./pages/cultures/indian";
import ChineseCulture from "./pages/cultures/chinese";
import JapaneseCulture from "./pages/cultures/japanese";
import ArabicCulture from "./pages/cultures/arabic";
import AfricanCulture from "./pages/cultures/african";
import IrishCulture from "./pages/cultures/irish";
import BiblicalCulture from "./pages/cultures/biblical";
import EnglishAmericanCulture from "./pages/cultures/english-american";
import NotFound from "./pages/not-found";
import AdvertisingDisclosure from "./pages/advertising-disclosure";
import EditorialGuidelines from "./pages/editorial-guidelines";
import ResearchMethodology from "./pages/research-methodology";
import NameStyleQuiz from "./pages/name-style-quiz";

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/blog" component={Blog} />
        <Route
          path="/blog/arabic-names-diaspora"
          component={ArabicNamesDiaspora}
        />
        <Route
          path="/blog/arabic-surnames-tribal-heritage"
          component={ArabicSurnamesTribalHeritage}
        />
        <Route
          path="/blog/sacred-echoes-biblical-names"
          component={SacredEchoesBiblicalNames}
        />
        <Route
          path="/blog/whispers-emerald-isle-irish-names"
          component={WhispersEmeraldIsleIrishNames}
        />
        <Route
          path="/blog/arabic-baby-names-tradition-modernity"
          component={ArabicBabyNamesTraditionModernity}
        />
        <Route
          path="/blog/irish-baby-names-guide"
          component={IrishBabyNamesGuide}
        />
        <Route
          path="/blog/african-baby-naming-traditions"
          component={AfricanBabyNamingTraditions}
        />
        <Route
          path="/blog/west-india-baby-names"
          component={WestIndiaBabyNames}
        />
        <Route
          path="/blog/east-india-baby-names"
          component={EastIndiaBabyNames}
        />
        <Route
          path="/blog/south-india-baby-names"
          component={SouthIndiaBabyNames}
        />
        <Route
          path="/blog/north-india-baby-names"
          component={NorthIndiaBabyNames}
        />
        <Route
          path="/blog/digital-age-baby-naming"
          component={DigitalAgeBabyNaming}
        />
        <Route path="/blog/naming-diwali-baby" component={NamingDiwaliBaby} />
        <Route
          path="/blog/chinese-baby-names-tradition-trends"
          component={ChineseBabyNamesTraditionTrends}
        />
        <Route path="/blog/names-that-age-well" component={NamesThatAgeWell} />
        <Route
          path="/blog/baby-name-battles-family-debates"
          component={BabyNameBattlesFamilyDebates}
        />
        <Route
          path="/blog/naming-children-science"
          component={NamingChildrenScience}
        />
        <Route
          path="/blog/modern-naming-trends-america"
          component={ModernNamingTrendsAmerica}
        />
        <Route
          path="/blog/navigating-family-pressure-naming-baby"
          component={NavigatingFamilyPressureNamingBaby}
        />
        <Route
          path="/blog/naming-ceremonies-across-cultures"
          component={NamingCeremoniesAcrossCultures}
        />
        <Route
          path="/blog/choosing-culturally-significant-baby-name"
          component={ChoosingCulturallySignificantBabyName}
        />
        <Route
          path="/blog/indian-baby-names-spiritual-significance"
          component={IndianBabyNamesSpiritualSignificance}
        />
        <Route
          path="/blog/japanese-kanji-baby-names-guide"
          component={JapaneseKanjiBabyNamesGuide}
        />
        <Route
          path="/blog/arabic-naming-traditions-customs"
          component={ArabicNamingTraditionsCustoms}
        />
        <Route
          path="/blog/multicultural-baby-naming-blended-families"
          component={MulticulturalBabyNamingBlendedFamilies}
        />
        <Route
          path="/blog/trendy-baby-names-2025"
          component={TrendyBabyNames2025}
        />
        <Route
          path="/blog/algorithmic-self-west-african-naming"
          component={AlgorithmicSelfWestAfricanNaming}
        />
        <Route
          path="/blog/names-meaning-strength-hope-resilience"
          component={NamesMeaningStrengthHopeResilience}
        />
        <Route
          path="/blog/state-of-baby-names-2025"
          component={StateOfBabyNames2025}
        />
        <Route
          path="/blog/pop-culture-baby-names-2025"
          component={PopCultureBabyNames2025}
        />
        <Route
          path="/blog/sibling-naming-strategies-architecture-of-identity"
          component={SiblingNamingStrategies}
        />
        <Route
          path="/blog/survivalist-journal-dad-blog-renaissance"
          component={SurvivalistJournalDadBlogRenaissance}
        />
        <Route
          path="/blog/chinese-bazi-five-elements-naming"
          component={ChineseBaziFiveElementsNaming}
        />
        <Route path="/cultures/indian" component={IndianCulture} />
        <Route path="/cultures/chinese" component={ChineseCulture} />
        <Route path="/cultures/japanese" component={JapaneseCulture} />
        <Route path="/cultures/arabic" component={ArabicCulture} />
        <Route path="/cultures/african" component={AfricanCulture} />
        <Route path="/cultures/irish" component={IrishCulture} />
        <Route path="/cultures/biblical" component={BiblicalCulture} />
        <Route
          path="/cultures/english-american"
          component={EnglishAmericanCulture}
        />
        <Route path="/privacy" component={Privacy} />
        <Route path="/terms" component={Terms} />
        <Route path="/faq" component={FAQ} />
        <Route
          path="/advertising-disclosure"
          component={AdvertisingDisclosure}
        />
        <Route path="/editorial-guidelines" component={EditorialGuidelines} />
        <Route path="/research-methodology" component={ResearchMethodology} />
        <Route path="/name-style-quiz" component={NameStyleQuiz} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  console.log("Force Update 1.0"); 
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem
        disableTransitionOnChange
      >
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;

//Forcing a rebuild
