import {
  fallbackCaseStudies,
  fallbackResources,
  fallbackTestimonials,
  type CaseStudy,
  type Resource,
  type Testimonial,
} from "@/lib/content";
import { getSupabaseServerClient } from "@/lib/supabase";

type ContentRow = {
  slug: string;
  title?: string | null;
  summary?: string | null;
  category?: string | null;
  href?: string | null;
  quote?: string | null;
  author?: string | null;
  role?: string | null;
  organization?: string | null;
  highlight?: string | null;
  challenge?: string | null;
  solution?: string | null;
  outcome?: string | null;
  industry?: string | null;
  geography?: string | null;
  tags?: string[] | null;
  metrics?: Array<{ value: string; label: string }> | null;
};

export async function getCaseStudies(): Promise<CaseStudy[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackCaseStudies;
  }

  const { data, error } = await supabase
    .from("case_studies")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error || !data?.length) {
    return fallbackCaseStudies;
  }

  return (data as ContentRow[]).map((row) => ({
    slug: row.slug,
    title: row.title ?? "",
    organization: row.organization ?? "",
    summary: row.summary ?? "",
    challenge: row.challenge ?? "",
    solution: row.solution ?? "",
    outcome: row.outcome ?? "",
    industry: row.industry ?? "",
    geography: row.geography ?? "",
    metrics: row.metrics ?? [],
    tags: row.tags ?? [],
  }));
}

export async function getCaseStudy(slug: string) {
  const studies = await getCaseStudies();
  return studies.find((study) => study.slug === slug) ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackTestimonials;
  }

  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("author", { ascending: true });

  if (error || !data?.length) {
    return fallbackTestimonials;
  }

  return (data as ContentRow[]).map((row) => ({
    slug: row.slug,
    quote: row.quote ?? "",
    author: row.author ?? "",
    role: row.role ?? "",
    organization: row.organization ?? "",
    highlight: row.highlight ?? "",
  }));
}

export async function getResources(): Promise<Resource[]> {
  const supabase = getSupabaseServerClient();

  if (!supabase) {
    return fallbackResources;
  }

  const { data, error } = await supabase
    .from("resources")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("title", { ascending: true });

  if (error || !data?.length) {
    return fallbackResources;
  }

  return (data as ContentRow[]).map((row) => ({
    slug: row.slug,
    title: row.title ?? "",
    summary: row.summary ?? "",
    category: row.category ?? "",
    href: row.href ?? "/resources",
  }));
}
