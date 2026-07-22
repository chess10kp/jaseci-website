"""ProjectShowcase - featured-projects grid with a video modal. Thumbnails are
derived from YouTube/Drive/mp4 URLs. Classes: `builtwith` stem.
"""

import from react { useEffect }

glob PS_PROJECTS: list[dict] = [
    {
        "name": "Skooch",
        "description": "An AI-powered dynamic scheduler that optimizes your schedule to your capabilities. Automatically plans tasks, homework, social events, and more, catered to your energy level and work style preferences.",
        "videoUrl": "https://dsmbbmpkcxdbqlhrmuva.supabase.co/storage/v1/object/public/assets/skooch_landing_demo.mp4",
        "liveUrl": "https://www.skooch.ai/",
        "githubUrl": ""
    },
    {
        "name": "GraphClaw",
        "description": "A multi-agent AI platform where memory lives in a property graph, agents are graph walkers, and skills can be installed from the internet at runtime. Specialist agents collaborate across Telegram, Discord, Slack, and email.",
        "videoUrl": "https://www.youtube.com/embed/6xdpZwHekME",
        "liveUrl": "https://graphclaw.vercel.app",
        "githubUrl": "https://github.com/zero-abd/graphclaw"
    },
    {
        "name": "EdgeCast",
        "description": "A clean MVP that helps users discover active Kalshi prediction markets, inspect price action, and ask an AI analyst for a YES/NO lean with confidence score and rationale.",
        "videoUrl": "https://www.youtube.com/embed/TyPN8ViaIOI?start=1",
        "liveUrl": "https://www.edgecastapp.com/",
        "githubUrl": ""
    },
    {
        "name": "GhostWatch",
        "description": "Autonomous code defense with graph-native clarity. GhostWatch builds a living graph of your codebase to flag risky dependencies and pull requests, runs sandboxed tests for evidence, and can ship auto-fix PRs and Discord alerts to cut alert fatigue.",
        "videoUrl": "https://www.youtube.com/embed/ZN0UVnNUpRs?start=3",
        "liveUrl": "",
        "githubUrl": "https://github.com/ayushmk7/GhostWatch"
    },
    {
        "name": "MaizeMind",
        "description": "A visual reasoning tool that creates a graph of an argument complete with claims, evidence, and reasoning. Build off different nodes and connect information to explore complex ideas visually.",
        "videoUrl": "https://drive.google.com/file/d/1pM3xXK0HfE4KdOHwB7ozztQUWIxW6NC-/preview",
        "liveUrl": "https://www.maizemind.com/",
        "githubUrl": "https://github.com/kelmegan/maizemind-juncture"
    },
    {
        "name": "AI4Careers",
        "description": "An AI-powered assistant that helps students navigate job applications and career fairs by optimizing resumes, matching roles to individual profiles, and generating tailored recruiter talking points in real time.",
        "videoUrl": "https://drive.google.com/file/d/1Pom22VWcbC5nhvKJJZkEfNFAfF76nR6z/preview",
        "liveUrl": "",
        "githubUrl": "https://github.com/YuzhangMei/AI4Careers"
    },
    {
        "name": "ChainViz",
        "description": "An interactive 3D supply-chain risk analyzer that maps npm's most dangerous dependencies as a force-directed graph. Autonomous Jac agents investigate any package's blast radius in real time, combining risk heatmaps, attack replays, and vulnerability scanning.",
        "videoUrl": "https://www.youtube.com/embed/R1tjGuE_HS8",
        "liveUrl": "https://supply-chain-frontend-nu.vercel.app/",
        "githubUrl": "https://github.com/drPod/chainviz"
    },
    {
        "name": "Hijac",
        "description": "A mobile-first AI agent that reads phone sensors in real time and performs automated actions based on learned patterns or user-defined rules. It detects episodes like picking up your phone or leaving a location, then suggests or executes relevant actions.",
        "videoUrl": "https://www.youtube.com/embed/SeP5gTAS4j0",
        "liveUrl": "",
        "githubUrl": "https://github.com/chess10kp/jachacks"
    },
    {
        "name": "SybilScope",
        "description": "Detects fake wallet clusters in crypto airdrops by analyzing on-chain transaction history and wallet relationships. Combines Jac's native graph walker with GPT-4o reasoning to surface coordinated Sybils, like shared funding sources and identical transfer amounts, as visual clusters with evidence trails.",
        "videoUrl": "https://www.youtube.com/embed/6xC28FnsD9Y",
        "liveUrl": "",
        "githubUrl": "https://github.com/shrimannmyneni/sybilscope"
    },
    {
        "name": "Jac in the Block",
        "description": "An accessible learning toolkit for Jac that combines block-based visual programming, real-time graph visualization, and VS Code dev tools. Drag-and-drop blocks generate live Jac code while showing the running graph, with linting and debugging for the leap to professional development.",
        "videoUrl": "https://www.youtube.com/embed/nxqcHtGdQfo",
        "liveUrl": "https://jac-in-the-block.vercel.app/",
        "githubUrl": "https://github.com/krishdeshmukhhh/jac-dev-tools"
    },
    {
        "name": "CivicMesh",
        "description": "A multi-agent AI navigator that helps people in crisis access social services. Users describe their situation in any language, and the system evaluates eligibility across 40+ federal and state programs, then returns a ranked action plan with required documents and transparent reasoning.",
        "videoUrl": "https://www.youtube.com/embed/lvuGwVVP2ic",
        "liveUrl": "https://huggingface.co/spaces/Anbu-00001/CivicMesh",
        "githubUrl": "https://github.com/Anbu-00001/CivicMesh"
    },
    {
        "name": "Nourish",
        "description": "A real-time platform that connects surplus food with shelters and volunteer drivers. Autonomous Jac agents coordinate donations, match them to shelters based on capacity, and dispatch drivers for last-mile delivery.",
        "videoUrl": "https://www.youtube.com/embed/vnfOB2DHppQ",
        "liveUrl": "https://jac-sbx-27e89a9a-2e87-44a7-b-prj-177892-b9ebc024.jaseci.org",
        "githubUrl": "https://github.com/Viktor-Nedev/Nourish"
    },
    {
        "name": "MediGraph",
        "description": "A medication safety checker that models the body as a graph of drugs, enzymes, and organs. AI agents reason through your body's own chemistry to surface dangerous interactions structurally, then propose safer alternatives.",
        "videoUrl": "https://www.youtube.com/embed/8B1SQwvSf9w",
        "liveUrl": "https://medigraph.onrender.com",
        "githubUrl": "https://github.com/SoujanyaChatti/MediGraph"
    },
    {
        "name": "Orion & Diana",
        "description": "An autonomous OSINT platform that detects marine oil spills by continuously scraping maritime news, extracting coordinates, and analyzing Sentinel-1 SAR and Sentinel-2 optical imagery. Dual-sensor ML consensus classifies slicks and surfaces them on a real-time dashboard.",
        "videoUrl": "https://www.youtube.com/embed/nFKW_On0u9A",
        "liveUrl": "",
        "githubUrl": "https://github.com/Luxaris/Orion-and-Diana-JacHacks"
    },
    {
        "name": "Ori",
        "description": "A full-stack Jac starter template for building agentic applications, demonstrated with a vehicle-to-vehicle communication system aimed at reducing fuel consumption and improving safety. Ships with auth, protected routes, backend function demos, and a clean dark-themed UI.",
        "videoUrl": "https://www.youtube.com/embed/wUXlJ0tSvNA",
        "liveUrl": "",
        "githubUrl": "https://github.com/orbitronsystems/ori-Jac-Demo"
    },
    {
        "name": "FutureOS",
        "description": "A multi-agent AI life OS that turns long-term goals into actionable plans through six autonomous agents handling planning, execution, memory, analytics, coaching, and research. Built on a graph-based runtime in Jac with per-user isolation and a web-crawling research agent.",
        "videoUrl": "https://www.youtube.com/embed/v_5TzI9crGo",
        "liveUrl": "",
        "githubUrl": "https://github.com/kshitijkumrawat20/JacHacks2026"
    },
    {
        "name": "Killbill",
        "description": "An AI agent that analyzes bank statements to surface forgotten recurring subscriptions and automatically drafts cancellation emails. Clusters recurring charges, evaluates which subscriptions you actually need, and generates ready-to-send correspondence with merchant contact details.",
        "videoUrl": "https://www.youtube.com/embed/Q5hGeKgeuJk",
        "liveUrl": "",
        "githubUrl": "https://github.com/fozagtx/killBill"
    },
    {
        "name": "PolyWatch",
        "description": "An autonomous AI investigator for Polymarket that detects informed trading using a Tree-of-Thought reasoning engine across 26 specialized tools: market data, statistical analysis, news correlation, wallet profiling, and network analysis.",
        "videoUrl": "",
        "liveUrl": "",
        "githubUrl": "https://devpost.com/software/polywatch"
    }
];
def _index_of(s: str, sub: str) -> int {
    n: int = len(s);
    m: int = len(sub);
    i: int = 0;
    while i <= n - m {
        if s[i:i + m] == sub {
            return i;
        }
        i = i + 1;
    }
    return -1;
}

