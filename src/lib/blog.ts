import { articleSectionsA } from "@/content/articles-a";
import { articleSectionsB } from "@/content/articles-b";
import { articleSectionsC } from "@/content/articles-c";

export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  table?: ArticleTable;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  /** ISO date (YYYY-MM-DD) the article was first published. */
  datePublished: string;
  /** ISO date (YYYY-MM-DD) the article content was last updated. */
  dateModified: string;
  sections: ArticleSection[];
}

const sectionsBySlug: Record<string, ArticleSection[]> = {
  ...articleSectionsA,
  ...articleSectionsB,
  ...articleSectionsC,
};

const articleMeta: Omit<Article, "sections">[] = [
  {
    slug: "maximize-401k-match",
    title: "How to Maximize Your 401(k) Match and Get the Full Employer Match",
    excerpt:
      "How match formulas work, how much you must contribute to earn the full employer match, the front-loading trap and true-ups, vesting, and the 2026–2027 IRS limits.",
    category: "Employer Match",
    readTime: "7 min read",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
  },
  {
    slug: "traditional-vs-roth-tax-bracket",
    title: "Traditional vs. Roth 401(k): Which Tax Bracket Wins?",
    excerpt:
      "Compare your marginal tax rate now with your expected retirement rate: the same-rate math, qualified Roth withdrawals, pre-tax matching, RMDs, and the Roth catch-up mandate.",
    category: "Tax Strategies",
    readTime: "6 min read",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
  },
  {
    slug: "safe-withdrawal-4-percent-rule",
    title: "The 4% Rule: Is It Still a Safe Withdrawal Rate in Retirement?",
    excerpt:
      "Where the 4% rule came from, what Bengen, the Trinity Study, and Morningstar's 2025 research actually found, and the caveats that decide whether it fits your retirement.",
    category: "Retirement Income",
    readTime: "6 min read",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
  },
  {
    slug: "vesting-schedules-explained",
    title: "401(k) Vesting Schedule Explained: Cliff vs. Graded Vesting",
    excerpt:
      "Cliff vs. graded vesting, the slowest schedules the IRS allows, safe-harbor exceptions, what quitting early costs, and how to roll over your vested balance.",
    category: "Employer Match",
    readTime: "6 min read",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
  },
  {
    slug: "401k-contribution-limits",
    title: "401(k) Contribution Limits 2026 and 2027: How Much Can You Contribute?",
    excerpt:
      "The maximum 401(k) contribution is $24,500 in 2026 and $25,500 in 2027 (IRS Notice 2025-67; Notice 2026-66), plus catch-up contributions at 50 and 60-63, the combined employee-employer limit, the mandatory Roth catch-up rule, and per-paycheck amounts to max out.",
    category: "Contribution Limits",
    readTime: "7 min read",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
  },
  {
    slug: "average-401k-balance-by-age",
    title: "Average 401(k) Balance by Age: How Do You Compare?",
    excerpt:
      "The average 401(k) balance was $167,970 at year-end 2025 with a median of $44,115 (Vanguard, How America Saves 2026); Fidelity reported a $152,500 average at September 30, 2026. See balances by age, Fidelity's salary multiples, and what to do if you are behind.",
    category: "Retirement Benchmarks",
    readTime: "7 min read",
    datePublished: "2026-12-30",
    dateModified: "2026-12-30",
  },
];

export const articles: Article[] = articleMeta.map((meta) => ({
  ...meta,
  sections: sectionsBySlug[meta.slug] ?? [],
}));

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
