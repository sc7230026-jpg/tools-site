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
    title: "How to Maximize Your 401(k) Match: The Complete 2026 Guide",
    excerpt:
      "A step-by-step framework to secure every dollar of your employer's match, spread contributions across paychecks, understand vesting, and stay within the 2026 IRS limits.",
    category: "Employer Match",
    readTime: "6 min read",
  },
  {
    slug: "traditional-vs-roth-tax-bracket",
    title: "Traditional vs. Roth 401(k): Which Tax Bracket Benefits Most?",
    excerpt:
      "How your current tax bracket compares with your expected retirement bracket, why the math is identical at the same rate, and when each account type tends to win.",
    category: "Tax Strategies",
    readTime: "8 min read",
  },
  {
    slug: "safe-withdrawal-4-percent-rule",
    title: "Is the Safe 4% Withdrawal Rule Still Reliable in 2026?",
    excerpt:
      "Where the 4% rule came from, what it assumes, where it can break down, and how flexible withdrawal strategies compare for today's retirees.",
    category: "Retirement Income",
    readTime: "5 min read",
  },
  {
    slug: "vesting-schedules-explained",
    title: "Vesting Schedules Explained: Don't Lose Your Employer Match",
    excerpt:
      "Cliff vs. graded vesting, the maximum schedules the IRS allows, and how to time a job change so you don't leave employer money behind.",
    category: "Employer Match",
    readTime: "4 min read",
  },
];

export const articles: Article[] = articleMeta.map((meta) => ({
  ...meta,
  sections: sectionsBySlug[meta.slug] ?? [],
}));

export function getArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
