import type { Metadata } from "next";
import { Github, Mail, Linkedin, Facebook, Instagram, Contact } from "lucide-react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";
import Chatbot from "../components/Chatbot";

export const metadata: Metadata = {
  title: "Contact — Software Engineer in Lahore",
  description:
    "Contact Hamayoun Bhatti, Software Engineer in Lahore, Pakistan, for Laravel and Next.js development, FBR e-invoicing and web application work.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact — Software Engineer in Lahore | Hamayoun Bhatti",
    description:
      "Contact Hamayoun Bhatti, Software Engineer in Lahore, Pakistan, for Laravel and Next.js development, FBR e-invoicing and web application work.",
    url: "https://hamayounbhatti.vercel.app/contact",
    siteName: "Hamayoun Bhatti",
    locale: "en_US",
    type: "website",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
  },
  twitter: {
    title: "Contact — Software Engineer in Lahore | Hamayoun Bhatti",
    description:
      "Contact Hamayoun Bhatti, Software Engineer in Lahore, Pakistan, for Laravel and Next.js development, FBR e-invoicing and web application work.",
    card: "summary_large_image",
      images: ["/twitter-image"],
  },
};

const socials = [
	{
		icon: <Linkedin size={20} />,
		href: "https://www.linkedin.com/in/hamayoun-bhatti-271516166",
		label: "Linkedin",
		handle: "Hamayoun Bhatti",
	},
	{
		icon: <Mail size={20} />,
		href: "mailto:hamayounzaheer786@gmail.com",
		label: "Email",
		handle:(<small>hamayounzaheer786@gmail.com</small>),
	},
	{
		icon: <Github size={20} />,
		href: "https://github.com/HamayounBhatti",
		label: "Github",
		handle: "HamayounBhatti",
	},
];
const socials_1 = [
			{
		icon: <Facebook size={20} />,
		href: "https://www.facebook.com/profile.php?id=61577046539502",
		label: "Facebook",
		handle: "Muhammad Hamayoun Zaheer Bhatti",
	},
	{
		icon: <Instagram size={20} />,
		href: "https://www.instagram.com/crazy.maverick.official/",
		label: "Instagram",
		handle:"Muhammad Hamayoun Zaheer Bhatti",
	},
	{
		icon: <Contact size={20} />,
		href: "https://wa.me/923077529404?text=I'm%20interested%20in%20your%20services",
		label: "Whatsapp",
		handle: "Hamayoun Bhatti",
	},
];

export default function ContactPage() {
	return (
		<div className=" bg-gradient-to-tl from-zinc-900/0 via-zinc-900 to-zinc-900/0">
			<Navigation />
			<div className="px-6 pt-32 mx-auto max-w-7xl lg:px-8">
				<div className="max-w-2xl mx-auto text-center">
					<h1 className="text-3xl font-bold tracking-tight text-zinc-100 sm:text-4xl font-display">
						Contact Hamayoun Bhatti
					</h1>
					<p className="mt-4 text-zinc-400">
						For project enquiries about Laravel development, Next.js
						applications or FBR e-invoicing work, reach me through any of
						the channels below.
					</p>
				</div>
			</div>
			<div className="container flex items-center justify-center min-h-screen px-4 mx-auto">
				<div className="grid w-full grid-cols-1 gap-8 mx-auto mt-32 sm:mt-0 sm:grid-cols-3 lg:gap-16">
					{socials.map((s) => (
						<Card key={s.label}>
							<Link
								href={s.href}
								target="_blank"
								className="p-4 relative flex flex-col items-center gap-4 duration-700 group md:gap-8 md:py-24  lg:pb-48  md:p-16"
							>
								<span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-500 via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/>
								<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full text-zinc-200 group-hover:text-white group-hover:bg-zinc-900 border-zinc-500 bg-zinc-900 group-hover:border-zinc-200 drop-shadow-orange">
									{s.icon}
								</span>{" "}
								<div className="z-10 flex flex-col items-center">
									<span className="lg:text-xl font-medium duration-150 xl:text-3xl text-zinc-200 group-hover:text-white font-display">
										{s.handle}
									</span>
									<span className="mt-4 text-sm text-center duration-1000 text-zinc-400 group-hover:text-zinc-200">
										{s.label}
									</span>
								</div>
							</Link>
						</Card>
					))}
				</div>
			</div>
			<div className="container flex items-center justify-center min-h-screen px-4 mx-auto">
				<div className="grid w-full grid-cols-1 gap-8 mx-auto mt-32 sm:mt-0 sm:grid-cols-3 lg:gap-16">
					{socials_1.map((s) => (
						<Card key={s.label}>
							<Link
								href={s.href}
								target="_blank"
								className="p-4 relative flex flex-col items-center gap-4 duration-700 group md:gap-8 md:py-24  lg:pb-48  md:p-16"
							>
								<span
									className="absolute w-px h-2/3 bg-gradient-to-b from-zinc-500 via-zinc-500/50 to-transparent"
									aria-hidden="true"
								/>
								<span className="relative z-10 flex items-center justify-center w-12 h-12 text-sm duration-1000 border rounded-full text-zinc-200 group-hover:text-white group-hover:bg-zinc-900 border-zinc-500 bg-zinc-900 group-hover:border-zinc-200 drop-shadow-orange">
									{s.icon}
								</span>{" "}
								<div className="z-10 flex flex-col items-center">
									<span className="lg:text-xl font-medium duration-150 xl:text-3xl text-zinc-200 group-hover:text-white font-display">
										{s.handle}
									</span>
									<span className="mt-4 text-sm text-center duration-1000 text-zinc-400 group-hover:text-zinc-200">
										{s.label}
									</span>
								</div>
							</Link>
						</Card>
					))}
				</div>
			</div>
			<Chatbot />
		</div>


	);
}
