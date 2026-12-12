// Class strings and document metadata shared by every page so the blog and the homepage stay one design.

export const link =
  "text-trace underline decoration-trace/35 decoration-[1.5px] underline-offset-[3px] transition-colors duration-150 hover:decoration-trace";

export const partNumber = "GT-1";

const built = new Date();

/** The sheet is revised every time the site is rebuilt. */
export const revision = new Intl.DateTimeFormat("en-US", { month: "long", year: "numeric" }).format(
  built,
);

export const thisYear = built.getFullYear();

/** Application note numbers follow publishing order, oldest first. */
export const noteNumber = (index: number) => `AN-${String(index + 1).padStart(3, "0")}`;
