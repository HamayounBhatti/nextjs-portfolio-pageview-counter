import Link from "next/link";
import React from "react";
import Particles from "./components/particles";
import { Card } from "./components/card";
import Chatbot from "./components/Chatbot"; // ✅ Import chatbot

const navigation = [
  { name: "About", href: "/about" },
  { name: "Resume", href: "/resume" },
  { name: "Projects", href: "/projects" },
  { name: "Skills", href: "/skills" },
  { name: "Contact", href: "/contact" },
];

const services = [
  {
    title: "Laravel Development",
    href: "/laravel-developer-lahore",
    description:
      "Production Laravel backends for SaaS products, business portals and internal systems — REST APIs, role-based access control, admin panels and MySQL schema design that stays maintainable as the product grows.",
  },
  {
    title: "Next.js Development",
    href: "/nextjs-developer-pakistan",
    description:
      "Fast, SEO-ready Next.js and React frontends — dashboards, customer portals and marketing websites built with TypeScript and Tailwind CSS, deployed on Vercel with performance in mind from day one.",
  },
  {
    title: "FBR E-Invoicing",
    href: "/fbr-e-invoicing-developer",
    description:
      "FBR digital invoicing systems integrated with PRAL for Pakistani businesses — invoice generation, real-time tracking and compliance workflows built into Laravel and Next.js applications.",
  },
];

const featuredProjects = [
  {
    title: "JobSkills",
    href: "/projects/jobskills",
    description:
      "A Laravel job portal connecting job seekers with employers in Saudi Arabia, with job listings, employer packages, registration flows and recruitment resources for both sides of the marketplace.",
  },
  {
    title: "Asaan FBR",
    href: "/projects/asaan-fbr",
    description:
      "A PRAL-integrated FBR digital invoicing platform for businesses in Pakistan. I contributed to the frontend, building a user-friendly interface with smooth navigation and responsive layouts for invoice tracking.",
  },
  {
    title: "UrbanSole Claim Utility",
    href: "/projects/urbansole-claim-utility",
    description:
      "A Laravel claim management system that streamlines the shoe claim process — shops create claims, QA reviews them, and approved claims move to distribution centers with full reporting.",
  },
];

const skills = [
  "Laravel",
  "Next.js",
  "React",
  "TypeScript",
  "PHP",
  "MySQL",
  "REST APIs",
  "Tailwind CSS",
  "JavaScript",
  "Node.js",
  "Python",
  "FastAPI",
];

