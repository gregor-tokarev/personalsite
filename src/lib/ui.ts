// Class strings shared by every page so the blog and the homepage stay one design.

export const main =
  "mx-auto max-w-[72rem] px-5 pb-32 text-[1.0625rem] leading-[1.6] text-paper sm:px-10";

export const column = "max-w-[40rem]";

export const link =
  "underline decoration-glow/45 decoration-[1.5px] underline-offset-[3px] transition-colors duration-200 hover:decoration-glow";

export const sectionTitle =
  "font-dial text-[2.5rem] leading-none font-bold tracking-[0.01em] sm:text-[3.25rem]";

export const row = "grid gap-x-8 py-[0.6rem] sm:grid-cols-[13rem_minmax(0,1fr)] sm:py-[0.5rem]";

export interface Station {
  id: string;
  label: string;
  freq: number;
  href: string;
}

// Each section of the homepage sits at its own spot on the dial.
export const stations = {
  intro: { id: "intro", label: "Gregor", freq: 89.1, href: "/#intro" },
  tools: { id: "tools", label: "Tools", freq: 95.3, href: "/#tools" },
  thoughts: { id: "thoughts", label: "Thoughts", freq: 101.1, href: "/#thoughts" },
  work: { id: "work", label: "Work", freq: 106.5, href: "/#work" },
} satisfies Record<string, Station>;
