import { portfolioContent, portfolioData } from "./content";

export interface PortfolioImageItem {
  id: string;
  src: string;
  title: string;
  category: string;
}

export interface PortfolioPageData {
  eyebrow: string;
  titleFirst: string;
  titleHighlight: string;
  subheading: string;
  categories: string[];
  items: PortfolioImageItem[];
}

export const DEFAULT_PORTFOLIO_DATA: PortfolioPageData = {
  eyebrow: "Photographic Exhibition",
  titleFirst: "Selected",
  titleHighlight: "Culinary Portfolio",
  subheading:
    portfolioContent.subheading ||
    "An exhibition of haute cuisine, bespoke plating, international travels, and culinary artistry.",
  categories: portfolioData.categories.filter((c) => c !== "All"),
  items: portfolioData.items.map((item) => ({
    id: item.id,
    src: item.src,
    title: item.title,
    category: item.category,
  })),
};
