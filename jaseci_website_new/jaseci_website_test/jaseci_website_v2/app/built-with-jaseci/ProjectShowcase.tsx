"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import bw from "./built-with-jaseci.module.css";

/* ── Featured projects ───────────────────────────────────────────────────
   Data shape:
     thumbnail: poster image shown in the card. If empty it's auto-derived
                from a YouTube videoUrl, a Drive preview, or the first frame
                of an .mp4 videoUrl.
     videoUrl:  YouTube/Vimeo/Drive embed URL or direct .mp4 — opens in modal
     liveUrl:   link to the running app / project page
     githubUrl: optional source link
   ──────────────────────────────────────────────────────────────────────── */
type Project = {
  name: string;
  description: string;
  thumbnail?: string;
  videoUrl?: string;
  liveUrl?: string;
  githubUrl?: string;
};

const projects: Project[] = [
  {
    name: "Skooch",
    description:
      "An AI-powered dynamic scheduler that optimizes your schedule to your capabilities. Automatically plans tasks, homework, social events, and more, catered to your energy level and work style preferences.",
    videoUrl:
      "https://dsmbbmpkcxdbqlhrmuva.supabase.co/storage/v1/object/public/assets/skooch_landing_demo.mp4",
    liveUrl: "https://www.skooch.ai/",
  },
  {
    name: "GraphClaw",
    description:
      "A multi-agent AI platform where memory lives in a property graph, agents are graph walkers, and skills can be installed from the internet at runtime. Specialist agents collaborate across Telegram, Discord, Slack, and email.",
    videoUrl: "https://www.youtube.com/embed/6xdpZwHekME",
    liveUrl: "https://graphclaw.vercel.app",
    githubUrl: "https://github.com/zero-abd/graphclaw",
  },
  {
    name: "EdgeCast",
    description:
      "A clean MVP that helps users discover active Kalshi prediction markets, inspect price action, and ask an AI analyst for a YES/NO lean with confidence score and rationale.",
    videoUrl: "https://www.youtube.com/embed/TyPN8ViaIOI?start=1",
    liveUrl: "https://www.edgecastapp.com/",
  },
  {
    name: "GhostWatch",
    description:
      "Autonomous code defense with graph-native clarity. GhostWatch builds a living graph of your codebase to flag risky dependencies and pull requests, runs sandboxed tests for evidence, and can ship auto-fix PRs and Discord alerts to cut alert fatigue.",
    videoUrl: "https://www.youtube.com/embed/ZN0UVnNUpRs?start=3",
    githubUrl: "https://github.com/ayushmk7/GhostWatch",
  },
  {
    name: "MaizeMind",
    description:
      "A visual reasoning tool that creates a graph of an argument complete with claims, evidence, and reasoning. Build off different nodes and connect information to explore complex ideas visually.",
    videoUrl:
      "https://drive.google.com/file/d/1pM3xXK0HfE4KdOHwB7ozztQUWIxW6NC-/preview",
    liveUrl: "https://www.maizemind.com/",
    githubUrl: "https://github.com/kelmegan/maizemind-juncture",
  },
  {
    name: "AI4Careers",
    description:
      "An AI-powered assistant that helps students navigate job applications and career fairs by optimizing resumes, matching roles to individual profiles, and generating tailored recruiter talking points in real time.",
    videoUrl:
      "https://drive.google.com/file/d/1Pom22VWcbC5nhvKJJZkEfNFAfF76nR6z/preview",
    githubUrl: "https://github.com/YuzhangMei/AI4Careers",
  },
  {
    name: "ChainViz",
    description:
      "An interactive 3D supply-chain risk analyzer that maps npm's most dangerous dependencies as a force-directed graph. Autonomous Jac agents investigate any package's blast radius in real time, combining risk heatmaps, attack replays, and vulnerability scanning.",
    videoUrl: "https://www.youtube.com/embed/R1tjGuE_HS8",
    liveUrl: "https://supply-chain-frontend-nu.vercel.app/",
    githubUrl: "https://github.com/drPod/chainviz",
  },
  {
    name: "Hijac",
    description:
      "A mobile-first AI agent that reads phone sensors in real time and performs automated actions based on learned patterns or user-defined rules. It detects episodes like picking up your phone or leaving a location, then suggests or executes relevant actions.",
    videoUrl: "https://www.youtube.com/embed/SeP5gTAS4j0",
    githubUrl: "https://github.com/chess10kp/jachacks",
  },
  {
    name: "SybilScope",
    description:
      "Detects fake wallet clusters in crypto airdrops by analyzing on-chain transaction history and wallet relationships. Combines Jac's native graph walker with GPT-4o reasoning to surface coordinated Sybils, like shared funding sources and identical transfer amounts, as visual clusters with evidence trails.",
    videoUrl: "https://www.youtube.com/embed/6xC28FnsD9Y",
    githubUrl: "https://github.com/shrimannmyneni/sybilscope",
  },
  {
    name: "Jac in the Block",
    description:
      "An accessible learning toolkit for Jac that combines block-based visual programming, real-time graph visualization, and VS Code dev tools. Drag-and-drop blocks generate live Jac code while showing the running graph, with linting and debugging for the leap to professional development.",
    videoUrl: "https://www.youtube.com/embed/nxqcHtGdQfo",
    liveUrl: "https://jac-in-the-block.vercel.app/",
    githubUrl: "https://github.com/krishdeshmukhhh/jac-dev-tools",
  },
  {
    name: "CivicMesh",
    description:
      "A multi-agent AI navigator that helps people in crisis access social services. Users describe their situation in any language, and the system evaluates eligibility across 40+ federal and state programs, then returns a ranked action plan with required documents and transparent reasoning.",
    videoUrl: "https://www.youtube.com/embed/lvuGwVVP2ic",
    liveUrl: "https://huggingface.co/spaces/Anbu-00001/CivicMesh",
    githubUrl: "https://github.com/Anbu-00001/CivicMesh",
  },
  {
    name: "Nourish",
    description:
      "A real-time platform that connects surplus food with shelters and volunteer drivers. Autonomous Jac agents coordinate donations, match them to shelters based on capacity, and dispatch drivers for last-mile delivery.",
    videoUrl: "https://www.youtube.com/embed/vnfOB2DHppQ",
    liveUrl:
      "https://jac-sbx-27e89a9a-2e87-44a7-b-prj-177892-b9ebc024.jaseci.org",
    githubUrl: "https://github.com/Viktor-Nedev/Nourish",
  },
  {
    name: "MediGraph",
    description:
      "A medication safety checker that models the body as a graph of drugs, enzymes, and organs. AI agents reason through your body's own chemistry to surface dangerous interactions structurally, then propose safer alternatives.",
    videoUrl: "https://www.youtube.com/embed/8B1SQwvSf9w",
    liveUrl: "https://medigraph.onrender.com",
    githubUrl: "https://github.com/SoujanyaChatti/MediGraph",
  },
  {
    name: "Orion & Diana",
    description:
      "An autonomous OSINT platform that detects marine oil spills by continuously scraping maritime news, extracting coordinates, and analyzing Sentinel-1 SAR and Sentinel-2 optical imagery. Dual-sensor ML consensus classifies slicks and surfaces them on a real-time dashboard.",
    videoUrl: "https://www.youtube.com/embed/nFKW_On0u9A",
    githubUrl: "https://github.com/Luxaris/Orion-and-Diana-JacHacks",
  },
  {
    name: "Ori",
    description:
      "A full-stack Jac starter template for building agentic applications, demonstrated with a vehicle-to-vehicle communication system aimed at reducing fuel consumption and improving safety. Ships with auth, protected routes, backend function demos, and a clean dark-themed UI.",
    videoUrl: "https://www.youtube.com/embed/wUXlJ0tSvNA",
    githubUrl: "https://github.com/orbitronsystems/ori-Jac-Demo",
  },
  {
    name: "FutureOS",
    description:
      "A multi-agent AI life OS that turns long-term goals into actionable plans through six autonomous agents handling planning, execution, memory, analytics, coaching, and research. Built on a graph-based runtime in Jac with per-user isolation and a web-crawling research agent.",
    videoUrl: "https://www.youtube.com/embed/v_5TzI9crGo",
    githubUrl: "https://github.com/kshitijkumrawat20/JacHacks2026",
  },
  {
    name: "Killbill",
    description:
      "An AI agent that analyzes bank statements to surface forgotten recurring subscriptions and automatically drafts cancellation emails. Clusters recurring charges, evaluates which subscriptions you actually need, and generates ready-to-send correspondence with merchant contact details.",
    videoUrl: "https://www.youtube.com/embed/Q5hGeKgeuJk",
    githubUrl: "https://github.com/fozagtx/killBill",
  },
  {
    name: "PolyWatch",
    description:
      "An autonomous AI investigator for Polymarket that detects informed trading using a Tree-of-Thought reasoning engine across 26 specialized tools: market data, statistical analysis, news correlation, wallet profiling, and network analysis.",
    githubUrl: "https://devpost.com/software/polywatch",
  },
];

