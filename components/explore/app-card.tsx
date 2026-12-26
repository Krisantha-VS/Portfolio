"use client";

import { ExternalLink, BookOpen, Github } from "lucide-react";
import { type AppData, statusConfig } from "@/data/apps";
import { cn } from "@/lib/utils";

export function AppCard({ app }: { app: AppData }) {
  const status = statusConfig[app.status];

  return (
    <article
      data-testid="app-card"
      data-category={app.category}
      className="glass rounded-2xl overflow-hidden border border-border h-full flex flex-col"
    >
      <div className={cn("h-24 flex items-center justify-center bg-gradient-to-br opacity-80", app.gradient)}>
        <span className="text-5xl drop-shadow-xl">{app.icon}</span>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-center gap-3 mb-3">
          <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium border", status.classes)}>
            {status.label}
          </span>
          <span className="text-xs text-muted-foreground capitalize">{app.category}</span>
        </div>

        <h3 className="text-xl font-bold mb-1">{app.name}</h3>
        <p className="text-primary text-sm font-medium mb-3">{app.tagline}</p>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-4">{app.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {app.tech.map(t => (
            <span key={t} className="px-2 py-0.5 rounded-full text-xs bg-primary/10 text-primary border border-primary/20">
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 mt-auto text-sm">
          {app.demoUrl && (
            <a
              href={app.demoUrl}
              {...(app.demoUrl.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              Launch
            </a>
          )}
          {app.docsUrl && (
            <a href={app.docsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
              <BookOpen className="h-4 w-4" />
              Docs
            </a>
          )}
          {app.sourceUrl && (
            <a href={app.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground">
              <Github className="h-4 w-4" />
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
