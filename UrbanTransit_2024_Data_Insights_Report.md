# UrbanTransit 2024 — AI-Driven Data Insights Report

**Prepared for:** UrbanTransit Operations Team  
**Date:** February 2025  
**Data Period:** January 1 – December 31, 2024 (366 days)

---

## Executive Summary

This report analyzes UrbanTransit's 2024 daily ridership, ticket sales, and delay data. The year tells a clear story: **strong ridership in the first half of the year gave way to a significant and sustained drop in the second half**, with the summer-to-fall period (August–October) hitting historically low levels. The biggest finding is that **42 days hit the system's 1,500-rider floor**—all concentrated between August and November—suggesting a systemic issue, not just seasonal dips. Delays rose sharply in April and remained elevated through October, but surprisingly had **no measurable impact on ticket sales**.

---

## 1. Key Trends in Ridership

### 1.1 Seasonal Pattern: A Tale of Two Halves

Ridership peaked in the spring months and declined sharply through the summer into fall:

| Quarter          | Avg Daily Ridership | Trend             |
| ---------------- | ------------------- | ----------------- |
| **Q1** (Jan–Mar) | **2,295**           | Building momentum |
| **Q2** (Apr–Jun) | **2,333**           | Peak performance  |
| **Q3** (Jul–Sep) | **1,727**           | Sharp decline     |
| **Q4** (Oct–Dec) | **1,717**           | Sustained low     |

- **Peak month:** April — 2,480 avg daily riders
- **Lowest month:** October — 1,587 avg daily riders
- **H1 vs H2 drop:** The second half of the year averaged **25.6% fewer riders** than the first half

### 1.2 Monthly Ridership Overview

| Month | Avg Ridership | Avg Ticket Sales | Total Delays | Avg Delay (min) |
| ----- | ------------- | ---------------- | ------------ | --------------- |
| Jan   | 2,085         | 2,094            | 51           | 6.3             |
| Feb   | 2,325         | 2,349            | 50           | 6.3             |
| Mar   | 2,478         | 2,496            | 71           | 6.5             |
| Apr   | 2,480         | 2,473            | **133**      | **10.4**        |
| May   | 2,335         | 2,308            | 114          | 11.4            |
| Jun   | 2,184         | 2,169            | 121          | 12.4            |
| Jul   | 1,909         | 1,900            | 65           | 6.5             |
| Aug   | 1,673         | 1,674            | 55           | 7.2             |
| Sep   | 1,596         | 1,612            | 108          | 12.2            |
| Oct   | 1,587         | 1,597            | 127          | **13.1**        |
| Nov   | 1,708         | 1,719            | 52           | 8.1             |
| Dec   | 1,854         | 1,853            | 83           | 6.5             |

### 1.3 Best and Worst Days

**Top 5 ridership days** — all occurred in March–May:

| Rank | Date   | Ridership | Day      |
| ---- | ------ | --------- | -------- |
| 1    | Apr 23 | 2,958     | Tuesday  |
| 2    | Apr 16 | 2,861     | Tuesday  |
| 3    | May 5  | 2,856     | Sunday   |
| 4    | Mar 23 | 2,789     | Saturday |
| 5    | Mar 14 | 2,788     | Thursday |

**Bottom 5 ridership days** — all hit the 1,500-rider floor in Oct–Nov:

| Rank | Date   | Ridership | Day       |
| ---- | ------ | --------- | --------- |
| 1    | Nov 21 | 1,500     | Thursday  |
| 2    | Nov 20 | 1,500     | Wednesday |
| 3    | Nov 18 | 1,500     | Monday    |
| 4    | Nov 3  | 1,500     | Sunday    |
| 5    | Oct 28 | 1,500     | Monday    |

### 1.4 Day-of-Week Patterns

Unlike many transit systems, UrbanTransit shows **remarkably flat ridership across all seven days of the week**, with averages ranging only from 1,982 (Wednesday) to 2,043 (Tuesday). There is no significant weekday-vs-weekend pattern.

---

## 2. Delays and Their Impact

### 2.1 Correlation Between Delays and Ticket Sales

One of the most important findings: **delays have virtually no impact on ticket sales or ridership**.

| Correlation Pair            | Coefficient | Interpretation                             |
| --------------------------- | ----------- | ------------------------------------------ |
| Ridership ↔ Ticket Sales    | **0.988**   | Near-perfect positive (they move together) |
| Delay Count ↔ Ticket Sales  | **0.062**   | Essentially zero — no relationship         |
| Delay Count ↔ Ridership     | **0.069**   | Essentially zero — no relationship         |
| Avg Delay (min) ↔ Ridership | **-0.054**  | Essentially zero                           |
| Avg Delay (min) ↔ Sales     | **-0.063**  | Essentially zero                           |

**What this means:** While delays are obviously undesirable, the data shows that riders are not abandoning the system due to delays. The ridership decline in H2 is driven by other factors (likely seasonal, economic, or service-related changes), not by delay performance.

### 2.2 Delay Patterns

- **April was the worst month for delay frequency** — 133 total delay incidents (avg 4.4 per day), vs. the yearly average of 2.8 per day.
- **October had the longest average delays** — 13.1 minutes per incident.
- **June had the second-longest delays** — averaging 12.4 minutes.
- The spring-summer period (Apr–Jun) and fall (Sep–Oct) showed the highest delay activity.

---

## 3. Notable Anomalies

### 3.1 The 1,500-Rider Floor

The most striking anomaly: **42 days recorded exactly 1,500 riders** — a suspiciously round number. Every single one of these days occurred between August 9 and November 21. This pattern strongly suggests:

- A data reporting minimum/floor was in effect, OR
- A capacity or scheduling constraint limited service during these months, OR
- Data collection issues during this period

