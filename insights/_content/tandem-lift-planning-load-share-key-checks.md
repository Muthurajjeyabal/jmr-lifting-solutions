---
title: Tandem Lift Planning: How to Check Load Share Between Two Cranes
slug: tandem-lift-planning-load-share-key-checks
date: 2026-12-12
author: Muthuraj Jeyabal
category: Lifting Engineering
type: technical
meta_title: Tandem Lift Planning: Load Share and Key Checks | JMR Insights
meta_description: How load is shared between two cranes in a tandem lift, a worked load share example, and the key checks a tandem lift plan should cover.
excerpt: In a tandem lift each crane carries a share of the load, and that share can change as the cranes move. The basic load share maths, a worked example, and the checks a plan should cover.
image: /insights/img/tandem-lift-load-share.svg
image_alt: Two cranes lifting a long load with its centre of gravity offset from the middle, with formulas for each crane's share of the load
related_services: [tandem, crane-rental, oil-gas]
tags: [tandem lift, load share, two crane lift, centre of gravity, lift plan]
sources:
  - BS 7121 series, Code of practice for safe use of cranes (British Standards Institution)
  - Each crane manufacturer's operator manual, including any instructions or restrictions for multi-crane lifting
  - Your client's or company's lifting procedure for critical, complex or multi-crane lifts
---

A tandem lift is a lift where two cranes share one load. It is often the only practical way to lift a long vessel, a pipe spool, a girder or a module that is too long or heavy for a single crane. It is also a lift where small errors in the plan can turn into large errors on the hooks. Many companies and clients treat tandem lifts as critical or complex lifts for that reason, with more detailed planning and closer control than a single-crane lift.

This article covers the basic load share calculation and the main checks that belong in a tandem lift plan.

## Why tandem lifts need extra care

In a single-crane lift, the crane carries the whole load, and the plan checks one crane against one chart line. In a tandem lift:

- Each crane carries only a share of the load, and **the share depends on where the centre of gravity (CG) is** and where the lifting points are.
- The share is **not fixed**. If either crane slews, luffs, travels or lowers differently from the other, the geometry changes, and so does the share.
- Each crane has its own chart, its own radius, its own boom configuration and its own ground conditions. Both must pass.
- The two crane operators cannot see each other's load readings, so the plan has to say how they stay coordinated.

## The basic load share calculation

For a simple tandem lift where both cranes lift at points on a straight line through the load, the static share of each crane follows from moment balance:

```
R_A = W × (L − x) / L
R_B = W × x / L
```

where:

- **W** is the total weight to be carried, including rigging, spreader or lifting beams and any allowance for weight uncertainty
- **L** is the horizontal distance between the two lifting points
- **x** is the horizontal distance from lifting point A to the load's centre of gravity

If the CG is exactly midway (x = L / 2), each crane takes half. If the CG sits closer to crane A, crane A takes more.

## Worked example (illustrative numbers only)

Take a gross weight of **W = 40 t** (load plus rigging), lifting points **L = 10 m** apart, and a calculated CG **x = 4 m** from point A.

- R~A~ = 40 × (10 − 4) / 10 = **24 t**
- R~B~ = 40 × 4 / 10 = **16 t**

The CG is a calculated position, so it is not exact. A plan should test how sensitive the shares are to CG uncertainty. Suppose the real CG could be anywhere from 3.5 m to 4.5 m from point A:

| CG position x | Crane A share | Crane B share |
|---|---|---|
| 3.5 m | 26 t | 14 t |
| 4.0 m | 24 t | 16 t |
| 4.5 m | 22 t | 18 t |

So crane A must be checked for up to **26 t**, and crane B for up to **18 t**, plus each crane's share of the rigging and its own hook block where the chart requires it. Checking each crane only at the "expected" 24 t and 16 t would under-state the demand on each.

Then the standard check for each crane applies: the gross hook load, including its share of rigging and hook block, divided by the chart capacity at that crane's own radius and configuration. Many clients set a lower maximum utilisation for tandem lifts than for single-crane lifts. Use the limit in your client's or company's procedure, not a figure from this article.

## Key checks for a tandem lift plan

**1. Capacity of each crane, at each stage.** Check the chart line for each crane at the actual radius and boom length. If a crane's radius changes during the lift, check the worst point, not only the start or the end.

**2. Load share sensitivity.** Show the range of load share that results from CG uncertainty, unequal sling lengths, differences in hook height and any other source of imbalance.

**3. Movements that change the share.** Slewing, luffing and travelling alter radii and therefore load shares. The plan should state which movements are allowed, in what order, and what the limits are. A lift where both cranes only hoist, with no other movements, is the simplest case to plan and control.

**4. Hook position and side load.** The hooks should hang vertically. If the load moves horizontally while the cranes move, the hook lines tilt and add side load, which most cranes are not designed to carry beyond small limits in the manual.

**5. Rigging and lifting devices.** Spreader beams, lifting frames, slings and shackles must be checked for the loads they will carry in this arrangement, including the worst-case share.

**6. Ground and support.** Outriggers, crawler tracks and mats must be checked for each crane's actual ground loading, which is higher on the crane carrying the larger share.

**7. Wind and environment.** Large long loads catch the wind. State the wind limit and who decides when to stop.

**8. Crane manufacturer's instructions.** Some manufacturers give specific instructions or restrictions for multi-crane lifts. Check the manual for each crane before the plan is finished.

**9. Communication and command.** Name one lift supervisor or lift director. Define the radio channel, the signals and the stop criteria. Both operators need to know who gives the commands.

**10. Trial lift.** Raise the load just clear of its supports and compare the load readings on both cranes with the planned shares. If they differ from the plan by more than the plan's stated limit, lower the load and re-plan.

**11. Exclusion zones and clearances.** Mark the area under and around the load and check clearances for both booms and for the load's swing.

**12. Briefing and abort plan.** Brief everyone involved on the sequence, on the signals and on what happens if one crane stops or the load share goes out of range.

## What the plan should show

A tandem lift plan that is easy to review usually contains:

- The load weight, CG position, source of both, and the allowances applied
- A sketch of the lifting arrangement and the positions of both cranes
- Load share calculation with the sensitivity range
- Each crane's chart capacity, radius, boom configuration and utilisation
- Rigging details with item ratings and calculated loads
- Ground loading information for each crane
- The sequence of operations, including the permitted movements
- Environmental limits, communications, stop criteria and the roles of the people involved
- The reviewer's and approver's names and the revision of the plan

The plan should then be reviewed and approved by the competent person responsible for the lift, such as the client's Appointed Person.

## Summary

A tandem lift is a load share problem first and a crane capacity problem second. The share depends on the CG and the geometry, the geometry changes when the cranes move, and both cranes have to pass at the worst combination. Plan the movements as tightly as the calculation, and confirm the planned shares with a trial lift before going further.

JMR prepares tandem lift plan documentation and the supporting rigging calculations for review by your own Appointed Person. See [tandem lift planning and rigging calculations](/tandem-lift-planning-rigging-calculations.html).