def _cut(s: str, stops: str) -> str {
    i: int = 0;
    while i < len(s) {
        if _index_of(stops, s[i:i + 1]) >= 0 {
            return s[0:i];
        }
        i = i + 1;
    }
    return s;
}

def get_youtube_id(url: str) -> str {
    if not url {
        return "";
    }
    markers: list[str] = ["youtube.com/embed/", "youtube.com/watch?v=", "youtu.be/"];
    for mk in markers {
        idx: int = _index_of(url, mk);
        if idx >= 0 {
            return _cut(url[idx + len(mk):], "?&/");
        }
    }
    return "";
}

def get_drive_id(url: str) -> str {
    if not url {
        return "";
    }
    mk: str = "drive.google.com/file/d/";
    idx: int = _index_of(url, mk);
    if idx >= 0 {
        return _cut(url[idx + len(mk):], "/");
    }
    return "";
}

def is_mp4(url: str) -> bool {
    base: str = url.split("?")[0];
    for ext in [".mp4", ".webm", ".ogg"] {
        el: int = len(ext);
        if len(base) >= el and base[len(base) - el:] == ext {
            return True;
        }
    }
    return False;
}

def to_external_video_url(url: str) -> str {
    if not url {
        return "";
    }
    mk: str = "youtube.com/embed/";
    e_idx: int = _index_of(url, mk);
    if e_idx >= 0 {
        ytid: str = _cut(url[e_idx + len(mk):], "?&/");
        start: str = "";
        s_idx: int = _index_of(url, "start=");
        if s_idx >= 0 {
            start = _cut(url[s_idx + len("start="):], "&");
        }
        res: str = "https://www.youtube.com/watch?v=" + ytid;
        if start {
            res = res + "&t=" + start + "s";
        }
        return res;
    }
    did: str = get_drive_id(url);
    if did {
        return "https://drive.google.com/file/d/" + did + "/view";
    }
    return url;
}

