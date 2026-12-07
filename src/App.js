import { useEffect, lazy, Suspense } from 'react';
// App.css import removed; styles are inlined in public/index.html for development.
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from "@vercel/speed-insights/react";
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import LogoCarousel from './components/LogoCarousel';
import Services from './components/Services';
import Stats from './components/Stats';
import Process from './components/Process';
import FeaturedWork from './components/FeaturedWork';
import CTA from './components/CTA';
import Footer from './components/Footer';
import SEO from './components/SEO';
import FAB from './components/FAB';
import Toaster from "./components/ui/toaster";
import { UIProvider } from './context/UIContext';
import { RegionProvider } from './context/RegionContext';
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const About = lazy(() => import('./pages/About'));
const Privacy = lazy(() => import('./pages/Privacy'));
const Terms = lazy(() => import('./pages/Terms'));
const FAQ = lazy(() => import('./pages/FAQ'));
const NotFound = lazy(() => import('./pages/NotFound'));
const CustomWebsiteDev = lazy(() => import('./pages/services/customwebsitedevelopment'));
const WebsiteRedesign = lazy(() => import('./pages/services/websiteredesign'));
const ConversionWebDesign = lazy(() => import('./pages/services/conversionfocusedwebdesign'));
const ShopifyAlternatives = lazy(() => import('./pages/services/shopifyalternatives'));
const CustomCostArticle = lazy(() => import('./pages/articles/howmuchdoesacustomwebsitecost'));
const CustomVsShopifyArticle = lazy(() => import('./pages/articles/customwebsitevsshopify'));
const RedesignArticle = lazy(() => import('./pages/articles/whentoredesignyourwebsite'));
const WhyFailsArticle = lazy(() => import('./pages/articles/whywebsitesfailtoconvert'));

const WebsiteDev = lazy(() => import('./pages/services/websitedevelopment'));
const LandingPageDev = lazy(() => import('./pages/services/landingpagedevelopment'));
const EcommerceDev = lazy(() => import('./pages/services/ecommercedevelopment'));
const LmsDev = lazy(() => import('./pages/services/lmsdevelopment'));
const WebAppDev = lazy(() => import('./pages/services/webappdevelopment'));
const WebsiteDesign = lazy(() => import('./pages/services/websitedesign'));
const AIAutomation = lazy(() => import('./pages/services/aiautomation'));
const WebsiteDevMumbai = lazy(() => import('./pages/services/websitedevmumbai'));
const Portfolio = lazy(() => import('./pages/Portfolio'));
const CaseStudies = lazy(() => import('./pages/CaseStudies'));
const FlyWithRanjita = lazy(() => import('./pages/cases/flywithranjita'));
const Blog = lazy(() => import('./pages/Blog'));
const WebCostArticle = lazy(() => import('./pages/articles/websitecostindia'));
const WebVsLandingArticle = lazy(() => import('./pages/articles/websitevslandingpage'));
const SeoFriendlyWebsite = lazy(() => import('./pages/articles/seofriendlywebsite'));

const Home = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white overflow-x-hidden">
      <SEO
        title="Custom Website Development Agency"
        description="SiteRadiant builds high-performance, conversion-focused websites and robust e-commerce platforms for startups, brands, and scaling businesses."
        path="/"
        schema={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'SiteRadiant',
            legalName: 'Global One Logistics And Distribution',
            url: 'https://www.siteradiant.co.in',
            logo: 'https://www.siteradiant.co.in/android-chrome-512x512.png',
            sameAs: [
              'https://x.com/siteradiant',
              'https://instagram.com/siteradiant',
              'https://github.com/SiteRadiant'
            ],
            contactPoint: {
              '@type': 'ContactPoint',
              telephone: '+91-7208999095',
              email: 'support@siteradiant.co.in',
              contactType: 'sales and customer support',
              areaServed: ['IN', 'US', 'GB', 'CA', 'AE'],
              availableLanguage: ['English', 'Hindi']
            },
            address: {
              '@type': 'PostalAddress',
              addressLocality: 'Navi Mumbai',
              addressRegion: 'Maharashtra',
              postalCode: '410206',
              addressCountry: 'IN'
            }
          },
          {
            '@context': 'https://schema.org',
            '@type': 'WebSite',
            name: 'SiteRadiant',
            url: window.location.origin,
            potentialAction: {
              '@type': 'SearchAction',
              target: `${window.location.origin}/services`,
              'query-input': 'required name=search_term_string',
            },
          }
        ]}
      />
      <Navbar />
      <main id="main-content">
        <Hero />
        <LogoCarousel />
        <FeaturedWork />
        <Stats />
        <Services />
        <Process />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <ScrollToTop />
        <RegionProvider>
        <UIProvider>
          <Suspense fallback={<div className="min-h-screen bg-[#0a0a0b]" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Home />} />
            <Route path="/custom-website-development" element={<CustomWebsiteDev />} />
            <Route path="/website-redesign" element={<WebsiteRedesign />} />
            <Route path="/conversion-focused-web-design" element={<ConversionWebDesign />} />
            <Route path="/shopify-alternatives" element={<ShopifyAlternatives />} />
            
            <Route path="/how-much-does-a-custom-website-cost" element={<CustomCostArticle />} />
            <Route path="/custom-website-vs-shopify" element={<CustomVsShopifyArticle />} />
            <Route path="/when-to-redesign-your-website" element={<RedesignArticle />} />
            <Route path="/why-websites-fail-to-convert" element={<WhyFailsArticle />} />

            <Route path="/website-development" element={<WebsiteDev />} />
            <Route path="/website-design" element={<WebsiteDesign />} />
            <Route path="/landing-page-development" element={<LandingPageDev />} />
            <Route path="/ecommerce-development" element={<EcommerceDev />} />
            <Route path="/web-application-development" element={<WebAppDev />} />
            <Route path="/ai-automation" element={<AIAutomation />} />
            <Route path="/lms-development" element={<LmsDev />} />

            <Route path="/website-development-mumbai" element={<WebsiteDevMumbai />} />

            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/fly-with-ranjita" element={<FlyWithRanjita />} />
            
            <Route path="/blog" element={<Blog />} />

            <Route path="/website-cost-india" element={<WebCostArticle />} />
            <Route path="/website-vs-landing-page" element={<WebVsLandingArticle />} />
            <Route path="/seo-friendly-website" element={<SeoFriendlyWebsite />} />

            <Route path="/services" element={<ServicesPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms-and-conditions" element={<Terms />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </Suspense>
          <FAB />
        </UIProvider>
      </RegionProvider>
      </BrowserRouter>
      <Analytics />
      <SpeedInsights />
      <Toaster />
    </div>
  );
}

export default App;
