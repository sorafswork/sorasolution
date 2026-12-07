import { useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronDown,
  Compass,
  FileSearch,
  Globe2,
  Layers3,
  LineChart,
  MapPin,
  MousePointer2,
  Search,
  Settings2,
  Sparkles,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import keywordResearchImage from "@/assets/seo/keyword-research.jpg";
import localListingImage from "@/assets/seo/local-listing.jpg";
import onPageChecklistImage from "@/assets/seo/on-page-checklist.jpg";
import technicalCrawlImage from "@/assets/seo/technical-crawl.jpg";
import { runSeoReview } from "@/lib/seo-review.functions";
import type { SeoReview } from "@/lib/seo-review.types";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/seo")({
  head: () =>
    pageSeo({
      path: "/seo",
      title: "SEO Services — SoRa Innovative Solution",
      description:
        "Improve your search visibility and reach relevant customers with considered SEO services from SoRa Innovative Solution, Tamil Nadu.",
    }),
  component: SeoExperience,
});

const sections = [
  ["overview", "Overview"],
  ["search-flow", "Discovery"],
  ["references", "Examples"],
  ["gain", "What You Gain"],
  ["services", "Services"],
  ["process", "Process"],
  ["copy-review", "Copy Review"],
  ["visibility", "Visibility"],
  ["reporting", "Reporting"],
  ["faq", "FAQ"],
  ["seo-contact", "Contact"],
] as const;

const serviceItems = [
  { Icon: Target, title: "Keyword Research", desc: "Understand the words and questions your customers use to find solutions." },
  { Icon: FileSearch, title: "On-Page SEO", desc: "Make each page clearer for visitors and easier for search engines to understand." },
  { Icon: Settings2, title: "Technical SEO", desc: "Address crawlability, site structure, performance and technical foundations." },
  { Icon: MapPin, title: "Local SEO", desc: "Strengthen local discovery for the areas and communities you serve." },
  { Icon: Layers3, title: "Content SEO", desc: "Shape useful content around real search intent and business expertise." },
  { Icon: Search, title: "Google Search Console", desc: "Review search appearance, indexing signals and opportunities from your site." },
  { Icon: Activity, title: "Analytics", desc: "Connect search activity with meaningful visits and customer journeys." },
  { Icon: BarChart3, title: "SEO Reporting", desc: "See progress and priorities through clear, useful reporting." },
];

const gains = [
  "More visibility",
  "Relevant traffic",
  "Local discoverability",
  "More opportunities",
  "Long-term organic growth",
];

const processSteps = [
  ["AUDIT", "Understand the current website."],
  ["RESEARCH", "Find relevant search opportunities."],
  ["OPTIMIZE", "Improve technical and on-page elements."],
  ["CONTENT", "Build useful search-focused content."],
  ["MONITOR", "Track visibility and performance."],
  ["IMPROVE", "Continuously refine the strategy."],
];

const references = [
  {
    title: "Keyword research",
    address: "Reference / Search opportunities",
    image: keywordResearchImage,
    alt: "Illustrative keyword research table with example search topics, volume fields, difficulty and intent.",
    caption: "A sample view of keyword themes and search intent.",
  },
  {
    title: "On-page checklist",
    address: "Reference / Page review",
    image: onPageChecklistImage,
    alt: "Illustrative on-page checklist beside a page preview, showing title, description, heading and image text fields.",
    caption: "A sample way to review page titles, content and accessibility.",
  },
  {
    title: "Technical crawl",
    address: "Reference / Site health",
    image: technicalCrawlImage,
    alt: "Illustrative technical crawl report with URL, response status and page timing columns.",
    caption: "A sample crawl layout; the displayed figures are not client results.",
  },
  {
    title: "Local discovery",
    address: "Reference / Local presence",
    image: localListingImage,
    alt: "Illustrative local business profile and map view with generic business information.",
    caption: "A sample local listing layout; business details are illustrative.",
  },
];

