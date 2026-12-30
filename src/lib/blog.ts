import { articleSectionsA } from "@/content/articles-a";
import { articleSectionsB } from "@/content/articles-b";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  sections: ArticleSection[];
}

const sectionsBySlug: Record<string, ArticleSection[]> = {
  ...articleSectionsA,
  ...articleSectionsB,
};

const articleMeta: Omit<Article, "sections">[] = [
  {
    slug: "maximize-401k-match",
    title: "How to Maximize Your 401(k) Match and Get the Full Employer Match",
    excerpt:
      "How match formulas work, how much you must contribute to earn the full employer match, the front-loading trap and true-ups, vesting, and the 2026–2027 IRS limits.",
    category: "Employer Match",
    readTime: "7 min read",
  },
  {
    slug: "traditional-vs-roth-tax-bracket",
    title: "Traditional vs. Roth 401(k): Which Tax Bracket Wins?",
    excerpt:
      "Compare your marginal tax rate now with your expected retirement rate: the same-rate math, qualified Roth withdrawals, pre-tax matching, RMDs, and the Roth catch-up mandate.",
    category: "Tax Strategies",
    readTime: "6 min read",
  },
  {
    slug: "safe-withdrawal-4-percent-rule",
    title: "The 4% Rule: Is It Still a Safe Withdrawal Rate in Retirement?",
    excerpt:
      "Where the 4% rule came from, what Bengen, the Trinity Study, and Morningstar's 2025 research actually found, and the caveats that decide whether it fits your retirement.",
    category: "Retirement Income",
    readTime: "6 min read",
  },
  {
    slug: "vesting-schedules-explained",
    title: "401(k) Vesting Schedule Explained: Cliff vs. Graded Vesting",
    excerpt:
      "Cliff vs. graded vesting, the slowest schedules the IRS allows, safe-harbor exceptions, what quitting early costs, and how to roll over your vested balance.",
    category: "Employer Match",
    readTime: "6 min read",
  },
];

export const articles: Article[] = articleMeta.map((meta) => ({
  ...meta,
  sections: sectionsBySlug[meta.slug] ?? [],
}));

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