def:pub ProjectCard(project: dict, onPlay: Callable[[], None]) -> JsxElement {
    has thumbErrored: bool = False;

    video_url: str = project["videoUrl"] as str;
    has_video: bool = video_url != "";
    yt: str = get_youtube_id(video_url);
    drive: str = get_drive_id(video_url);
    is_mp4v: bool = is_mp4(video_url);

    raw_thumb: str = "";
    if yt {
        raw_thumb = "https://img.youtube.com/vi/" + yt + "/hqdefault.jpg";
    } elif drive {
        raw_thumb = "https://drive.google.com/thumbnail?id=" + drive + "&sz=w640";
    }
    thumbnail: str = "" if thumbErrored else raw_thumb;
    mp4_preview: str = "";
    if (not thumbnail) and is_mp4v {
        mp4_preview = video_url + "#t=0.5";
    }

    def handle_play(e: MouseEvent) {
        if has_video {
            onPlay();
        }
    }

    name: str = project["name"] as str;
    live_url: str = project["liveUrl"] as str;
    github_url: str = project["githubUrl"] as str;

    return <article className="builtwith_project">
        <div className="builtwith_projectBody">
            <h3 className="builtwith_projectName">{name}</h3>
            <p className="builtwith_projectDesc">{project["description"]}</p>
        </div>

        <button
            type="button"
            onClick={handle_play}
            disabled={not has_video}
            aria-label={("Play " + name + " demo") if has_video else name}
            className="builtwith_projectMedia"
            data-playable={"true" if has_video else "false"}
        >
            {if thumbnail {
                <img
                    src={thumbnail}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={lambda(e: any) { thumbErrored = True; }}
                    className="builtwith_projectThumb"
                />
            } elif mp4_preview {
                <video
                    src={mp4_preview}
                    preload="metadata"
                    muted={True}
                    playsInline={True}
                    aria-label={name + " preview"}
                    className="builtwith_projectThumb"
                />
            }}

            <span className="builtwith_projectMediaScrim" aria-hidden="true"/>

            {if has_video {
                <span className="builtwith_playBadge" aria-hidden="true">▶</span>
            } else {
                <span className="builtwith_soonBadge" aria-hidden="true">Demo coming soon</span>
            }}
        </button>

        <div className="builtwith_projectActions">
            {if live_url {
                <a className="builtwith_projectBtn builtwith_projectBtnPrimary" href={live_url} target="_blank" rel="noopener noreferrer">Live App ↗</a>
            }}
            {if github_url {
                <a className="builtwith_projectBtn" href={github_url} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            }}
        </div>
    </article>;
}