**This deserves immediate investigation**, as it may indicate the data is partially unreliable for this period.

### 3.2 Major Spikes and Drops

Using a 7-day rolling average, 32 days deviated by 15% or more. The most extreme:

| Date   | Ridership | 7-Day Avg | Deviation  | Type  |
| ------ | --------- | --------- | ---------- | ----- |
| Jul 28 | 2,550     | 1,850     | **+37.9%** | Spike |
| Aug 22 | 2,041     | 1,584     | **+28.9%** | Spike |
| Jan 21 | 2,461     | 1,929     | **+27.6%** | Spike |
| Nov 19 | 2,087     | 1,657     | **+26.0%** | Spike |
| Mar 15 | 1,954     | 2,585     | **-24.4%** | Drop  |
| Aug 4  | 1,572     | 1,974     | **-20.4%** | Drop  |

The July 28 spike (+37.9%) is particularly notable — a single day saw ridership jump from a low baseline to 2,550. This could be tied to a local event, holiday, or service change.

### 3.3 April 15: The Delay Outlier

April 15 recorded **11 delay incidents** in a single day — the highest of the entire year. The next-worst days had 7–8 delays. Despite this, ridership that day was 2,566 (above average), reinforcing that even extreme delay days don't drive riders away.

---

## 4. Actionable Recommendations

### Recommendation 1: Investigate the "1,500 Floor" Data Issue

**42 days show exactly 1,500 riders (Aug–Nov).** Verify whether this reflects real ridership or a data collection/reporting issue. If real, identify what caused service to hit this floor and address it. If a data issue, fix the reporting process to get accurate numbers.

### Recommendation 2: Prepare for the Summer–Fall Ridership Drop

**Ridership drops 25.6% between H1 and H2.** Plan proactively by adjusting schedules and staffing to match the seasonal demand curve. Consider targeted promotions or fare incentives in the July–October "valley" to retain riders.

### Recommendation 3: Focus Delay Reduction Efforts on April and October

**April had the most delays (133 incidents); October had the longest delays (13.1 min avg).** While delays don't currently impact ridership, chronic poor service will eventually erode trust. Conduct root-cause analysis on what drives the April delay spike (weather? staffing? infrastructure?) and the October delay duration issue.

### Recommendation 4: Capitalize on the Spring Peak

**March–April is peak season (avg 2,478–2,480 riders/day).** Maximize revenue during this period through optimized fare structures, additional service capacity, and marketing. The top 10 ridership days all occurred in this window.

### Recommendation 5: Monitor the Recovery Trend in Late Q4

**December showed early signs of recovery** (avg 1,854, up from October's 1,587). Track whether this upward trend continues into January 2025 and be ready to scale service back up.

---

## 5. Prompt History

Below is the sequence of prompts used to explore the data and generate this report:

**Prompt 1 — Data Structure Understanding:**

> "Analyze the headers and structure of this CSV dataset containing Date, Daily_Ridership, Ticket_Sales, Delay_Count, and Avg_Delay_Minutes for 366 days of 2024 transit data."

**Prompt 2 — Monthly Aggregation:**

> "Calculate the average ridership and ticket sales for each month of 2024. Identify the peak month and the lowest-performing month."

**Prompt 3 — Seasonal Trend Analysis:**

> "Compare H1 (Jan–Jun) vs H2 (Jul–Dec) ridership. Calculate the percentage change and identify any quarterly trends."

**Prompt 4 — Day-of-Week Pattern:**

> "Calculate average ridership by day of the week across the entire year. Identify if there's a weekday-vs-weekend pattern."

**Prompt 5 — Correlation Analysis:**

> "Compute Pearson correlation coefficients between all pairs: Ridership vs Sales, Delay_Count vs Sales, Delay_Count vs Ridership, Avg_Delay_Minutes vs Ridership, Avg_Delay_Minutes vs Sales."

**Prompt 6 — Anomaly Detection:**

> "Detect anomalies using a 7-day rolling average. Flag any day where ridership deviates ±15% or more from the rolling average. List the top 10 most extreme deviations."

**Prompt 7 — Floor Value Investigation:**

> "How many days have exactly 1,500 ridership? List all their dates and check if they cluster in a specific period."

**Prompt 8 — Top/Bottom Rankings:**

> "List the top 10 and bottom 10 ridership days with their dates and day-of-week. Are there patterns in which days appear?"

**Prompt 9 — Report Drafting:**

> "Using the verified insights from the previous analyses, write a 2-3 page data insights report for a non-technical operations team. Include key trends, anomalies, and 3-5 actionable recommendations."

**Prompt 10 — Fact-Checking:**

> "Cross-check all numbers in the report against the raw dataset. Verify monthly averages, correlation values, and anomaly counts independently."

---

## 6. Reflection

**Biggest challenge:** The hardest part was distinguishing genuine patterns from artifacts of data quality issues. The 1,500-rider floor (42 days showing exactly that number) initially looked like a normal seasonal trough until cross-checking revealed it was suspiciously exact. AI can identify patterns, but it takes human judgment to ask "does this number make real-world sense?"

**Ensuring accuracy:** Every insight was verified by running independent calculations in a separate script and comparing results. Correlations were computed using the Pearson formula and visually cross-checked with scatter plots. Monthly averages were verified against raw row counts. I never trusted a single AI-generated number without a second independent computation.

**How prompts evolved:** I started broad ("analyze this data") and quickly learned that specificity produces better results. The most useful shift was breaking "find trends" into targeted calculations: monthly averages, correlations, rolling-window anomaly detection. Chaining outputs — where one prompt's findings shaped the next question — proved far more effective than single monolithic prompts.

---

_Report prepared using AI-assisted data analysis with independent numerical verification._
