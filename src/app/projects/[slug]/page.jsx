import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github, Calendar, CheckCircle2, Lightbulb, KeyRound } from "lucide-react";
import { projects } from "@/data/projects";
import ProjectImageSlider from "@/components/ProjectImageSlider";
import CopyButton from "@/components/CopyButton";

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-6 py-16">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-emerald-500 transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </Link>

        {/* Image */}
        <ProjectImageSlider images={project.images} title={project.title} />

        {/* Title & Description */}
        <h1 className={`text-4xl lg:text-5xl font-bold mb-4 mt-8 ${project.titleColor || "text-white"}`}>
          {project.title}
        </h1>
        <p className="text-muted-foreground leading-relaxed mb-8">
          {project.detailedDescription || project.description}
        </p>

        {/* Links */}
        <div className="flex flex-wrap gap-4 mb-12">
          <a
            href={project.liveLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-emerald-500 hover:text-white transition-all"
          >
            <ExternalLink className="w-4 h-4" />
            Live Project
          </a>
          {project.sourceLink && (
          <a
            href={project.sourceLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-secondary/50 border border-border text-white px-6 py-3 rounded-xl font-bold hover:bg-secondary transition-all"
          >
            <Github className="w-4 h-4" />
            Source Code
          </a>
          )}
          {project.serverLink && (
          <a
            href={project.serverLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-secondary/50 border border-border text-white px-6 py-3 rounded-xl font-bold hover:bg-secondary transition-all"
          >
            <Github className="w-4 h-4" />
            Server Code
          </a>
          )}
        </div>

        {/* Tech Stack */}
        <div className="mb-12">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-emerald-500" />
            Technology Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-xl bg-secondary/50 border border-border/50 text-sm font-medium text-emerald-500"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Demo Credentials */}
        {project.credentials && (
          <div className="mb-12 glass-card rounded-3xl p-8 lg:p-10 border-emerald-500/30">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <KeyRound className="w-5 h-5 text-emerald-500" />
              Demo Credentials
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              Use these credentials to explore the live application:
            </p>
            <div className="space-y-3">
              {project.credentials.map((cred, i) => (
                <div key={i} className="flex flex-wrap items-center gap-x-4 gap-y-1 p-3 rounded-xl bg-secondary/30 border border-border/50">
                  <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider min-w-[60px]">{cred.role}</span>
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    {cred.email}
                    <CopyButton text={cred.email} />
                  </span>
                  <span className="text-sm font-mono text-muted-foreground flex items-center gap-1">
                    {cred.password}
                    <CopyButton text={cred.password} />
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Challenges */}
        <div className="mb-12 glass-card rounded-3xl p-8 lg:p-10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            Key Features & Highlights
          </h2>
          <ul className="space-y-4">
            {project.challenges.map((challenge, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                {challenge}
              </li>
            ))}
          </ul>
        </div>

        {/* Future Plans */}
        <div className="glass-card rounded-3xl p-8 lg:p-10">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            Future Improvements & Plans
          </h2>
          <ul className="space-y-4">
            {project.futurePlans.map((plan, i) => (
              <li key={i} className="flex items-start gap-3 text-muted-foreground">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                {plan}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
