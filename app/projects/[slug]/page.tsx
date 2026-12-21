import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allProjects } from "contentlayer/generated";
import { Mdx } from "@/app/components/mdx";
import { Header } from "./header";
import "./mdx.css";
import { ReportView } from "./view";
import { Redis } from "@upstash/redis";

export const revalidate = 60;
export const dynamicParams = false;

type Props = {
  params: {
    slug: string;
  };
};

// Only Hamayoun Bhatti's real project case studies are public.
// Template MDX files that shipped with the starter theme stay unreachable.
const LIVE_SLUGS = new Set([
  "jobskills",
  "my-portfolio",
  "urbansole-claim-utility",
  "asaan-fbr",
]);

function getLiveProject(slug: string) {
  if (!LIVE_SLUGS.has(slug)) {
    return undefined;
  }
  return allProjects.find((project) => project.slug === slug && project.published);
}

async function getViews(slug: string): Promise<number> {
  try {
    if (!process.env.UPSTASH_REDIS_REST_URL || !process.env.UPSTASH_REDIS_REST_TOKEN) {
      return 0;
    }
    const redis = Redis.fromEnv();
    return (await redis.get<number>(["pageviews", "projects", slug].join(":"))) ?? 0;
  } catch {
    return 0;
  }
}

export async function generateStaticParams(): Promise<Props["params"][]> {
  return allProjects
    .filter((p) => p.published && LIVE_SLUGS.has(p.slug))
    .map((p) => ({
      slug: p.slug,
    }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getLiveProject(params?.slug);
  if (!project) {
    return {};
  }
  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Hamayoun Bhatti`,
      description: project.description,
      url: `https://hamayounbhatti.vercel.app/projects/${project.slug}`,
      siteName: "Hamayoun Bhatti",
      locale: "en_US",
      type: "article",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Hamayoun Bhatti — Software Engineer in Lahore" }],
    },
    twitter: {
      title: `${project.title} | Hamayoun Bhatti`,
      description: project.description,
      card: "summary_large_image",
      images: ["/twitter-image"],
    },
  };
}

export default async function PostPage({ params }: Props) {
  const slug = params?.slug;
  const project = getLiveProject(slug);

  if (!project) {
    notFound();
  }

  const views = await getViews(slug);

  return (
    <div className="bg-zinc-50 min-h-screen">
      <Header project={project} views={views} />
      <ReportView slug={project.slug} />

      <article className="px-4 py-12 mx-auto prose prose-zinc prose-quoteless">
        <Mdx code={project.body.code} />
      </article>
    </div>
  );
}
