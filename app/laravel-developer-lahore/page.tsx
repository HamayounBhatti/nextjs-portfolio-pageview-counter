import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Laravel Developer in Lahore, Pakistan",
  description:
    "Hire Hamayoun Bhatti, a Laravel developer in Lahore, Pakistan, for SaaS backends, REST APIs, admin panels and FBR e-invoicing integrations.",
  alternates: {
    canonical: "/laravel-developer-lahore",
  },
  openGraph: {
    title: "Laravel Developer in Lahore, Pakistan | Hamayoun Bhatti",
    description:
      "Hire Hamayoun Bhatti, a Laravel developer in Lahore, Pakistan, for SaaS backends, REST APIs, admin panels and FBR e-invoicing integrations.",
    url: "https://hamayounbhatti.vercel.app/laravel-developer-lahore",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
  },
  twitter: {
    title: "Laravel Developer in Lahore, Pakistan | Hamayoun Bhatti",
    description:
      "Hire Hamayoun Bhatti, a Laravel developer in Lahore, Pakistan, for SaaS backends, REST APIs, admin panels and FBR e-invoicing integrations.",
    card: "summary_large_image",
      images: ["/twitter-image"],
  },
};

const services = [
  {
    title: "SaaS & Business Backends",
    description:
      "Laravel applications that run real business workflows: user roles and permissions, structured data models, and admin areas that operations teams can use every day without workarounds.",
  },
  {
    title: "REST API Development",
    description:
      "Clean, documented REST APIs that power Next.js and React frontends, mobile clients and third-party integrations — designed so the frontend team can build against them with confidence.",
  },
  {
    title: "Admin Panels & Portals",
    description:
      "Internal tools and customer portals with complete CRUD operations, reporting screens and role-based access control, built on Laravel with Bootstrap or Tailwind interfaces.",
  },
  {
    title: "FBR & Third-Party Integrations",
    description:
      "Integration work that connects Laravel systems to external services, including FBR digital invoicing through PRAL, so compliance data flows from the system your team already uses.",
  },
];

const faqs = [
  {
    question: "What does a Laravel developer build?",
    answer:
      "A Laravel developer builds the server side of web applications: databases, business logic, user accounts and permissions, REST APIs and admin panels. Laravel is a PHP framework widely used for SaaS products, portals and internal business systems because it handles these foundations in a structured, maintainable way.",
  },
  {
    question: "Which database do you use with Laravel?",
    answer:
      "My production Laravel work uses MySQL, with schema design focused on the relationships and reporting queries the business actually needs. JobSkills and the UrbanSole Claim Utility both run on Laravel with MySQL.",
  },
  {
    question: "Can a Laravel backend power a Next.js frontend?",
    answer:
      "Yes. Laravel exposes REST APIs that a Next.js or React frontend consumes, which is how I structure full-stack projects: Laravel and MySQL handle data and business rules, while Next.js delivers the fast, SEO-ready interface.",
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

export default function LaravelDeveloperPage() {
  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Laravel Developer in Lahore, Pakistan
          </h1>
          <p className="mt-6 leading-8 text-zinc-400">
            I&apos;m Hamayoun Bhatti, a Laravel developer based in Lahore,
            Pakistan. I have been building web applications since 2021 —
            first as a Laravel Developer at BF-Tech, where I worked on the
            JobSkills job portal, and now as a Software Engineer / Team Lead
            at XConsol, building ERP and business software for Pakistani
            companies. Laravel is the backbone of that work: it powers the
            databases, business rules and APIs behind the systems my clients
            and teams rely on daily.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            Businesses choose Laravel when they need a backend that is
            structured, secure and ready to grow: user accounts with roles and
            permissions, reporting, integrations and APIs all come with mature
            patterns in the framework. My job as a Laravel developer is to
            turn a business process — hiring, claims handling, invoicing,
            operations — into software that follows that process faithfully
            and stays easy to maintain as requirements change.
          </p>
        </div>

        <div className="w-full h-px bg-zinc-800" />

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            Laravel services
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
            Laravel projects
          </h2>
          <p className="mt-4 leading-8 text-zinc-400">
            Two projects show the range of my Laravel work.{" "}
            <Link
              href="/projects/jobskills"
              className="underline duration-500 hover:text-zinc-200"
            >
              JobSkills
            </Link>{" "}
            is a job portal for the Saudi market, connecting job seekers with
            employers through listings, employer packages and recruitment
            resources — a two-sided platform where the backend has to serve
            both audiences cleanly. The{" "}
            <Link
              href="/projects/urbansole-claim-utility"
              className="underline duration-500 hover:text-zinc-200"
            >
              UrbanSole Claim Utility
            </Link>{" "}
            is an internal claim management system with role-based access
            control, QA review workflows and settlement reporting. One is a
            public marketplace, the other an operations tool; both depend on
            the same Laravel strengths — structured data, permissions and
            reporting that teams can trust.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            Where a project also needs a modern frontend, I pair Laravel with
            Next.js through REST APIs, and where it touches invoicing
            compliance, I handle the{" "}
            <Link
              href="/fbr-e-invoicing-developer"
              className="underline duration-500 hover:text-zinc-200"
            >
              FBR e-invoicing integration
            </Link>{" "}
            as part of the same system.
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
                We map the business process first: the users, the roles, the
                data and the reports that matter. Most Laravel projects fail
                on unclear workflows, not on code, so this step decides the
                shape of everything after it.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">2. Build</h3>
              <p className="mt-2 leading-7 text-zinc-400">
                I build the application in Laravel with MySQL, structuring
                models, permissions and APIs so the system stays maintainable.
                Progress is visible throughout, with working screens rather
                than promises.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                3. Deploy
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                The application is deployed with its database, environment
                configuration and access controls in place, and checked
                against the workflows agreed in discovery.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                4. Support
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                After launch, the system is maintained and extended as the
                business grows — new reports, new integrations and new roles
                added without rebuilding what already works.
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
            Discuss a Laravel project
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">
            If you are planning a Laravel backend, a REST API or an internal
            business system, send a short description of the project through
            the contact page and we can talk through the right approach.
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
