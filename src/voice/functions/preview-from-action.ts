import { navSections } from "@/data/portfolio";
import { getProjectLink } from "@/voice/functions/site-catalog";
import type { SiteAction, VoicePreview } from "@/voice/types";

export const sectionBlurbs: Record<string, string> = {
  profile: "Who Harsh is, the generalist and engineering roles he is open to, and how to reach him.",
  experience: "Previously Developer at Scalio in Bengaluru, Oct 2026 – Dec 2026, and Founder's Office & AI Engineer at Multibagg AI, plus IIT Patna.",
  projects: "Scout, Vouch, Tourist, Kaam Ki Baat, Library Survey, and more.",
  "tech-stack": "Agents first: orchestrate, retrieve, evaluate, and run, then the product stack.",
  hackathons: "Olympiads, hackathons, and certifications on the clothesline.",
  articles: "Field notes on agents, backend, and building in public.",
};

export function previewFromAction(action: SiteAction): VoicePreview | undefined {
  switch (action.type) {
    case "scroll_to_section":
      return { type: "section", id: action.id };
    case "go_home":
      return { type: "section", id: "profile" };
    case "open_articles_index":
      return { type: "section", id: "articles", href: "/articles" };
    case "focus_project":
    case "play_project_demo":
      return { type: "project", id: action.id };
    case "open_project_link":
      return {
        type: "project",
        id: action.projectId,
        href: getProjectLink(action.projectId, action.kind) ?? undefined,
      };
    case "focus_experience":
      return { type: "experience", id: action.id };
    case "focus_education":
      return { type: "education", id: action.id };
    case "focus_achievement":
      return { type: "achievement", id: action.id };
    case "open_article":
      return { type: "article", slug: action.slug };
    case "open_resume":
      return { type: "contact", kind: "resume" };
    case "open_contact":
      return { type: "contact", kind: action.kind };
    default:
      return undefined;
  }
}

export function sectionLabel(id: string) {
  return navSections.find((section) => section.id === id)?.label ?? id;
}