/* ── media helpers ───────────────────────────────────────────────────── */
const getYouTubeId = (url?: string) => {
  if (!url) return null;
  const patterns = [
    /youtube\.com\/embed\/([^?&/]+)/i,
    /youtube\.com\/watch\?v=([^?&]+)/i,
    /youtu\.be\/([^?&]+)/i,
  ];
  for (const re of patterns) {
    const m = url.match(re);
    if (m) return m[1];
  }
  return null;
};

const getDriveId = (url?: string) => {
  if (!url) return null;
  const m = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  return m ? m[1] : null;
};

// Convert an embeddable URL to its public watch page for the "open externally" link.
const toExternalVideoUrl = (url?: string) => {
  if (!url) return "";
  const yt = url.match(/youtube\.com\/embed\/([^?&/]+)/i);
  if (yt) {
    const start = url.match(/[?&]start=(\d+)/);
    return `https://www.youtube.com/watch?v=${yt[1]}${
      start ? `&t=${start[1]}s` : ""
    }`;
  }
  const drive = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (drive) return `https://drive.google.com/file/d/${drive[1]}/view`;
  return url;
};

export default function ProjectShowcase() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Lock body scroll + close on ESC while the modal is open.
  useEffect(() => {
    if (!activeProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveProject(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeProject]);

  return (
    <>
      <div className={bw.projectGrid}>
        {projects.map((p) => (
          <ProjectCard
            key={p.name}
            project={p}
            onPlay={() => setActiveProject(p)}
          />
        ))}
      </div>

      {activeProject && (
        <VideoModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </>
  );
}

function ProjectCard({
  project,
  onPlay,
}: {
  project: Project;
  onPlay: () => void;
}) {
  const [thumbErrored, setThumbErrored] = useState(false);
  const hasVideo = Boolean(project.videoUrl);
  const ytId = getYouTubeId(project.videoUrl);
  const driveId = getDriveId(project.videoUrl);
  const isMp4Video = /\.(mp4|webm|ogg)(\?.*)?$/i.test(project.videoUrl || "");
  const rawThumbnail =
    project.thumbnail ||
    (ytId ? `https://img.youtube.com/vi/${ytId}/hqdefault.jpg` : null) ||
    (driveId
      ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w640`
      : null);
  const thumbnail = thumbErrored ? null : rawThumbnail;
  const mp4PreviewSrc =
    !thumbnail && isMp4Video ? `${project.videoUrl}#t=0.5` : null;

  return (
    <article className={bw.project}>
      <div className={bw.projectBody}>
        <h3 className={bw.projectName}>{project.name}</h3>
        <p className={bw.projectDesc}>{project.description}</p>
      </div>

      {/* media / thumbnail with play affordance */}
      <button
        type="button"
        onClick={hasVideo ? onPlay : undefined}
        disabled={!hasVideo}
        aria-label={hasVideo ? `Play ${project.name} demo` : project.name}
        className={bw.projectMedia}
        data-playable={hasVideo ? "true" : "false"}
      >
        {thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={thumbnail}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setThumbErrored(true)}
            className={bw.projectThumb}
          />
        ) : mp4PreviewSrc ? (
          <video
            src={mp4PreviewSrc}
            preload="metadata"
            muted
            playsInline
            aria-label={`${project.name} preview`}
            className={bw.projectThumb}
          />
        ) : null}

        <span className={bw.projectMediaScrim} aria-hidden="true" />

        {hasVideo ? (
          <span className={bw.playBadge} aria-hidden="true">
            ▶
          </span>
        ) : (
          <span className={bw.soonBadge} aria-hidden="true">
            Demo coming soon
          </span>
        )}
      </button>

      {/* footer actions */}
      <div className={bw.projectActions}>
        {project.liveUrl && (
          <a
            className={`${bw.projectBtn} ${bw.projectBtnPrimary}`}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live App ↗
          </a>
        )}
        {project.githubUrl && (
          <a
            className={bw.projectBtn}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}

function VideoModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const url = project.videoUrl || "";
  const isMp4 = /\.(mp4|webm|ogg)(\?.*)?$/i.test(url);
  const externalVideoUrl = toExternalVideoUrl(url);

  return (
    <div
      className={bw.modalOverlay}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.name} demo`}
    >
      <div className={bw.modalInner} onClick={(e) => e.stopPropagation()}>
        <div className={bw.modalBar}>
          <span className={bw.modalTitle}>{project.name}</span>
          <span className={bw.modalControls}>
            {externalVideoUrl && (
              <a
                className={bw.modalBtn}
                href={externalVideoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open video externally"
                title="Open externally"
              >
                ↗
              </a>
            )}
            <button
              type="button"
              className={bw.modalBtn}
              onClick={onClose}
              aria-label="Close"
            >
              ✕
            </button>
          </span>
        </div>

        <div className={bw.modalFrame}>
          {url ? (
            isMp4 ? (
              <video src={url} controls autoPlay className={bw.modalVideo} />
            ) : (
              <iframe
                src={url}
                title={`${project.name} demo`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className={bw.modalVideo}
              />
            )
          ) : (
            <div className={bw.modalEmpty}>No demo video available yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
