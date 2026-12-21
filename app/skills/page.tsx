import type { Metadata } from "next";
import Image from "next/image";
import { Navigation } from "../components/nav";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Skills — Laravel, Next.js, React, TypeScript",
  description:
    "Hamayoun Bhatti's technical skills: Laravel, PHP, Next.js, React, TypeScript, MySQL, REST APIs, Tailwind CSS, Python and FastAPI.",
  alternates: {
    canonical: "/skills",
  },
  openGraph: {
    title: "Skills — Laravel, Next.js, React, TypeScript | Hamayoun Bhatti",
    description:
      "Hamayoun Bhatti's technical skills: Laravel, PHP, Next.js, React, TypeScript, MySQL, REST APIs, Tailwind CSS, Python and FastAPI.",
    url: "https://hamayounbhatti.vercel.app/skills",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
  },
  twitter: {
    title: "Skills — Laravel, Next.js, React, TypeScript | Hamayoun Bhatti",
    description:
      "Hamayoun Bhatti's technical skills: Laravel, PHP, Next.js, React, TypeScript, MySQL, REST APIs, Tailwind CSS, Python and FastAPI.",
    card: "summary_large_image",
      images: ["/twitter-image"],
  },
};

const mainSkills = [
  {
    name: "Laravel",
    description:
      "Production backends for JobSkills and the UrbanSole Claim Utility — REST APIs, role-based access control and MySQL schema design.",
  },
  {
    name: "Next.js",
    description:
      "This portfolio and modern React frontends, including frontend work on the Asaan FBR invoicing platform.",
  },
  {
    name: "JavaScript",
    description:
      "Interactive interfaces across Laravel and Next.js projects, from claim workflows to invoice tracking screens.",
  },
  {
    name: "React",
    description:
      "Component-based frontends with Next.js, building dashboards, portals and marketing pages.",
  },
  {
    name: "Node.js",
    description:
      "Tooling and services around Next.js applications, including this portfolio's build and deployment setup.",
  },
  {
    name: "HTML & CSS",
    description:
      "Responsive layouts and interfaces, including the Asaan FBR frontend and Laravel project templates.",
  },
  {
    name: "Bootstrap",
    description:
      "Admin panels and business interfaces in Laravel projects such as JobSkills and the Claim Utility.",
  },
  {
    name: "Tailwind CSS",
    description:
      "Utility-first styling for Next.js applications, including this portfolio's design system.",
  },
  {
    name: "jQuery",
    description:
      "Dynamic page behaviour in Laravel applications, used alongside Bootstrap in production projects.",
  },
  {
    name: "TypeScript",
    description:
      "Type-safe Next.js and React development, used across this portfolio's codebase.",
  },
  {
    name: "Git",
    description:
      "Version control and team workflows on GitHub across client and personal projects.",
  },
  {
    name: "REST APIs",
    description:
      "API design and integration connecting Laravel backends with Next.js frontends and third-party services.",
  },
];

const alsoWorkedWith = [
  {
    name: "Python",
    description: "Scripting and backend work alongside the main Laravel and Next.js stack.",
  },
  {
    name: "FastAPI",
    description: "Python API development for services that sit next to the main web applications.",
  },
  {
    name: "Poetry",
    description: "Python dependency management for FastAPI and scripting projects.",
  },
];

function SkillCard({ name, description }: { name: string; description: string }) {
  return (
    <div className="p-6 bg-zinc-800 rounded-lg shadow-lg w-[260px] text-center">
      <h3 className="text-lg font-semibold text-zinc-100">{name}</h3>
      <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
    </div>
  );
}

export default function SkillsPage() {
  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="mx-auto lg:mx-0">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
            Skills &amp; Technologies
          </h1>
          <p className="mt-4 max-w-2xl text-zinc-400">
            The technologies I use to build production web applications,
            each tied to the project work where I have used it.
          </p>
          <div className="flex flex-col items-center justify-center space-y-6 lg:flex-row lg:space-y-0 lg:space-x-6 mt-8">
            {/* Image Section */}
            <Image
              src="/hamayoun_skills.PNG"
              alt="Hamayoun Bhatti, Software Engineer in Lahore"
              width={520}
              height={650}
              sizes="(max-width: 1024px) 100vw, 520px"
              className="w-[520px] h-[650px] rounded-full shadow-lg object-cover"
            />

            {/* Skills Section */}
            <div className="flex flex-wrap justify-center w-full gap-4">
              {mainSkills.map((skill) => (
                <SkillCard key={skill.name} {...skill} />
              ))}
            </div>
          </div>

          <h2 className="text-2xl font-bold tracking-tight text-zinc-100 sm:text-3xl font-display mt-16">
            Also worked with
          </h2>
          <div className="flex flex-wrap gap-4 mt-6">
            {alsoWorkedWith.map((skill) => (
              <SkillCard key={skill.name} {...skill} />
            ))}
          </div>
        </div>
        <div className="w-full h-px bg-zinc-800" />
      </div>
      <Chatbot />
    </div>
  );
}