def:pub VideoModal(project: dict, onClose: Callable[[], None]) -> JsxElement {
    url: str = project["videoUrl"] as str;
    is_mp4v: bool = is_mp4(url);
    external: str = to_external_video_url(url);
    name: str = project["name"] as str;

    def handle_overlay(e: MouseEvent) {
        onClose();
    }
    def stop(e: MouseEvent) {
        e.stopPropagation();
    }
    def handle_close(e: MouseEvent) {
        onClose();
    }

    return <div
        className="builtwith_modalOverlay"
        onClick={handle_overlay}
        role="dialog"
        aria-modal="true"
        aria-label={name + " demo"}
    >
        <div className="builtwith_modalInner" onClick={stop}>
            <div className="builtwith_modalBar">
                <span className="builtwith_modalTitle">{name}</span>
                <span className="builtwith_modalControls">
                    {if external {
                        <a className="builtwith_modalBtn" href={external} target="_blank" rel="noopener noreferrer" aria-label="Open video externally" title="Open externally">↗</a>
                    }}
                    <button type="button" className="builtwith_modalBtn" onClick={handle_close} aria-label="Close">✕</button>
                </span>
            </div>

            <div className="builtwith_modalFrame">
                {if url {
                    if is_mp4v {
                        <video src={url} controls={True} autoPlay={True} className="builtwith_modalVideo"/>
                    } else {
                        <iframe
                            src={url}
                            title={name + " demo"}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen={True}
                            className="builtwith_modalVideo"
                        />
                    }
                } else {
                    <div className="builtwith_modalEmpty">No demo video available yet.</div>
                }}
            </div>
        </div>
    </div>;
}

def:pub ProjectShowcase() -> JsxElement {
    has activeProject: any = None;

    useEffect(lambda {
        if not activeProject {
            return;
        }
        onKey = lambda(e: any) {
            if e.key == "Escape" {
                activeProject = None;
            }
        };
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return lambda {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", onKey);
        };
    }, [activeProject]);

    return <>
        <div className="builtwith_projectGrid">
            {for p in PS_PROJECTS {
                <ProjectCard key={p["name"]} project={p} onPlay={lambda -> None { activeProject = p; }}/>
            }}
        </div>

        {if activeProject {
            <VideoModal project={activeProject} onClose={lambda -> None { activeProject = None; }}/>
        }}
    </>;
}
