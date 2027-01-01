"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu } from "lucide-react";
import type { PortfolioProject } from "@/config/portfolio";
import styles from "./Portfolio.module.css";

export function PortfolioShowcase({ project }: { project: PortfolioProject }) {
  const [page, setPage] = useState(0);
  const [failed, setFailed] = useState<string[]>([]);
  const shot = project.screenshots[page];
  const fallback = failed.includes(shot.id);

  return (
    <figure className={styles.showcase} aria-label={project.title + " previews"}>
      <div className={styles.controls} role="group" aria-label="Preview page">
        {project.screenshots.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={index === page}
            onClick={() => setPage(index)}>{item.pageLabel}</button>
        ))}
      </div>
      <div className={styles.stage}>
        <div className={styles.device}>
          <div className={styles.chrome}><i />{shot.chromeUrl}</div>
          <div className={styles.screen} key={shot.id}>
            {fallback ? (
              <div className={styles.concept} data-detail={page > 0}>
                <div>{project.title}<Menu size="1.5em" /></div>
                <strong>{page ? shot.pageLabel : project.title}</strong>
                <span>{page ? shot.description : project.industry}</span>
              </div>
            ) : (
              <Image src={shot.url} alt={shot.alt} width={shot.width} height={shot.height} sizes="(max-width: 800px) 90vw, (max-width: 1400px) 58vw, 800px"
                onError={() => setFailed((ids) => [...ids, shot.id])} />
            )}
          </div>
        </div>
      </div>
      <figcaption aria-live="polite">
        {fallback ? "Concept preview (screenshot unavailable)" : shot.pageLabel}
        <span>{shot.description}</span>
      </figcaption>
    </figure>
  );
}
