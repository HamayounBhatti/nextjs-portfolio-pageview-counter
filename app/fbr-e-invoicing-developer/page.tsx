import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "FBR E-Invoicing Developer in Pakistan",
  description:
    "FBR digital invoicing and PRAL integration development by Hamayoun Bhatti, Lahore — Laravel and Next.js systems for Pakistani businesses.",
  alternates: {
    canonical: "/fbr-e-invoicing-developer",
  },
  openGraph: {
    title: "FBR E-Invoicing Developer in Pakistan | Hamayoun Bhatti",
    description:
      "FBR digital invoicing and PRAL integration development by Hamayoun Bhatti, Lahore — Laravel and Next.js systems for Pakistani businesses.",
    url: "https://hamayounbhatti.vercel.app/fbr-e-invoicing-developer",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
  },
  twitter: {
    title: "FBR E-Invoicing Developer in Pakistan | Hamayoun Bhatti",
    description:
      "FBR digital invoicing and PRAL integration development by Hamayoun Bhatti, Lahore — Laravel and Next.js systems for Pakistani businesses.",
    card: "summary_large_image",
      images: ["/twitter-image"],
  },
};

const services = [
  {
    title: "PRAL Integration",
    description:
      "Connecting your invoicing system to PRAL so invoices are submitted in the FBR-prescribed format, with responses, statuses and errors handled inside your own application.",
  },
  {
    title: "Invoice Workflows",
    description:
      "Invoice generation, real-time tracking and compliance screens that make a regulated process simple for accounts teams to run every day.",
  },
  {
    title: "ERP & POS Connectivity",
    description:
      "Aligning invoicing inside ERP and point-of-sale workflows with FBR requirements, so sales invoices flow into the digital invoicing process without double entry.",
  },
  {
    title: "Sandbox Testing & Go-Live",
    description:
      "Testing the integration in the sandbox environment first, fixing validation issues before production, and keeping records traceable after go-live.",
  },
];

const faqs = [
  {
    question: "What is FBR digital invoicing?",
    answer:
      "FBR digital invoicing is Pakistan's system for issuing sales invoices electronically in a prescribed format. Instead of only printing or emailing an invoice, the invoice data is submitted through the PRAL integration, validated, and recorded so both the business and FBR hold a traceable digital record of the transaction.",
  },
  {
    question: "What does a PRAL integration involve?",
    answer:
      "The integration maps your invoice data to the FBR format, submits it to PRAL through its API, and handles the response inside your system: accepted invoices are recorded with their references, and rejected ones surface clear errors so your team can correct and resubmit them. Testing happens in the sandbox environment before production use.",
  },
  {
    question: "Can my existing system be integrated, or do I need new software?",
    answer:
      "In most cases the existing system is integrated rather than replaced. A Laravel application, an ERP such as ERPNext, or a POS workflow can be connected so invoices are generated once and submitted digitally as part of the normal sales process, without duplicate entry.",
  },
  {
    question: "Where are you based, and how do we start?",
    answer:
      "I am based in Lahore, Pakistan (PKT, UTC+5) and work as a Software Engineer / Team Lead at XConsol, where I contributed to the Asaan FBR invoicing platform. Send a short description of your current invoicing setup through the contact page, LinkedIn or WhatsApp to start the conversation.",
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

export default function FbrEInvoicingPage() {
  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            FBR E-Invoicing &amp; PRAL Integration Developer
          </h1>
          <p className="mt-6 leading-8 text-zinc-400">
            I&apos;m Hamayoun Bhatti, a Software Engineer in Lahore who builds
            FBR digital invoicing systems for Pakistani businesses. At XConsol
            I contributed to Asaan FBR, a PRAL-integrated invoicing platform,
            working on the frontend that businesses use to issue invoices and
            track compliance in real time. This page explains, in plain
            business language, what FBR e-invoicing requires and how a PRAL
            integration is built into the systems you already use.
          </p>
        </div>

        <div className="w-full h-px bg-zinc-800" />

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            What FBR digital invoicing means for your business
          </h2>
          <p className="mt-4 leading-8 text-zinc-400">
            Under FBR digital invoicing, a sales invoice is no longer just a
            document your business prints or emails. The invoice is created
            electronically in the format FBR prescribes, submitted through
            the PRAL integration for validation, and recorded digitally so
            the transaction can be traced by both your business and FBR. For
            an accounts team, the practical change is that invoicing becomes
            a system process: the data has to be complete and correctly
            formatted at the moment the invoice is issued, not corrected
            afterwards.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            Done well, this is not extra work — it is less. When invoicing is
            integrated into the software your team already uses, the invoice
            is generated once, submitted automatically, and its status is
            visible whenever anyone needs to check it. The problems appear
            when businesses treat digital invoicing as a separate manual
            step: duplicate entry, rejected invoices discovered late, and
            records that do not match. A proper integration removes those
            failure points by making compliance part of the normal sales
            workflow.
          </p>
        </section>

        <div className="w-full h-px bg-zinc-800" />

        <section>
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            What a PRAL integration involves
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
          <p className="mt-8 max-w-3xl leading-8 text-zinc-400">
            Technically, the integration maps your invoice fields to the FBR
            format, submits the invoice to PRAL, and stores the response
            against your record. Accepted invoices keep their digital
            references; rejected invoices return validation errors that your
            team can see and fix. The whole flow is tested in the sandbox
            environment first, so format and data problems are resolved
            before a single production invoice depends on it.
          </p>
        </section>

        <div className="w-full h-px bg-zinc-800" />

        <section className="max-w-3xl">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display">
            Asaan FBR: invoicing built for compliance
          </h2>
          <p className="mt-4 leading-8 text-zinc-400">
            <Link
              href="/projects/asaan-fbr"
              className="underline duration-500 hover:text-zinc-200"
            >
              Asaan FBR
            </Link>{" "}
            is a PRAL-integrated digital invoicing platform built at XConsol
            for businesses in Pakistan. I contributed to its frontend
            development, focusing on a user-friendly interface, smooth
            navigation and responsive layouts for real-time invoice tracking
            and compliance management. The goal was to make a regulated
            process feel straightforward for the people who run it daily:
            clear screens, visible invoice statuses, and records that can be
            checked at any moment.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            At XConsol we build ERP and business software for Pakistani
            companies, and invoicing sits at the centre of that work. In an
            ERP such as ERPNext, sales invoices are created as part of the
            order-to-cash flow, so the invoicing workflow has to align with
            FBR requirements from the start — the right data captured at
            order time, submitted digitally at invoice time, and traceable
            afterwards. Whether the integration lives in a Laravel
            application or an ERP workflow, the principle is the same: one
            invoice, entered once, compliant by design.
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
                1. Review your current invoicing
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                We look at how invoices are created today — in an ERP, a POS,
                a Laravel application or manually — and identify where the
                digital submission step belongs so nothing is entered twice.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                2. Build and test in sandbox
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                The integration is built and tested against the PRAL sandbox,
                with invoice formats, error handling and status tracking
                verified before production.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                3. Go live
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                Production credentials are connected, the first invoices are
                monitored closely, and your team gets clear screens for
                tracking accepted and rejected invoices.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-zinc-100">
                4. Support
              </h3>
              <p className="mt-2 leading-7 text-zinc-400">
                As FBR requirements and your business evolve, the integration
                is maintained so invoicing keeps running without disruption
                to daily sales.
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
            Discuss your FBR invoicing setup
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">
            If your business is preparing for FBR digital invoicing, or your
            current invoicing needs a PRAL integration, send a short
            description of your setup through the contact page and we can
            talk through the right approach.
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
