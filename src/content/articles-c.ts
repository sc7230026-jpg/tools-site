export interface ArticleTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ArticleSectionC {
  heading: string;
  paragraphs: string[];
  table?: ArticleTable;
}

export const articleSectionsC: Record<string, ArticleSectionC[]> = {
  "401k-contribution-limits": [
    {
      heading: "What is the maximum 401(k) contribution for 2026 and 2027?",
      paragraphs: [
        "The maximum employee 401(k) contribution is $24,500 in 2026 and $25,500 in 2027, according to IRS Notice 2025-67 and IRS Notice 2026-66 (news release IR-2026-136, November 12, 2026). If you turn 50 or older during the year, a catch-up contribution raises your personal maximum to $32,500 in 2026 and $34,000 in 2027. In the years you turn 60, 61, 62, or 63, a larger catch-up raises it further, to $35,750 in 2026 and $37,250 in 2027, where your plan allows it.",
        "These employee limits are only one of three ceilings. A second, higher limit caps everything that goes into your account from you and your employer combined, and a third caps the compensation your plan may count when it applies its contribution formula. The table below puts all of the 2026 and 2027 figures side by side so you can see which limit applies to which kind of money.",
      ],
      table: {
        caption:
          "401(k) contribution limits for 2026 vs. 2027 (IRS Notice 2025-67 and Notice 2026-66)",
        headers: ["Limit", "2026", "2027"],
        rows: [
          ["Employee elective deferrals (under 50)", "$24,500", "$25,500"],
          ["Catch-up contribution, age 50 or older", "$8,000", "$8,500"],
          ["Your maximum at age 50 or older", "$32,500", "$34,000"],
          ["Catch-up contribution, ages 60–63", "$11,250", "$11,750"],
          ["Your maximum at ages 60–63", "$35,750", "$37,250"],
          [
            "Annual additions: employee + employer combined",
            "$72,000",
            "$75,000",
          ],
          ["Compensation cap for plan formulas", "$360,000", "$375,000"],
          [
            "Mandatory Roth catch-up wage threshold (prior-year FICA wages)",
            "$150,000",
            "$155,000",
          ],
        ],
      },
    },
    {
      heading: "How much can I contribute to my 401(k) at age 50?",
      paragraphs: [
        "At age 50, you can contribute up to $32,500 to your 401(k) in 2026 — the $24,500 employee limit plus an $8,000 catch-up contribution — rising to $34,000 in 2027 ($25,500 plus $8,500), per IRS Notice 2025-67 and Notice 2026-66. Catch-up eligibility is based on the age you reach by December 31 of the year, so if you turn 50 at any point during 2026, even on the last day of the year, the higher limit applies to all of 2026.",
        "Two conditions are easy to miss. First, your plan has to permit catch-up contributions; most do, but the plan document controls. Second, the catch-up is extra room on top of the regular limit, not a separate election you have to request in most plans: contributions above $24,500 in 2026 are generally treated as catch-up automatically once you are eligible, although some payroll systems ask you to set a separate catch-up election, so check how yours works before January.",
      ],
    },
    {
      heading: "How much can I contribute at ages 60 to 63?",
      paragraphs: [
        "At ages 60 to 63, you can contribute up to $35,750 in 2026 and $37,250 in 2027, because the catch-up limit for those four ages is $11,250 in 2026 and $11,750 in 2027 instead of the regular $8,000 and $8,500 (IRS Notice 2025-67; Notice 2026-66). This higher tier, created by SECURE 2.0, applies only in the calendar years you turn 60, 61, 62, or 63. In the year you turn 64, the catch-up limit drops back to the regular age-50 amount.",
        "The larger catch-up replaces the regular catch-up; it does not stack on top of it. A 61-year-old in 2026 gets an $11,250 catch-up, not $8,000 plus $11,250. Plans are not required to offer the higher tier, so confirm that yours does before you set a contribution rate that depends on it. If your plan does not offer it, your ceiling at 60 to 63 is the same as at any other age over 50: $32,500 in 2026.",
      ],
    },
    {
      heading: "What is the combined employee and employer 401(k) limit?",
      paragraphs: [
        "The combined limit on annual additions to your 401(k) — your deferrals plus employer matching and profit-sharing contributions and any after-tax employee contributions — is $72,000 in 2026 and $75,000 in 2027, or 100% of your compensation if that is less (IRS Notice 2025-67; Notice 2026-66). Catch-up contributions do not count against this limit, so the true ceiling on money entering the account is $80,000 in 2026 if you are 50 or older ($72,000 plus the $8,000 catch-up) and $83,250 at ages 60 to 63. For 2027 those ceilings are $83,500 and $86,750.",
        "Most employees never reach the combined limit, because it takes a large employer contribution or after-tax contributions on top of a maximum deferral to get there. It matters most for high earners with generous profit-sharing, people making after-tax contributions, and self-employed savers in a solo 401(k) who contribute as both employee and employer. Separately, your plan may only count the first $360,000 of compensation in 2026 ($375,000 in 2027) when it applies a percentage-based match or contribution formula, so a match stated as a percentage of pay stops growing once pay passes that cap.",
      ],
    },
    {
      heading: "What counts toward the 401(k) contribution limit — and what does not?",
      paragraphs: [
        "Pre-tax and Roth elective deferrals count together toward the $24,500 employee limit for 2026, so splitting contributions between the two does not create extra room. Employer matching and profit-sharing contributions do not count toward your employee limit at all; they count only toward the $72,000 annual-additions limit. After-tax employee contributions, where a plan allows them, also count toward annual additions but not toward the employee deferral limit.",
        "Several kinds of money do not count toward either limit. Rollovers from a previous employer's plan or an IRA are not new contributions and do not use up any limit. Repaying a 401(k) loan is not a contribution. IRA contributions have their own separate limit ($7,500 in both 2026 and 2027, plus $1,100 at age 50 or older in 2026), and contributing to an IRA does not reduce how much you may put in a 401(k), or the other way around. One limit that does follow you across jobs is the employee deferral limit: it is per person, not per plan, so if you change jobs or work two jobs with two 401(k)s in 2026, your combined deferrals across both plans cannot exceed $24,500 (plus catch-up if eligible). Tell your new employer's payroll what you already deferred this year so the second plan does not take you over.",
      ],
    },
    {
      heading:
        "Do catch-up contributions have to be Roth if I earn over $150,000?",
      paragraphs: [
        "Yes: for 2026, if your prior-year FICA wages from the employer sponsoring the plan were more than $150,000, any catch-up contribution you make must be a Roth contribution, taxed now rather than pre-tax; for 2027 the wage threshold rises to $155,000 (IRS Notice 2025-67; Notice 2026-66). Only wages from that employer count — income from a second job or self-employment does not trigger the rule — and the test looks at the previous calendar year, so 2026 catch-ups are judged on 2025 wages.",
        "If your wages are at or below the threshold, you may make catch-up contributions pre-tax or Roth, as your plan allows. If you are over the threshold and your plan has no Roth feature, you cannot make catch-up contributions at all until the plan adds one, which is worth confirming with your plan administrator. The rule changes the tax timing of the catch-up, not its size: an affected 55-year-old can still contribute $32,500 in 2026, but the last $8,000 goes in as Roth. Our guide to [maximizing your 401(k) match](/blog/maximize-401k-match) explains how the match interacts with these limits, and the [401(k) calculator](/calculator) lets you model contribution rates against them.",
      ],
    },
    {
      heading: "How much should I contribute per paycheck to max out my 401(k)?",
      paragraphs: [
        "To max out the $24,500 employee limit for 2026 evenly over 26 biweekly paychecks, contribute $942.31 per paycheck; at age 50 or older the $32,500 maximum works out to exactly $1,250 per paycheck, and at ages 60 to 63 the $35,750 maximum is $1,375 per paycheck. Because most payroll systems take a percentage of pay rather than a dollar amount, the percentage you need depends on your salary, as the table shows.",
      ],
      table: {
        caption:
          "Percentage of pay and dollar amount per biweekly paycheck needed to reach the $24,500 employee limit in 2026 (26 paychecks)",
        headers: [
          "Annual salary",
          "Contribution rate to max out",
          "Per biweekly paycheck",
        ],
        rows: [
          ["$60,000", "40.8% of pay", "$942.31"],
          ["$80,000", "30.6% of pay", "$942.31"],
          ["$100,000", "24.5% of pay", "$942.31"],
          ["$150,000", "16.3% of pay", "$942.31"],
        ],
      },
    },
    {
      heading: "When does the IRS announce new 401(k) limits?",
      paragraphs: [
        "The IRS usually announces the next year's 401(k) limits each November, which is why the 2027 limits were published on November 12, 2026, in news release IR-2026-136 and Notice 2026-66, well before they take effect on January 1, 2027. The limits are adjusted for inflation in fixed increments, so in a low-inflation year a limit can stay unchanged — the IRA limit, for example, is $7,500 in both 2026 and 2027.",
        "The November timing is your cue to reset your payroll election before the first paycheck of the new year. Spreading contributions evenly across the year also protects your employer match: many plans match paycheck by paycheck, so hitting the limit in October can mean no contributions, and therefore no match, in November and December unless your plan offers a true-up. If you are deciding how much to contribute rather than how to hit the ceiling, start with the [401(k) calculator on our homepage](/) or the [employer match calculator](/calculator), and see our guide to the [average 401(k) balance by age](/blog/average-401k-balance-by-age) for how your balance compares. When withdrawals eventually begin, the [401(k) withdrawal calculator](/401k-withdrawal-calculator) and [RMD calculator](/rmd-calculator) cover the tax and required-distribution side.",
      ],
    },
    {
      heading: "Sources",
      paragraphs: [
        "2026 limits: [IRS Notice 2025-67](https://www.irs.gov/pub/irs-drop/n-25-67.pdf). 2027 limits: [IRS news release IR-2026-136, November 12, 2026](https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500) and IRS Notice 2026-66. Last updated December 30, 2026. This guide is general education, not financial or tax advice; your plan document and IRS.gov control your situation.",
      ],
    },
  ],
  "average-401k-balance-by-age": [
    {
      heading: "What is the average 401(k) balance by age?",
      paragraphs: [
        "The average 401(k) balance was $167,970 at year-end 2025 among participants in Vanguard-administered defined contribution plans, while the median balance was $44,115, according to Vanguard's How America Saves 2026 report. Fidelity's separate data put the average 401(k) balance at $152,500 as of September 30, 2026, across 26.2 million participants in 27,700 corporate plans. The two figures differ because the firms administer different plans and measure on different dates, but both describe the same reality: balances rise steeply with age, and the average is far above what the typical saver holds.",
        "The table below shows Vanguard's average and median balances by age group at December 31, 2025. Read the median column first: it is the balance of the saver in the middle of each age group, with half above and half below, so it is the fairer picture of what people your age actually have.",
      ],
      table: {
        caption:
          "Average and median 401(k) balances by age, December 31, 2025 (Vanguard, How America Saves 2026)",
        headers: ["Age group", "Average balance", "Median balance"],
        rows: [
          ["Under 25", "$7,259", "$2,234"],
          ["25–34", "$50,261", "$18,732"],
          ["35–44", "$120,742", "$46,919"],
          ["45–54", "$214,991", "$78,730"],
          ["55–64", "$305,006", "$107,269"],
          ["65 and older", "$330,186", "$103,202"],
          ["All participants", "$167,970", "$44,115"],
        ],
      },
    },
    {
      heading: "What does Fidelity report as the average 401(k) balance by age?",
      paragraphs: [
        "Fidelity reported an average 401(k) balance of $152,500 as of September 30, 2026, with average balances by age ranging from $7,600 at ages 20–24 to $283,200 at ages 55–59 and $285,600 at age 70 and older, based on 27,700 corporate defined contribution plans and 26.2 million participants. Fidelity publishes averages only, not medians, so its by-age figures cannot show what the typical saver holds — only the mean, which large accounts pull upward.",
      ],
      table: {
        caption:
          "Average 401(k) balance by age, September 30, 2026 (Fidelity Investments Q3 2026 data)",
        headers: ["Age group", "Average balance"],
        rows: [
          ["20–24", "$7,600"],
          ["25–29", "$28,400"],
          ["30–34", "$57,000"],
          ["35–39", "$90,200"],
          ["40–44", "$132,200"],
          ["45–49", "$178,700"],
          ["50–54", "$235,900"],
          ["55–59", "$283,200"],
          ["60–64", "$276,500"],
          ["65–69", "$276,000"],
          ["70 and older", "$285,600"],
        ],
      },
    },
    {
      heading: "Why is the average 401(k) balance so much higher than the median?",
      paragraphs: [
        "The average 401(k) balance of $167,970 is about 3.8 times the median of $44,115 (Vanguard, How America Saves 2026, year-end 2025) because a minority of very large accounts pulls the mean upward. The median is the middle saver: half of participants have more than $44,115 and half have less. When a distribution is skewed like this, most people are below the average, so comparing yourself with the average alone will make a typical saver feel behind even when they are exactly in the middle of their age group.",
        "Both datasets also measure one plan at one recordkeeper, not a person's total retirement savings. Money in an old employer's 401(k), an IRA, a spouse's account, or a pension is invisible in these tables, so many households hold more in total than any single row suggests. Use the median for your age group as a reality check on peers, and a salary-based target, below, as a check on whether you are on track for your own retirement.",
      ],
    },
    {
      heading: "How much should I have in my 401(k) by age 40?",
      paragraphs: [
        "By age 40, Fidelity's guideline is to have saved about three times your salary for retirement — $240,000 on an $80,000 salary — counting all of your retirement accounts together, not just your current 401(k). The full Fidelity ladder is one times your salary by 30, three times by 40, six times by 50, eight times by 60, and ten times by 67. For comparison, Vanguard's median balance for ages 35–44 was $46,919 at year-end 2025, well below the guideline for most salaries, which shows the guideline is an aspiration rather than a description of typical saving.",
      ],
      table: {
        caption:
          "Fidelity salary-multiple guideline by age, with dollar targets on an $80,000 salary",
        headers: ["By age", "Target (multiple of salary)", "On an $80,000 salary"],
        rows: [
          ["30", "1× salary", "$80,000"],
          ["40", "3× salary", "$240,000"],
          ["50", "6× salary", "$480,000"],
          ["60", "8× salary", "$640,000"],
          ["67", "10× salary", "$800,000"],
        ],
      },
    },
    {
      heading: "What do the Fidelity salary multiples assume?",
      paragraphs: [
        "Fidelity's multiples assume you save 15% of pre-tax income every year from age 25, including any employer match, retire at 67, and have no pension, with savings replacing about 45% of pre-retirement income alongside Social Security. Fidelity itself describes the milestones as a guideline, not a pass-or-fail test, and notes that saving something is better than saving nothing if you fall short of ten times your salary by 67.",
        "Adjust the target to your situation before judging yourself against it. Starting later than 25, planning to retire before 67, or wanting to spend more in retirement all raise the savings rate you need; a pension, a later retirement, or lower planned spending lower it. The multiple also uses your current salary, so a recent large raise makes the target jump even though your past saving was based on lower pay. Treat the ladder as a compass: it tells you the direction and rough distance, not your exact position.",
      ],
    },
    {
      heading: "Am I behind on retirement savings? A worked example",
      paragraphs: [
        "Suppose you are 40, earn $80,000, and have $120,000 saved across all retirement accounts. That is 1.5 times your salary, half of Fidelity's three-times guideline for age 40, so by that measure you are behind — but the gap is closable. If your balance earned a hypothetical 6% a year for the 27 years to age 67, the $120,000 alone would grow to about $578,700, and adding $500 a month ($6,000 a year, at the end of each year) at the same assumed return would add about $382,200, for roughly $960,900 before tax. That is above the ten-times-salary target of $800,000 on a flat $80,000 salary, although in reality your salary, and therefore the target, would usually grow too.",
        "The example uses an assumed 6% return purely to show the arithmetic; markets do not deliver a steady return, and the result is not a forecast or a guarantee. The useful lesson is the shape of the math: at 40, an extra $500 a month has 27 years to compound, which is why raising your contribution rate usually matters more than finding a slightly better investment. Run your own age, salary, balance, and contribution rate through our [401(k) calculator](/calculator) to see where you stand, and check the [2026 and 2027 contribution limits](/blog/401k-contribution-limits) to see how much room you have to increase contributions.",
      ],
    },
    {
      heading: "What should I do if my 401(k) balance is below average?",
      paragraphs: [
        "First, contribute enough to earn your full employer match, because that is the highest-return move available: under a common formula matching 50% of the first 6% of pay, every dollar you contribute up to 6% immediately becomes $1.50 in your account. Vanguard's How America Saves 2026 found the average total contribution rate, employee plus employer, was 12.1% of pay at year-end 2025, and Fidelity suggests saving 15% of pre-tax income including the match. If you are below that, raise your contribution rate by one percentage point at a time — on an $80,000 salary each point is $800 a year, which at a hypothetical 6% annual return over 27 years grows to about $51,000 — and schedule increases to coincide with raises so take-home pay still grows.",
        "Second, look at fees. Costs compound just like returns: $100,000 growing at 7% a year for 30 years becomes about $761,200, but at 6% after a 1% annual fee it becomes about $574,300, a difference of roughly $186,900. You cannot control market returns, but you can choose lower-cost funds where your plan offers them and check whether you are paying for advice or features you do not use. Third, protect what you have saved: avoid cashing out when you change jobs, since a withdrawal before 59½ generally triggers income tax plus a 10% additional tax — the [401(k) withdrawal calculator](/401k-withdrawal-calculator) shows what that costs — and keep beneficiary designations and your contribution rate intact through job changes. Later, the [RMD calculator](/rmd-calculator) can help you plan required withdrawals in retirement.",
      ],
    },
    {
      heading: "Sources",
      paragraphs: [
        "Average and median balances by age: Vanguard, How America Saves 2026 (balances at December 31, 2025). Fidelity average balance, by-age averages, salary multiples, and 15% savings guideline: [Fidelity, Average retirement savings by age](https://www.fidelity.com/learning-center/personal-finance/average-retirement-savings) (Q3 2026 data as of September 30, 2026; 27,700 plans, 26.2 million participants). Contribution limits: IRS Notice 2025-67 and Notice 2026-66. Last updated December 30, 2026. This guide is general education, not financial advice.",
      ],
    },
  ],
};
