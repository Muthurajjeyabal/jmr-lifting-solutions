---
title: How to Calculate Rigging and Below-the-Hook Weight in a Lift Plan
slug: rigging-below-the-hook-weight-lift-plan
date: 2026-12-12
author: Muthuraj Jeyabal
category: Rigging & Lifting Equipment
type: technical
meta_title: Rigging & Below-the-Hook Weight in a Lift Plan | JMR Insights
meta_description: How to add up below-the-hook weight for a lift plan: hook block, shackles, slings and beams, with a worked example and the checks that follow.
excerpt: The crane does not lift only the load. A practical way to add up everything below the hook, compare it with the crane chart, and check each rigging item against its own WLL.
image: /insights/img/rigging-below-the-hook-weight.svg
image_alt: Diagram of a crane hook with hook block, shackles, sling legs and a spreader beam above a load, with a bracket marking everything below the hook
related_services: [tandem, oil-gas, crane-rental]
tags: [below-the-hook, rigging weight, lift plan, crane capacity, WLL]
sources:
  - BS 7121 series, Code of practice for safe use of cranes (British Standards Institution)
  - "[Lifting Operations and Lifting Equipment Regulations 1998 (LOLER)](https://www.legislation.gov.uk/uksi/1998/2307/contents)"
  - LEEA guidance on lifting equipment and below-the-hook devices
  - Your crane manufacturer's operator manual and load chart notes, and the marking on each item of lifting gear
---

A lift plan that checks the crane against the weight of the load alone is checking the wrong number. The crane lifts the load **and everything between the load and the hook**: shackles, slings, spreader or lifting beams, and in many cases the hook block as well. On small lifts these items look insignificant. On lifts that sit close to the chart they can be the difference between a comfortable utilisation and an unacceptable one.

This article sets out a simple, repeatable way to add up below-the-hook weight and use it in a lift plan.

## What "below the hook" includes

Below-the-hook items are everything that hangs from the crane hook and is not the load itself:

- Slings, chain legs and soft slings, including master links and sub-assemblies
- Shackles, hooks, eyebolts and other connecting hardware
- Spreader beams, lifting beams, lifting frames and similar devices
- Hook block or headache ball, **if the crane chart does not already deduct it**
- Any temporary attachments that stay on the load during the lift

Items **above** the hook, such as the boom, jib and hoist rope, are normally dealt with by the crane manufacturer in the load chart. The exception is the point below.

## Check what the chart already deducts

Crane charts are not all written the same way. Some deduct the hook block and some of the hoist rope before giving the capacity. Others expect you to treat those items as part of the load. Stowed jibs, extra counterweights and auxiliary hoists can also change what is deducted.

Do not assume. Read the notes on the chart and the operator manual for that exact crane and configuration, and write down in the lift plan which items you have treated as part of the load. The mistake to avoid is counting the hook block twice, or not at all.

## Step 1: start with the load weight, and say where it came from

Record the load weight and its source: a manufacturer's datasheet, a weighbridge ticket, a certified weight, or a calculated estimate. The source matters because it tells you how much to trust the number.

- A weighed or certified weight needs little allowance.
- A weight taken from a drawing, or calculated, may need an allowance for contents, coatings, fixings or tolerance.
- A weight that is only an estimate needs a larger allowance, or should be confirmed before the lift goes ahead.

Many companies set the allowance in their own procedure. Use the value in your client's or your company's procedure, not a number from an article.

## Step 2: list every rigging item with its weight

Take each item from its own marking, tag, certificate or the manufacturer's data. Do not guess from catalogue sizes if the item is in front of you. List quantity and unit weight, then multiply.

## Step 3: add up the gross hook load

The gross hook load is what the crane actually carries:

```
Gross hook load = load + weight allowance + rigging + hook block (if not deducted by the chart)
```

Then compare it with the capacity on the correct line of the load chart for the working radius, boom length and configuration. Utilisation is the gross hook load divided by that chart capacity.

## Worked example (illustrative numbers only)

Consider a package declared at 8,000 kg, lifted with a spreader beam, two top sling legs, two bottom slings and four shackles. The numbers below are examples to show the method, not recommended values.

| Item | Qty | Unit weight (kg) | Total (kg) |
|---|---|---|---|
| Load (from datasheet) | 1 | 8,000 | 8,000 |
| Weight allowance (example: 5% of load) | 1 | 400 | 400 |
| Spreader beam | 1 | 450 | 450 |
| Top sling assembly (two legs) | 1 | 60 | 60 |
| Bottom slings | 2 | 25 | 50 |
| Shackles | 4 | 8.5 | 34 |
| Hook block (only if the chart does not deduct it) | 1 | 300 | 300 |
| **Gross hook load** | | | **9,294** |

Suppose the chart shows 12.5 t at the planned radius (again, an example figure). Utilisation is 9.294 ÷ 12.5, which is about 74%. Without the rigging and hook block, the load alone would have looked like 64% (8.0 ÷ 12.5). That ten-point difference is exactly what a load-only check misses.

## Step 4: check each item against its own rating

The crane chart is only one check. Every item in the chain has its own working load limit (WLL), and each needs to be checked for the load it actually carries.

For a symmetrical two-leg sling, the tension in each leg depends on the angle:

```
Leg tension = W / (n × sin θ)
```

where W is the load carried, n is the number of legs sharing it, and θ is the angle of each leg to the horizontal.

In the example, the top slings carry everything below them: the load, the allowance, the spreader beam, the bottom slings and the shackles, a total of about 8,934 kg. With two legs at 60° to the horizontal:

- Leg tension = 8.934 ÷ (2 × 0.866) ≈ **5.16 t per leg**
- At 45° the same load gives 8.934 ÷ (2 × 0.707) ≈ **6.32 t per leg**

A flatter sling angle raises leg tension quickly. Compare the result with the sling's WLL **for that configuration and angle**, as marked by the manufacturer, and do the same for shackles, master links and the spreader beam. A spreader beam rating also depends on where the load's centre of gravity sits, so check the beam's rating for the actual lifting arrangement rather than its headline figure.

If the sling arrangement uses more than two legs, do not assume all legs share the load equally. A common conservative approach is to assume that fewer legs are carrying the load than are fitted. Follow your company or client procedure on how many legs may be counted.

## Common mistakes

- **Counting only the load.** Rigging and the hook block go missing from the sum.
- **Counting the hook block twice**, or not at all, because the chart basis was not read.
- **Using a catalogue weight** instead of the weight of the actual item in use.
- **Using the wrong unit.** Mixing kg and tonnes inside one table is easy when copying from several documents.
- **Forgetting temporary items**, such as additional shackles, softeners or beam extensions that stay on during the lift.
- **Treating the load weight as exact** when it came from an old drawing, or when the load may hold liquid, debris or packing material.
- **Checking the crane but not the rigging**, or the reverse.

## A short checklist for the lift plan

1. State the source and reliability of the load weight, and the allowance you applied.
2. List every below-the-hook item with quantity, unit weight and source.
3. State what the crane chart deducts and what you added.
4. Show the gross hook load and the utilisation at the working radius.
5. Show the leg or item load for each piece of rigging against its marked WLL.
6. Have the plan reviewed and approved by the competent person responsible for the lift.

If you need this prepared as a documented calculation, JMR prepares rigging calculations and lift plans for review by your own Appointed Person. See the [tandem lift planning and rigging calculations](/tandem-lift-planning-rigging-calculations.html) page for what is included.