const faqs = [
  {
    question: "Where is Hamayoun Bhatti based?",
    answer:
      "Hamayoun Bhatti is based in Lahore, Pakistan (PKT, UTC+5), where he works as a Software Engineer and Team Lead at XConsol.",
  },
  {
    question: "What does Hamayoun Bhatti specialise in?",
    answer:
      "Hamayoun Bhatti specialises in Laravel backends and Next.js frontends: REST APIs, SaaS and portal development, admin panels, and FBR digital invoicing integrations for Pakistani businesses.",
  },
  {
    question: "What projects has Hamayoun Bhatti worked on?",
    answer:
      "His project work includes JobSkills, a Saudi job portal built with Laravel; Asaan FBR, a PRAL-integrated e-invoicing platform; and the UrbanSole Claim Utility, a Laravel claim management system. Case studies for each project are available on the projects page.",
  },
  {
    question: "How can I contact Hamayoun Bhatti?",
    answer:
      "You can reach Hamayoun Bhatti through the contact page on this website, or connect with him on LinkedIn and WhatsApp using the links provided there.",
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

export default function Home() {
  return (
    <div className="bg-black">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center w-full min-h-screen overflow-hidden bg-gradient-to-tl from-black via-zinc-600/20 to-black">
        <nav className="my-16 animate-fade-in">
          <ul className="flex items-center justify-center gap-4">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm duration-500 text-zinc-500 hover:text-zinc-300"
              >
                {item.name}
              </Link>
            ))}
          </ul>
        </nav>
        <div className="hidden w-screen h-px animate-glow md:block animate-fade-left bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
        <Particles
          className="absolute inset-0 -z-10 animate-fade-in"
          quantity={100}
        />
        <h1 className="py-3.5 px-0.5 z-10 text-4xl text-transparent duration-1000 bg-white cursor-default text-edge-outline animate-title font-display sm:text-6xl md:text-9xl whitespace-nowrap bg-clip-text ">
          Hamayoun Bhatti
        </h1>
        <h2 className="py-3.5 px-0.5 z-10 text-xl text-center text-transparent duration-1000 bg-white cursor-default text-edge-outline animate-title font-display sm:text-2xl bg-clip-text ">
          Software Engineer in Lahore | Laravel &amp; Next.js Developer
        </h2>
        <div className="hidden w-screen h-px animate-glow md:block animate-fade-right bg-gradient-to-r from-zinc-300/0 via-zinc-300/50 to-zinc-300/0" />
        <div className="my-16 text-center animate-fade-in px-6">
          <p className="text-sm text-zinc-500 max-w-2xl">
            I build Laravel and Next.js web applications for businesses in
            Pakistan and beyond — job portals, claim management systems, REST
            APIs and FBR digital invoicing platforms.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Software Engineer in Lahore, Pakistan
          </h2>
          <p className="mt-6 leading-8 text-zinc-400">
            I&apos;m Hamayoun Bhatti, a Software Engineer and Team Lead based
            in Lahore, Pakistan. Since 2021 I&apos;ve been building production
            web applications with Laravel on the backend and Next.js and React
            on the frontend — job portals, claim management systems, REST APIs
            and FBR digital invoicing platforms. I currently lead engineering
            work at XConsol, where we build ERP and business software for
            Pakistani companies.
          </p>
          <p className="mt-4 leading-8 text-zinc-400">
            My work sits at the meeting point of solid backend engineering and
            clean, fast frontends: Laravel and MySQL systems that handle real
            business workflows, paired with Next.js interfaces that stay quick
            and easy to use. Whether the product is a recruitment platform, an
            internal operations tool or an invoicing system that has to comply
            with FBR regulations, I focus on building software that is
            reliable in production and straightforward to maintain.
          </p>
        </div>
      </section>

      <div className="w-full h-px bg-zinc-800" />

      {/* What I build */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            What I build
          </h2>
          <p className="mt-4 text-zinc-400">
            Three areas where my project work is concentrated. Each service
            page explains the work in detail and links to the projects behind
            it.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 mx-auto mt-12 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.href}>
              <Link href={service.href}>
                <article className="relative w-full h-full p-4 md:p-8">
                  <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-white font-display">
                    {service.title}
                  </h3>
                  <p className="mt-4 leading-7 duration-150 text-zinc-400 group-hover:text-zinc-300">
                    {service.description}
                  </p>
                  <p className="mt-4 text-sm text-zinc-300 underline duration-500 hover:text-zinc-100">
                    Learn more
                  </p>
                </article>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      <div className="w-full h-px bg-zinc-800" />

      {/* Selected projects */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-2xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Selected projects
          </h2>
          <p className="mt-4 text-zinc-400">
            A few of the systems I have built and contributed to. Every
            project opens a case study covering the problem, my role, the
            stack and what was delivered.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 mx-auto mt-12 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <Card key={project.href}>
              <Link href={project.href}>
                <article className="relative w-full h-full p-4 md:p-8">
                  <h3 className="text-2xl font-bold text-zinc-100 group-hover:text-white font-display">
                    {project.title}
                  </h3>
                  <p className="mt-4 leading-7 duration-150 text-zinc-400 group-hover:text-zinc-300">
                    {project.description}
                  </p>
                  <p className="mt-4 text-sm text-zinc-300 underline duration-500 hover:text-zinc-100">
                    Read the case study
                  </p>
                </article>
              </Link>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-zinc-400">
          See the full list on the{" "}
          <Link
            href="/projects"
            className="underline duration-500 hover:text-zinc-200"
          >
            projects page
          </Link>
          .
        </p>
      </section>

      <div className="w-full h-px bg-zinc-800" />

      {/* Experience */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Experience
          </h2>
          <div className="mt-8 space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-zinc-100">
                Software Engineer / Team Lead — XConsol, Lahore
              </h3>
              <p className="mt-1 text-sm text-zinc-500">Dec 2024 – Present</p>
              <p className="mt-3 leading-7 text-zinc-400">
                Leading engineering work on ERP and business software for
                Pakistani companies, including the Asaan FBR digital invoicing
                platform and the UrbanSole Claim Utility. The role combines
                hands-on Laravel and Next.js development with team leadership
                and delivery responsibility.
              </p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-zinc-100">
                Laravel Developer — BF-Tech, Lahore
              </h3>
              <p className="mt-1 text-sm text-zinc-500">Dec 2021 – Apr 2024</p>
              <p className="mt-3 leading-7 text-zinc-400">
                Built and maintained Laravel web applications, including
                JobSkills, a job portal for the Saudi market. The work covered
                backend development with PHP and MySQL, REST APIs, and
                Bootstrap and jQuery frontends across client projects.
              </p>
            </div>
            <p className="leading-7 text-zinc-400">
              I started in the field as a Laravel Intern at BF-Tech in 2021
              after completing my BSCS, and I have been building web
              applications since 2021. The full history is on my{" "}
              <Link
                href="/resume"
                className="underline duration-500 hover:text-zinc-200"
              >
                resume
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <div className="w-full h-px bg-zinc-800" />

      {/* Skills */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Skills &amp; technologies
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">
            My core stack is Laravel and PHP with MySQL on the backend, and
            Next.js, React and TypeScript on the frontend, connected through
            REST APIs. I also work with Tailwind CSS and Bootstrap for
            interfaces, Node.js for tooling and services, and Python with
            FastAPI where a project calls for it.
          </p>
          <div className="flex flex-wrap gap-3 mt-6">
            {skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 text-sm text-zinc-200 bg-zinc-800 rounded"
              >
                {skill}
              </span>
            ))}
          </div>
          <p className="mt-6 text-zinc-400">
            Each skill is tied to real project work on the{" "}
            <Link
              href="/skills"
              className="underline duration-500 hover:text-zinc-200"
            >
              skills page
            </Link>
            .
          </p>
        </div>
      </section>

      <div className="w-full h-px bg-zinc-800" />

      {/* FAQ */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-3xl mx-auto lg:mx-0">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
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
        </div>
      </section>

      <div className="w-full h-px bg-zinc-800" />

      {/* CTA */}
      <section className="px-6 py-16 mx-auto max-w-7xl lg:px-8 md:py-24">
        <div className="max-w-3xl mx-auto text-center lg:mx-0 lg:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Have a project in mind?
          </h2>
          <p className="mt-4 leading-7 text-zinc-400">
            If you are planning a Laravel backend, a Next.js application or an
            FBR e-invoicing integration, the contact page lists the best ways
            to reach me.
          </p>
          <Link
            href="/contact"
            className="inline-block px-6 py-3 mt-6 text-sm font-medium text-black bg-white rounded hover:bg-zinc-700 hover:text-white transition"
          >
            Contact Hamayoun Bhatti
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      {/* ✅ Chatbot component */}
      <Chatbot />
    </div>
  );
}
