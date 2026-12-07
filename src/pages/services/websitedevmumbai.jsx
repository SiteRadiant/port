import React from 'react';
import SEO from '../../components/SEO';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import CTA from '../../components/CTA';
import { StructuredData } from '../../components/StructuredData';

export default function WebsiteDevMumbai() {
  const schema = {
    "name": "Website Development Services in Mumbai, Navi Mumbai & Thane",
    "description": "Premium website development services in Mumbai, Navi Mumbai, and Thane, Maharashtra. Fast, responsive, and SEO-optimized business websites.",
    "areaServed": [
      { "@type": "City", "name": "Mumbai" },
      { "@type": "City", "name": "Navi Mumbai" },
      { "@type": "City", "name": "Thane" },
      { "@type": "Country", "name": "India" },
      { "@type": "Country", "name": "United States" },
      { "@type": "Country", "name": "United Kingdom" },
      { "@type": "Country", "name": "United Arab Emirates" },
      { "@type": "Country", "name": "Singapore" },
      { "@type": "Country", "name": "Canada" },
      { "@type": "Country", "name": "Australia" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Which areas in Mumbai and internationally do you serve?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "SiteRadiant is based in Mumbai and serves businesses across Mumbai, Navi Mumbai (Vashi, Belapur, Kharghar), and Thane, as well as international clients in the US, UK, UAE, Singapore, Canada, and Australia."
        }
      },
      {
        "@type": "Question",
        "name": "How much do website development services in Mumbai cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Custom business websites and high-converting landing pages start at ₹7,999, with timelines typically ranging from 2 to 4 weeks depending on scope and integrations."
        }
      },
      {
        "@type": "Question",
        "name": "Why choose a website development company in Mumbai & Navi Mumbai?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Choosing a local website development company in Mumbai & Navi Mumbai gives you direct collaboration, faster turnaround, and local market SEO expertise. SiteRadiant works closely with businesses across Kalwa, Thane, Navi Mumbai (Vashi, Belapur, Kharghar), and Mumbai neighborhoods (Andheri, BKC, South Mumbai) to build high-converting websites."
        }
      },
      {
        "@type": "Question",
        "name": "Do you build SEO-friendly websites for local Mumbai businesses?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Every website is engineered with clean React architecture, fast Core Web Vitals, mobile-first UX, and local schema markup to rank for Mumbai, Navi Mumbai, and Thane searches."
        }
      }
    ]
  };

  return (
    <div className="min-h-screen bg-[#0a0a0b] text-white">
      <SEO 
        title="Website Development Agency & Services in Mumbai | SiteRadiant" 
        description="SiteRadiant is a leading website development company in Mumbai, India. We build high-performance business websites, e-commerce stores, and custom software." 
        path="/website-development-mumbai" 
      />
      <StructuredData type="Service" data={schema} />
      <StructuredData type="FAQ" data={faqSchema} />
      <Navbar />
      
      <main className="pt-32 pb-16 max-w-4xl mx-auto px-6">
        <div className="mb-12">
          <span className="eyebrow mb-3 block">Local Expertise — Mumbai</span>
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight gradient-text">Website Development Company in Mumbai</h1>
          <p className="text-xl text-zinc-400 leading-relaxed">
            SiteRadiant partners with ambitious brands across Mumbai to craft high-converting, lightning-fast digital solutions. From local startups to established industrial houses, we deliver custom web engineering.
          </p>
        </div>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Website Development Services in Mumbai & Worldwide</h2>
          <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
            <p className="text-zinc-300 leading-relaxed text-lg">
              Mumbai’s competitive business ecosystem demands a fast, robust, and highly-visible digital presence. Whether you are searching for website development near you in South Mumbai, BKC, Andheri, Navi Mumbai (Vashi, Belapur, Kharghar), and Thane—or partnering with us from the US, UK, UAE, Singapore, Canada, or Australia—we make sure your business does not lose valuable leads to slow page load speeds or poor mobile layout rendering. We design and build with semantic structures that maximize local and international search engine rankings.
            </p>
          </div>
        </section>

        <section className="mb-16 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Why Choose SiteRadiant in Mumbai?</h2>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-300">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span><strong>Fast Turnaround</strong> — We launch custom websites and landing pages in 2 to 4 weeks.</span>
              </li>
              <li className="flex gap-3 text-zinc-300">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span><strong>No Template Bloat</strong> — Built from scratch with React and modern layouts for optimal UX.</span>
              </li>
              <li className="flex gap-3 text-zinc-300">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span><strong>Local Market Optimization</strong> — Custom localized technical SEO architecture that targets Maharashtra and PAN-India audiences.</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-6">Services Offered</h2>
            <ul className="space-y-4">
              <li className="flex gap-3 text-zinc-300">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span>Custom Corporate Websites & Portals</span>
              </li>
              <li className="flex gap-3 text-zinc-300">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span>High-Converting Performance Marketing Landing Pages</span>
              </li>
              <li className="flex gap-3 text-zinc-300">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                <span>Multi-currency E-Commerce Storefronts</span>
              </li>
            </ul>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-8">Our Collaborative Approach</h2>
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 text-white">Discovery & Alignment</h3>
              <p className="text-zinc-400">We align on visual requirements, backend infrastructure needs, and API dependencies to build a concrete roadmap.</p>
            </div>
            <div className="bg-white/5 border border-white/10 rounded-xl p-6">
              <h3 className="text-xl font-bold mb-2 text-white">Agile Sprints & Demos</h3>
              <p className="text-zinc-400">We work in scheduled iterations, providing staging links so you can view design progress and provide immediate inputs.</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqSchema.mainEntity.map((faq, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <h3 className="text-lg font-bold text-white mb-2">{faq.name}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      
      <CTA />
      <Footer />
    </div>
  );
}