const faqs = [
  ["What is SEO?", "Search engine optimization improves how clearly a website serves visitors and how easily search engines can discover and understand its pages."],
  ["How long does SEO take?", "SEO is an ongoing process. Timing varies with your website, competition, current visibility and the work required; meaningful changes are rarely immediate."],
  ["What is Local SEO?", "Local SEO helps businesses become more discoverable in location-related searches by improving relevant website and local business information."],
  ["Can SEO help small businesses?", "Yes. A focused strategy can help small businesses make their expertise, services and service areas easier to find online."],
  ["How do you measure SEO?", "We review relevant indicators such as clicks, impressions, search queries, landing pages and the quality of resulting enquiries."],
  ["Do you guarantee Google rankings?", "No. Search rankings are controlled by search engines and can change. We focus on clear, sustainable improvements and transparent reporting, never guaranteed positions."],
];

type BrowserMockupProps = {
  label: string;
  address: string;
  caption?: string;
  image?: string;
  imageAlt?: string;
  dashboard?: boolean;
};

/** Reusable, accessible frame for real supplied screenshots and clearly marked visual references. */
function BrowserMockup({ label, address, caption, image, imageAlt, dashboard = false }: BrowserMockupProps) {
  return (
    <figure className="seo-browser-wrap">
      <div className="seo-browser" role="group" aria-label={label}>
        <div className="seo-browser-bar" aria-hidden="true">
          <span className="seo-browser-dots"><i /><i /><i /></span>
          <span className="seo-browser-address"><Search aria-hidden="true" />{address}</span>
          <span className="seo-browser-menu">•••</span>
        </div>
        {image ? (
          <img className="seo-reference-image" src={image} alt={imageAlt ?? ""} width={1408} height={912} loading="lazy" decoding="async" />
        ) : dashboard ? (
          <div className="seo-dashboard" aria-label="Dashboard values await real site data">
            <div className="seo-dashboard-tabs" aria-hidden="true"><span>Overview</span><span>Performance</span><span>Pages</span></div>
            <div className="seo-metric-grid">
              {["Organic Traffic", "Clicks", "Impressions", "CTR", "Keywords", "Pages"].map((metric) => (
                <div className="seo-metric" key={metric}><span>{metric}</span><strong>--</strong><small>Awaiting real data</small></div>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

function SectionHeading({ eyebrow, children, body }: { eyebrow: string; children: ReactNode; body?: string }) {
  return (
    <div className="seo-section-heading">
      <span className="seo-eyebrow">{eyebrow}</span>
      <h2>{children}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

function RecommendationResults({ review }: { review: SeoReview }) {
  return (
    <section className="seo-review-results" aria-label="SEO copy review results" aria-live="polite">
      <div className="seo-review-summary">
        <span className="seo-result-label"><Check aria-hidden="true" /> Review ready</span>
        <h3>Overall read</h3>
        <p>{review.overallSummary}</p>
      </div>
      <div className="seo-quick-wins">
        <h3>Quick wins</h3>
        <ul>{review.quickWins.map((item, index) => <li key={`${index}-${item}`}><span>0{index + 1}</span>{item}</li>)}</ul>
      </div>
      <div className="seo-recommendations">
        <h3>Actionable recommendations</h3>
        <ol>
          {review.recommendations.map((item, index) => (
            <li className="seo-recommendation" key={`${item.area}-${index}`}>
              <div className="seo-recommendation-heading">
                <span>0{index + 1} · {item.area}</span>
                <span className={`seo-result-severity seo-result-severity-${item.severity}`}>{item.severity} priority</span>
              </div>
              <p><strong>Opportunity</strong>{item.issue}</p>
              <p><strong>What to change</strong>{item.recommendation}</p>
              <p><strong>Example</strong>{item.example}</p>
            </li>
          ))}
        </ol>
      </div>
      <p className="seo-review-disclaimer">Suggestions are AI-generated starting points. Check them against your actual business details before publishing.</p>
    </section>
  );
}

function SeoExperience() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [copyText, setCopyText] = useState("");
  const [pageUrl, setPageUrl] = useState("");
  const [review, setReview] = useState<SeoReview | null>(null);
  const [reviewError, setReviewError] = useState<string | null>(null);
  const [isReviewing, setIsReviewing] = useState(false);
  const reviewCopy = useServerFn(runSeoReview);

  const handleReviewSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const copy = copyText.trim();
    if (copy.length < 80) {
      setReviewError("Please paste at least 80 characters so the review has enough context.");
      return;
    }

    setReviewError(null);
    setReview(null);
    setIsReviewing(true);
    try {
      const response = await reviewCopy({ data: { copy, pageUrl: pageUrl.trim() || null } });
      if (response.ok) {
        setReview(response.review);
      } else {
        setReviewError(response.error);
      }
    } catch {
      setReviewError("The review could not be completed right now. Please try again in a moment.");
    } finally {
      setIsReviewing(false);
    }
  };

  return (
    <main className="seo-experience">
      <section id="overview" className="seo-hero">
        <div className="seo-container seo-hero-layout">
          <div className="seo-hero-content">
            <span className="seo-kicker">SEO · SEARCH · DISCOVERY</span>
            <h1>Get found.<span>Get chosen.</span></h1>
            <p className="seo-hero-copy">Help the right people find your business with a clear, practical search strategy built around useful content and stronger foundations.</p>
            <div className="seo-actions">
              <Button asChild className="seo-button"><Link to="/contact">Get your SEO audit <ArrowUpRight aria-hidden="true" /></Link></Button>
              <Button asChild variant="outline" className="seo-button seo-button-secondary"><a href="#search-flow">Explore SEO <ArrowDown aria-hidden="true" /></a></Button>
            </div>
            <p className="seo-service-area">For businesses in Chennai, Coimbatore, Trichy and across Tamil Nadu.</p>
          </div>
          <div className="seo-hero-path" aria-label="Search leads to discovery, visibility and growth">
            <span><Search aria-hidden="true" /> Search</span><ArrowRight aria-hidden="true" />
            <span><Globe2 aria-hidden="true" /> Discovery</span><ArrowRight aria-hidden="true" />
            <span><LineChart aria-hidden="true" /> Visibility</span><ArrowRight aria-hidden="true" />
            <span><MousePointer2 aria-hidden="true" /> Growth</span>
          </div>
        </div>
        <a href="#search-flow" className="seo-scroll-cue" aria-label="Scroll to explore SEO"><span>Explore the page</span><ArrowDown aria-hidden="true" /></a>
      </section>

      <nav className="seo-subnav" aria-label="SEO page sections">
        <div className="seo-subnav-inner">
          <a className="seo-subnav-brand" href="#overview">SoRa SEO</a>
          {sections.slice(1).map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
        </div>
      </nav>

      <section id="search-flow" className="seo-section">
        <div className="seo-container">
          <SectionHeading eyebrow="The discovery path" body="A clear path connects the question someone asks with the business ready to help.">Search becomes discovery</SectionHeading>
          <div className="seo-search-panel">
            <div className="seo-searchbar"><Search aria-hidden="true" /><span>website development company in Tamil Nadu</span><span className="seo-search-label">Example query</span></div>
          </div>
          <div className="seo-flow" aria-label="Search to enquiry: Search, Discovery, Visibility, Traffic, Enquiry">
            {["Search", "Discovery", "Visibility", "Traffic", "Enquiry"].map((step, index) => <div className="seo-flow-step" key={step}>{index > 0 && <ArrowRight aria-hidden="true" />}<span>{step}</span></div>)}
          </div>
        </div>
      </section>

      <section id="references" className="seo-section seo-section-tint">
        <div className="seo-container">
          <SectionHeading eyebrow="Visual references" body="A visual guide to the kinds of checks and reports used across an SEO engagement.">What SEO work can look like</SectionHeading>
          <p className="seo-reference-note">These are illustrative screen references. Names, places and figures shown are sample content, not SoRa or client results.</p>
          <div className="seo-reference-grid">
            {references.map((reference) => (
              <article className="seo-reference" key={reference.title}>
                <h3>{reference.title}</h3>
                <BrowserMockup label={`${reference.title} illustrative screenshot reference`} address={reference.address} image={reference.image} imageAlt={reference.alt} caption={reference.caption} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="gain" className="seo-section">
        <div className="seo-container">
          <SectionHeading eyebrow="A stronger search presence" body="Organic search can support sustainable discovery by helping the right people find useful answers and services.">What SEO can help you gain</SectionHeading>
          <div className="seo-gains">{gains.map((gain, index) => <article className="seo-gain" key={gain}><span>0{index + 1}</span><strong>{gain}</strong><ArrowUpRight aria-hidden="true" /></article>)}</div>
        </div>
      </section>

      <section id="services" className="seo-section seo-section-tint">
        <div className="seo-container">
          <SectionHeading eyebrow="The SEO system" body="A considered set of practices, matched to your website and the people you want to reach.">The SEO system</SectionHeading>
          <div className="seo-service-grid">{serviceItems.map(({ Icon, title, desc }, index) => <article className="seo-service" key={title}><div className="seo-service-top"><span>0{index + 1}</span><Icon aria-hidden="true" /></div><h3>{title}</h3><p>{desc}</p></article>)}</div>
        </div>
      </section>

      <section id="process" className="seo-section">
        <div className="seo-container">
          <SectionHeading eyebrow="A clear, continuous cycle" body="Each stage informs the next, with priorities shaped by your goals and real performance data.">SEO process</SectionHeading>
          <ol className="seo-timeline">{processSteps.map(([title, description], index) => <li className="seo-time-step" key={title}><span className="seo-time-dot" aria-hidden="true" /><strong>0{index + 1} — {title}</strong><p>{description}</p></li>)}</ol>
        </div>
      </section>

      <section id="copy-review" className="seo-section seo-section-tint">
        <div className="seo-container seo-review-layout">
          <div className="seo-review-intro">
            <span className="seo-eyebrow"><Sparkles aria-hidden="true" /> AI copy review</span>
            <h2>Make your page copy clearer for search.</h2>
            <p>Paste one page of website copy for practical recommendations on titles, content, structure, local relevance and calls to action.</p>
            <p className="seo-review-privacy">The review is generated when you submit and is not saved by this page.</p>
          </div>
          <div className="seo-review-tool">
            <form className="seo-review-form" onSubmit={handleReviewSubmit}>
              <div className="seo-field">
                <Label htmlFor="seo-page-url">Page address <span>Optional</span></Label>
                <Input id="seo-page-url" type="url" maxLength={300} placeholder="https://example.com/page" value={pageUrl} onChange={(event) => setPageUrl(event.target.value)} />
              </div>
              <div className="seo-field">
                <Label htmlFor="seo-copy">Page copy</Label>
                <Textarea id="seo-copy" required minLength={80} maxLength={12000} rows={8} placeholder="Paste the text from one page of your website…" value={copyText} onChange={(event) => setCopyText(event.target.value)} aria-describedby="seo-copy-help" />
                <div id="seo-copy-help" className="seo-copy-help"><span>At least 80 characters</span><span>{copyText.length.toLocaleString()} / 12,000</span></div>
              </div>
              {reviewError && <p className="seo-review-error" role="alert">{reviewError}</p>}
              <Button type="submit" className="seo-button seo-review-submit" disabled={isReviewing}>
                {isReviewing ? "Reviewing copy…" : "Review my copy"}<ArrowUpRight aria-hidden="true" />
              </Button>
            </form>
            {review && <RecommendationResults review={review} />}
          </div>
        </div>
      </section>

      <section id="visibility" className="seo-section">
        <div className="seo-container">
          <SectionHeading eyebrow="A concept, not a ranking claim" body="SEO is an ongoing journey from less discoverable to better prepared for relevant searches.">From invisible to discoverable</SectionHeading>
          <div className="seo-before-after">
            <div className="seo-visibility-panel"><span className="seo-visibility-label">CURRENT VISIBILITY</span><span className="seo-visibility-symbol"><Search aria-hidden="true" /></span><strong>Start with what exists.</strong></div>
            <div className="seo-visibility-panel"><span className="seo-visibility-label">OPTIMIZED VISIBILITY</span><span className="seo-visibility-symbol"><Compass aria-hidden="true" /></span><strong>Make the next step clearer.</strong></div>
          </div>
          <p className="seo-concept-note">Conceptual illustration only — actual search results vary and are never guaranteed.</p>
        </div>
      </section>

      <section className="seo-section seo-section-tint">
        <div className="seo-container">
          <SectionHeading eyebrow="Connected opportunities" body="The pieces work together to connect a useful search with a clear next step.">A search opportunity map</SectionHeading>
          <div className="seo-opportunity">{[
            { Icon: Search, label: "Search" },
            { Icon: Globe2, label: "Website" },
            { Icon: Layers3, label: "Content" },
            { Icon: MapPin, label: "Local" },
            { Icon: LineChart, label: "Visibility" },
            { Icon: MousePointer2, label: "Enquiry" },
          ].map(({ Icon, label }, index) => <div className="seo-opportunity-step" key={label}><Icon aria-hidden="true" /><span>{label}</span>{index < 5 && <ArrowRight className="seo-opportunity-arrow" aria-hidden="true" />}</div>)}</div>
        </div>
      </section>

      <section id="reporting" className="seo-section">
        <div className="seo-container seo-console-layout">
          <div>
            <SectionHeading eyebrow="Measure what matters" body="Use real Search Console data to understand where discovery is happening and what to improve next.">Clear reporting. Better decisions.</SectionHeading>
            <ul className="seo-metric-list">{["Clicks", "Impressions", "CTR", "Search queries", "Top pages"].map((metric) => <li key={metric}><span>{metric}</span><span>--</span></li>)}</ul>
            <p className="seo-concept-note">Values remain blank until real site data is connected.</p>
          </div>
          <BrowserMockup label="SEO dashboard layout with blank values awaiting real site data" address="Reports / Search performance" dashboard caption="A simple reporting view, populated with your real data when available." />
        </div>
      </section>

      <section id="faq" className="seo-section seo-section-tint">
        <div className="seo-container">
          <SectionHeading eyebrow="Straight answers" body="A few things worth knowing before starting an SEO journey.">SEO FAQ</SectionHeading>
          <div className="seo-faq-list">{faqs.map(([question, answer], index) => <div className="seo-faq-item" key={question}><Button type="button" variant="ghost" className="seo-faq-trigger" aria-expanded={activeFaq === index} aria-controls={`seo-faq-${index}`} onClick={() => setActiveFaq(activeFaq === index ? null : index)}>{question}<ChevronDown aria-hidden="true" /></Button>{activeFaq === index && <div id={`seo-faq-${index}`} className="seo-faq-answer">{answer}</div>}</div>)}</div>
        </div>
      </section>

      <section id="seo-contact" className="seo-final-cta">
        <div className="seo-container">
          <span className="seo-eyebrow"><Sparkles aria-hidden="true" /> SoRa Innovative Solution</span>
          <h2>Ready to be found?</h2>
          <p>Let’s build a search strategy around your business.</p>
          <div className="seo-actions"><Button asChild className="seo-button"><Link to="/contact">Start your SEO journey <ArrowUpRight aria-hidden="true" /></Link></Button><Button asChild variant="outline" className="seo-button seo-button-secondary"><Link to="/contact">Talk to SoRa <Check aria-hidden="true" /></Link></Button></div>
        </div>
      </section>
    </main>
  );
}