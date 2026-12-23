---
title: "Lesson 07: Calculate Weight from Dimensions"
slug: lesson-07-calculate-weight-from-dimensions
date: 2026-12-22
author: Muthuraj Jeyabal
category: Lifting Safety & Best Practices
type: technical
meta_title: "Lesson 07: Calculate Weight from Dimensions | JMR Insights"
meta_description: "Lesson 7 of the A–Z Lifting course: calculate load weight from dimensions (steel 7.85 t/m³), with worked examples, mm-to-m mistake, checklist and quiz."
excerpt: "Lesson 7 of 66 in the JMR A–Z Lifting & Rigging course. How to calculate load weight from dimensions when no drawing or load cell is available, using steel density 7.85 t/m³."
image: /insights/img/lesson-07-calculate-weight-from-dimensions.svg
image_alt: Calculate weight from dimensions using Weight equals Volume times Density, with a worked steel plate example (3.0 m x 2.0 m x 25 mm = 1.18 tonnes), key densities table, and the 25 mm vs 250 mm decimal mistake
related_services: [services, oil-gas]
tags: [weight calculation, steel density, 7.85 t/m3, volume times density, rigging calculations, lifting course, lesson 07]
sources:
  - BS 7121 series, Code of practice for safe use of cranes (British Standards Institution)
  - "[Lifting Operations and Lifting Equipment Regulations 1998 (LOLER)](https://www.legislation.gov.uk/uksi/1998/2307/contents)"
  - LEEA Code of Practice for the Safe Use of Lifting Equipment (Lifting Equipment Engineers Association)
---

*Lesson 7 of 66 in the JMR A–Z Lifting & Rigging course. Module 1: Basics.*

← Previous lesson: [Lesson 06: Load Estimation Methods](/insights/lesson-06-load-estimation-methods/)

In [Lesson 06](/insights/lesson-06-load-estimation-methods/) we covered five ways to find the real weight of a load before you lift. When there is **no drawing, no nameplate, no weighbridge ticket, and no load cell on site**, you must measure the load carefully and calculate its weight from its dimensions and material density.

## The core formula

Every weight calculation from dimensions starts with one simple formula:

**Weight (t) = Volume (m³) × Density (t/m³)**

Before you multiply anything, follow one strict rule: **convert every single measurement into metres first.** Steel plates, pipe walls and beam flanges are usually measured in millimetres. Divide millimetres by **1,000** to get metres (for example, **25 mm = 0.025 m**).

## Four key densities every rigger should memorise

| Material | Density (t/m³) | Density (kg/m³) | Notes |
| --- | --- | --- | --- |
| **Carbon steel** | **7.85** | 7,850 | Most common offshore & onshore structural load |
| **Reinforced concrete** | **2.50** | 2,500 | Plain concrete is ~2.40; use 2.50 conservatively for rebar |
| **Aluminium** | **2.70** | 2,700 | Roughly one-third the density of steel |
| **Fresh water** | **1.00** | 1,000 | Seawater is **1.025 t/m³** (matters for flooded tanks) |

*Tip:* For **carbon steel plates**, there is a quick mental shortcut: **1 m² of 1 mm thick steel weighs 7.85 kg.** Multiply area (m²) × thickness (mm) × 7.85 kg to cross-check your calculator.

## Worked example 1: Solid steel plate

A carbon-steel deck plate measures **3.0 m long**, **2.0 m wide**, and **25 mm thick**.

1. Convert thickness to metres: **25 mm ÷ 1,000 = 0.025 m**
2. Volume: **V = 3.0 × 2.0 × 0.025 = 0.15 m³**
3. Weight: **0.15 m³ × 7.85 t/m³ = 1.1775 t → 1.18 tonnes** (1,178 kg)

Quick shortcut check: 6 m² × 25 mm × 7.85 kg = 1,177.5 kg = **1.18 t**. Matches exactly.

## Worked example 2: Reinforced concrete counterweight block

A precast reinforced concrete block measures **2.0 m × 1.5 m × 1.0 m**.

1. Volume: **V = 2.0 × 1.5 × 1.0 = 3.0 m³**
2. Weight (using conservative reinforced concrete density 2.5 t/m³): **3.0 × 2.5 = 7.5 tonnes**

Using plain concrete density (2.4 t/m³) would give 7.2 t. When you cannot confirm the rebar percentage, using **2.5 t/m³** keeps your calculation on the safe side.

