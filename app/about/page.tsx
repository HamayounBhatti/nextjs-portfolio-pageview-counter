import type { Metadata } from "next";
import Image from "next/image";
import { Navigation } from "../components/nav";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "About — Laravel & Next.js Developer, Lahore",
  description:
    "Meet Hamayoun Bhatti, a Lahore-based Software Engineer specialising in Laravel and Next.js, currently Software Engineer / Team Lead at XConsol.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About — Laravel & Next.js Developer, Lahore | Hamayoun Bhatti",
    description:
      "Meet Hamayoun Bhatti, a Lahore-based Software Engineer specialising in Laravel and Next.js, currently Software Engineer / Team Lead at XConsol.",
    url: "https://hamayounbhatti.vercel.app/about",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "profile",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
  },
  twitter: {
    title: "About — Laravel & Next.js Developer, Lahore | Hamayoun Bhatti",
    description:
      "Meet Hamayoun Bhatti, a Lahore-based Software Engineer specialising in Laravel and Next.js, currently Software Engineer / Team Lead at XConsol.",
    card: "summary_large_image",
      images: ["/twitter-image"],
  },
};

export default function AboutPage() {
  return (
    <div className="relative pb-16">
      <Navigation />
      <div className="px-6 pt-20 mx-auto space-y-8 max-w-7xl lg:px-8 md:space-y-16 md:pt-24 lg:pt-32">
        <div className="mx-auto lg:mx-0">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl mb-8 font-display">
            About Hamayoun Bhatti
          </h1>
          <div className="flex flex-col items-center justify-center min-h-screen space-y-6 lg:flex-row lg:space-y-0 lg:space-x-6">
            {/* Image Section */}
            <Image
              src="/hamayoun_about_2.png"
              alt="Hamayoun Bhatti, Software Engineer in Lahore"
              width={520}
              height={750}
              sizes="(max-width: 1024px) 100vw, 520px"
              className="w-[520px] h-[750px] rounded-full shadow-lg object-cover"
            />

            {/* Content Section */}
            <div className="flex flex-col justify-between w-full">
              {/* Description Section */}
              <div className="lg:w-2/3 text-zinc-400 space-y-4 ml-8">
                <p>
                  I&apos;m Hamayoun Bhatti, a Software Engineer based in Lahore,
                  Pakistan. I have been building web applications since 2021,
                  specialising as a Laravel Developer and Next.js Developer and
                  combining back-end and front-end expertise to create dynamic,
                  efficient, and user-friendly web solutions. I currently work
                  as a Software Engineer / Team Lead at XConsol, where we build
                  ERP and business software for Pakistani companies.
                </p>
                <p>
                  Driven by a relentless pursuit of excellence, I thrive on
                  challenges and am inspired by the potential to solve problems,
                  innovate, and create meaningful solutions. I&apos;m constantly
                  learning and exploring new technologies to stay at the
                  forefront of web development.
                </p>
                <p>
                  My work reflects my dedication to sustainable design solutions
                  that benefit society. Explore my portfolio to see how I bring
                  creativity and expertise to every project. Let&apos;s connect
                  and collaborate to make great things happen!
                </p>
              </div>

              {/* Personal Details Section */}
              <div className="lg:w-1/3 text-zinc-400 space-y-2">
                <h2 className="text-lg font-semibold text-zinc-300 mb-4 mt-4 ml-8">
                  Details
                </h2>
                <ul className="ml-8">
                  <li>
                    <strong>Name:</strong> Hamayoun Bhatti
                  </li>
                  <li>
                    <strong>Location:</strong> Lahore, Pakistan
                  </li>
                  <li>
                    <strong>Current role:</strong> Software Engineer / Team Lead
                    at XConsol
                  </li>
                  <li>
                    <strong>Languages:</strong> Urdu (native), English (working
                    knowledge)
                  </li>
                  <li>
                    <strong>Email:</strong>{" "}
                    <a
                      href="mailto:hamayounzaheer786@gmail.com"
                      className="text-blue-400 hover:underline"
                    >
                      hamayounzaheer786@gmail.com
                    </a>
                  </li>
                </ul>
                {/* Download CV Button */}
                <div className="ml-24 mt-4">
                  <a
                    href="/resume/Hamayoun_bhatti.pdf"
                    download
                    className="inline-block px-6 py-2 mt-2 text-sm font-medium text-black bg-white rounded hover:bg-zinc-700 hover:text-white transition"
                  >
                    Download CV
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-px bg-zinc-800" />
      </div>
      <Chatbot />
    </div>
  );
}
