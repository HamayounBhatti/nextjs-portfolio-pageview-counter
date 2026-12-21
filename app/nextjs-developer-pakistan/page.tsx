import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Next.js Developer in Pakistan",
  description:
    "Hamayoun Bhatti builds fast Next.js and React web applications from Lahore, Pakistan — dashboards, portals and SEO-ready marketing sites.",
  alternates: {
    canonical: "/nextjs-developer-pakistan",
  },
  openGraph: {
    title: "Next.js Developer in Pakistan | Hamayoun Bhatti",
    description:
      "Hamayoun Bhatti builds fast Next.js and React web applications from Lahore, Pakistan — dashboards, portals and SEO-ready marketing sites.",
    url: "https://hamayounbhatti.vercel.app/nextjs-developer-pakistan",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
  },
  twitter: {
    title: "Next.js Developer in Pakistan | Hamayoun Bhatti",
    description:
      "Hamayoun Bhatti builds fast Next.js and React web applications from Lahore, Pakistan — dashboards, portals and SEO-ready marketing sites.",
    card: "summary_large_image",
      images: ["/twitter-image"],
  },
};

const services = [
  {
    title: "Dashboards & Portals",
    description:
      "Next.js dashboards and customer portals that load fast and stay responsive with real data — invoice tracking, claim workflows and reporting screens built with React and TypeScript.",
  },
  {
    title: "SEO-Ready Websites",
    description:
      "Marketing and portfolio websites with server-rendered pages, structured metadata, sitemaps and schema, so search engines can index every page properly from launch.",
  },
  {
    title: "Laravel + Next.js Full-Stack Apps",
    description:
      "Complete applications where a Laravel REST API powers a Next.js frontend — one codebase for the interface, one for the business logic, connected cleanly.",
  },
  {
    title: "Performance & Deployment",
    description:
      "Image optimisation, code splitting and Vercel deployment configured properly, so pages stay quick on mobile connections and updates ship without downtime.",
  },
];

const faqs = [
  {
    question: "Why build with Next.js instead of plain React?",
    answer:
      "Next.js renders pages on the server, which makes them load faster and lets search engines read the full content of every page. For business websites, portals and dashboards that need to be found on Google, that server rendering plus built-in routing, image optimisation and metadata handling makes Next.js the practical choice.",
  },
  {
    question: "Do you build the backend as well?",
    answer:
      "Yes. My full-stack work pairs Next.js frontends with Laravel backends and MySQL databases through REST APIs, so one developer handles the complete application — interface, business logic and data.",
  },
  {
    question: "Which technologies do you use with Next.js?",
    answer:
      "TypeScript for type-safe code, React for components, and Tailwind CSS for styling. This portfolio is built with exactly that stack and deployed on Vercel, and my frontend contribution to the Asaan FBR invoicing platform used the same approach to interfaces.",
  },
  {
    question: "Where are you based, and how do we start a project?",
    answer:
      "I am based in Lahore, Pakistan (PKT, UTC+5) and work as a Software Engineer / Team Lead at XConsol. Project enquiries can be sent through the contact page, LinkedIn or WhatsApp, starting with a short description of what you want to build.",
  },
];

const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export default function NextjsDeveloperPage() {
  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Next.js Developer in Pakistan
          </h1>
          <p className="mt-6 leading-8 text-zinc-400">
            I&apos;m Hamayoun Bhatti, a Next.js developer based in Lahore,
            Pakistan. I build fast, modern web applications with Next.js,
            React and TypeScript — dashboards, business portals and websites
            that need to be found on Google. This portfolio is itself a
            Next.js application, and my frontend work includes the Asaan FBR
            digital invoicing platform, where I built responsive interfaces
            for real-time invoice tracking.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            Next.js is my frontend framework of choice because it solves the
            two problems business websites actually face: speed and
            visibility. Server-rendered pages load quickly and give search
            engines complete content to index, while React components keep
            complex interfaces — forms, tables, workflows — manageable as
            they grow. Combined with TypeScript and Tailwind CSS, the result
            is a frontend that is quick for users and straightforward to
            maintain.
          </p>
        </div>

        <div className="w-full h-px bg-zinc-800" />

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            Next.js services
          </h2>
          <div className="grid grid-cols-1 gap-8 mx-auto mt-8 lg:grid-cols-2">
            {services.map((service) => (
              <Card key={service.title}>
                <article className="relative w-full h-full p-4 md:p-8">
                  <h3 className="text-xl font-bold text-zinc-100 group-hover:text-white font-display">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 duration-150 text-zinc-400 group-hover:text-zinc-300">
                    {service.description}
                  </p>
                </article>
              </Card>
            ))}
          </div>
        </section>

        <div className="w-full h-px bg-zinc-800" />

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            Next.js projects
          </h2>
          <p className="mt-4 leading-8 text-zinc-400">
            The clearest example is this website. My{" "}
            <Link
              href="/projects/my-portfolio"
              className="underline duration-500 hover:text-zinc-200"
            >
              portfolio
            </Link>{" "}
            is a Next.js and TypeScript application with server-rendered
            pages, structured metadata, a sitemap and schema markup — the
            same SEO foundation I build into client websites so their pages
            are indexed correctly from the start.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            On the product side, I contributed to the frontend of{" "}
            <Link
              href="/projects/asaan-fbr"
              className="underline duration-500 hover:text-zinc-200"
            >
              Asaan FBR
            </Link>
            , a PRAL-integrated invoicing platform, focusing on a
            user-friendly interface, smooth navigation and responsive layouts
            for real-time invoice tracking and compliance management. Where a
            Next.js frontend needs a backend, I build it in{" "}
            <Link
              href="/laravel-developer-lahore"
              className="underline duration-500 hover:text-zinc-200"
            >
              Laravel
            </Link>{" "}
            and connect the two through REST APIs.
          </p>
        </section>

        <div className="w-full h-px bg-zinc-800" />

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            How I work
          </h2>
          <div className="mt-6 space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                1. Discovery
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                We define the pages, the users and the data the application
                needs, and decide which parts must be indexed by search
                engines and which belong behind a login.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">2. Build</h3>
              <p className="mt-2 leading-7 text-zinc-400">
                I build the application with Next.js, React and TypeScript,
                with metadata, canonicals and structured data included from
                the beginning rather than added at the end.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                3. Deploy
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                The site is deployed on Vercel with image optimisation and
                caching configured, and every route is checked live before
                handover.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                4. Support
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                After launch, new pages and features are added on the same
                foundation, keeping performance and SEO structure intact as
                the site grows.
              </p>
            </div>
          </div>
        </section>

        <div className="w-full h-px bg-zinc-800" />

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            Frequently asked questions
          </h2>
          <div className="mt-8 space-y-8">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <h3 className="text-lg font-semibold text-zinc-100">
                  {faq.question}
                </h3>
                <p className="mt-2 leading-7 text-zinc-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <div className="w-full h-px bg-zinc-800" />

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            Discuss a Next.js project
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">
            If you are planning a Next.js website, dashboard or portal, send
            a short description of the project through the contact page and
            we can talk through the right approach.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 mt-6 text-sm font-medium text-black bg-white rounded hover:bg-zinc-700 hover:text-white transition"
          >
            Contact Hamayoun Bhatti
          </Link>
        </section>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <Chatbot />
    </div>
  );
}