## Worked example 3: Hollow steel pipe

An offshore carbon-steel pipe has an outer diameter (**OD**) of **500 mm (0.50 m)**, wall thickness **20 mm (0.02 m)**, and length **6.0 m**.

1. Inner diameter: **ID = 0.50 − 2 × 0.02 = 0.46 m**
2. Steel cross-sectional area (outer circle minus inner bore):
   **A = (π / 4) × (0.50² − 0.46²) = 0.7854 × (0.25 − 0.2116) = 0.03016 m²**
3. Steel volume: **V = 0.03016 × 6.0 = 0.181 m³**
4. Bare steel weight: **0.181 × 7.85 = 1.42 tonnes**
5. Add **10% contingency** for weld metal, coatings, flanges and mill rolling tolerance: **1.42 × 1.10 = 1.56 t → round up conservatively to 1.6 tonnes.**

## Common mistake to avoid: mm vs m decimal error

The single most dangerous calculation error on site is **misplacing the decimal point when converting millimetres to metres**:

- A **25 mm** steel plate (3.0 m × 2.0 m) has thickness **0.025 m** → **1.18 t**.
- A **250 mm** steel slab of the same footprint has thickness **0.250 m** → **11.80 t**.

Reading 250 mm as 0.025 m makes an **11.8-tonne slab** look like **1.18 tonnes** — hiding **10 times the real weight!** Always divide millimetres by **1,000**, double-check the order of magnitude, and add **10–20% contingency** for welds, stiffeners, coatings, and tolerances. If the load could contain trapped water, oil, mud, or internal parts, account for those too.

## Pre-lift dimension calculation checklist

- [ ] Measure length, width, height, diameter and wall thickness with a verified tape or calliper.
- [ ] Convert **all** dimensions to metres (**mm ÷ 1,000**) before multiplying.
- [ ] Confirm whether the item is **solid or hollow** (and whether a hollow item is empty or holds fluid/debris).
- [ ] Use the correct conservative density (steel **7.85 t/m³**, reinforced concrete **2.5 t/m³**, aluminium **2.7 t/m³**, water **1.0 t/m³**).
- [ ] Add **10–20% contingency** and round **up**, never down.
- [ ] Add the weight of all rigging gear and the hook block (covered in Lesson 09) to obtain the total hook load.

Tools: [JMR Lifting Calculator on Google Play](https://play.google.com/store/apps/details?id=com.jmrlifting.calculator) and [JMR LiftPro](https://liftplan.jmrlifting.com/).

## Quick quiz

Try these before reading the answers.

1. What is the density of carbon steel in t/m³ and kg/m³?
2. A steel plate is 3.0 m × 2.0 m × 25 mm. What is its volume in m³ and its weight in tonnes?
3. A reinforced concrete block is 2.0 m × 1.5 m × 1.0 m. What conservative weight should you use?
4. Why must you add 10–20% contingency to a calculated weight?

**Answers**

1. **7.85 t/m³** (or **7,850 kg/m³**).
2. Volume = 3.0 × 2.0 × 0.025 = **0.15 m³**. Weight = 0.15 × 7.85 = **1.18 tonnes** (1,178 kg).
3. Volume = 3.0 m³ × 2.5 t/m³ = **7.5 tonnes**.
4. To cover welds, coatings, stiffeners, fittings, mill rolling tolerances, and small measurement inaccuracies — keeping the crane and rigging safely within WLL.

## Next lesson

**Lesson 08: Centre of gravity — which sling takes more load.** We calculate how an offset centre of gravity shifts load unevenly between two slings (already live on YouTube: [Watch Lesson 08](https://www.youtube.com/watch?v=a7KWTKM1qig)).

Then: **[Lesson 09: Total Hook Load = Load + Rigging + Hook Block](/insights/lesson-09-total-hook-load/).** We add the rigging gear and the hook block to the net load before checking the crane load chart.

Prefer a quick recap? [Watch the Lesson 07 Short on YouTube](https://www.youtube.com/watch?v=MmpIyGLMT7U).

> This article is general educational guidance for beginners and is not a substitute for your company procedures, the lift plan, the crane manufacturer's instructions, applicable regulations or the advice of a competent person. Always follow your company procedures, crane load charts, and approved lift plan.
