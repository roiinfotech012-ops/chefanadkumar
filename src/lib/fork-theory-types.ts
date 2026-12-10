export interface ForkTheoryPageItem {
  id: string;
  number: number;
  label: string;
  src: string;
}

export interface ForkTheoryBookData {
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  documentName: string;
  documentType: "pdf" | "ppt" | "images";
  documentUrl: string;
  updatedAt: string;
  pages: ForkTheoryPageItem[];
}

export const DEFAULT_FORK_THEORY_PAGES: ForkTheoryPageItem[] = [
  { id: "ft-p1", number: 1, label: "Cover", src: "/images/fork-theory-book/page-01.jpg" },
  { id: "ft-p2", number: 2, label: "About Anand", src: "/images/fork-theory-book/page-02.jpg" },
  { id: "ft-p3", number: 3, label: "Brand & Position", src: "/images/fork-theory-book/page-03.jpg" },
  { id: "ft-p4", number: 4, label: "Core Services", src: "/images/fork-theory-book/page-04.jpg" },
  { id: "ft-p5", number: 5, label: "Concept & Dev", src: "/images/fork-theory-book/page-05.jpg" },
  { id: "ft-p6", number: 6, label: "Menu Engineering", src: "/images/fork-theory-book/page-06.jpg" },
  { id: "ft-p7", number: 7, label: "Kitchen Workflow", src: "/images/fork-theory-book/page-07.jpg" },
  { id: "ft-p8", number: 8, label: "SOP & Audits", src: "/images/fork-theory-book/page-08.jpg" },
  { id: "ft-p9", number: 9, label: "Staff Training", src: "/images/fork-theory-book/page-09.jpg" },
  { id: "ft-p10", number: 10, label: "Pre-Opening", src: "/images/fork-theory-book/page-10.jpg" },
  { id: "ft-p11", number: 11, label: "Turnaround", src: "/images/fork-theory-book/page-11.jpg" },
  { id: "ft-p12", number: 12, label: "Multi-Unit", src: "/images/fork-theory-book/page-12.jpg" },
  { id: "ft-p13", number: 13, label: "Trusted Clients", src: "/images/fork-theory-book/page-13.jpg" },
  { id: "ft-p14", number: 14, label: "Get in Touch", src: "/images/fork-theory-book/page-14.jpg" },
  { id: "ft-p15", number: 15, label: "Thank You", src: "/images/fork-theory-book/page-15.jpg" },
];

export const DEFAULT_FORK_THEORY_DATA: ForkTheoryBookData = {
  eyebrow: "CRAFTING PROFITABLE DINING EXPERIENCES",
  titleFirst: "Fork",
  titleHighlight: "Theory",
  documentName: "Fork_Theory.pdf",
  documentType: "pdf",
  documentUrl: "",
  updatedAt: "2026-12-07T00:00:00.000Z",
  pages: DEFAULT_FORK_THEORY_PAGES,
};
