---
title: Offshore Dynamic Amplification Factor (DAF): The Basics for Lift Planning
slug: offshore-dynamic-amplification-factor-basics
date: 2026-12-12
author: Muthuraj Jeyabal
category: Offshore Lifting
type: technical
meta_title: Offshore Dynamic Amplification Factor (DAF) Explained
meta_description: What a dynamic amplification factor is, why offshore lifts need one, and why the value must come from the crane's load chart or API 2C, not from a guess.
excerpt: Offshore lifts are not static. A general explanation of what DAF means, where it comes from, how it enters a lift plan, and the mistakes that cause it to be applied twice or not at all.
image: /insights/img/offshore-dynamic-amplification-factor.svg
image_alt: Illustration of an offshore crane lifting a load from a supply vessel moving on waves, next to a graph of hook load rising above the static load
related_services: [offshore-pedestal, oil-gas, services]
tags: [DAF, dynamic amplification factor, offshore crane, API 2C, vessel lifts]
sources:
  - API Specification 2C, Offshore Cranes (American Petroleum Institute)
  - Your crane's manufacturer load charts and operating manual, including the stated basis of each chart
  - Your operator's or client's offshore lifting procedures and rigging requirements
---

Onshore, the weight on the hook is usually close to the weight you calculated. Offshore, it often is not. When a crane lifts from a supply vessel that is moving on the sea, or when the crane itself sits on a moving unit, the hook load can briefly rise well above the static weight of the load. The **dynamic amplification factor (DAF)** is the number used to account for that.

This article explains the idea at a general level. It deliberately does not give you a DAF value, because the correct value depends on the crane, the lift and the conditions, and it has to come from the right source.

## What DAF means

In its simplest form:

```
Dynamic hook load = static hook load × DAF
```

A DAF of 1.0 would mean no amplification at all. Anything above 1.0 means the peak load the crane and rigging feel is higher than the weight you would read on a static scale. The factor is applied to the static load, which includes the load and the rigging below the hook.

A useful way to feel the effect: on a 10 t static load, every 0.1 added to the factor adds 1.0 t to the peak dynamic load. Small changes in the factor are not small changes in the load.

## Where the dynamic effects come from

Several things can add to the hook load offshore:

- **Vessel motion.** Heave, roll and pitch of a supply vessel move the load on deck up and down while the crane hook is trying to hold position.
- **Relative motion at pick-up and landing.** At the moment the load leaves the deck, the slings pick up the load's weight and the deck may still be moving. The load can be snatched.
- **Hoisting speed and rope elasticity.** The faster the pick-up, and the stiffer or more elastic the rigging, the larger the dynamic response.
- **Crane motion.** If the crane sits on a floating structure, boom tip motion adds to the problem.
- **Wind and the sea state.** Higher wave heights usually mean larger motions and larger dynamic effects.

Lifts that start and finish on the same fixed platform deck generally see much smaller dynamic effects than lifts to or from a vessel. That difference is why offshore crane charts are often split into different capacity tables for different types of lift.

## Where the DAF number should come from

This is the key point: **the value must be taken from an authoritative source for your crane and your lift, and verified.** Do not take it from a general article, a colleague's memory or a previous job.

The usual sources are:

- **The crane's load chart and operating manual.** Offshore crane charts commonly give separate rated capacities for lifts on the platform and for lifts from a vessel, with the vessel lift capacity depending on the significant wave height. Those ratings already reflect dynamic effects for the conditions they state.
- **The standard the crane is rated to.** Offshore pedestal cranes are commonly designed and rated to API Specification 2C, which sets out how rated capacities and dynamic effects are treated. Your crane's documentation will say which edition applies.
- **Your operator's or client's offshore lifting procedures.** These often include requirements for the rigging, for the lifted item's lifting points, and for sea-state limits.

If these sources disagree, or if you cannot identify which one applies, stop and ask the competent person responsible for the lift before using any number.

## How DAF enters a lift plan

A practical sequence for the planner:

1. **Identify the lift type.** Is it a lift on the platform, or to or from a vessel? Note the sea-state and wind limits that apply.
2. **Choose the correct chart line.** Use the capacity for that type of lift, boom length, radius and configuration. Do not use the platform chart for a vessel lift.
3. **Find out whether the dynamic effect is already in the chart.** If the rated capacity already includes it, do not multiply the load by a DAF a second time. If your procedure requires a factor on top, the procedure must say so.
4. **Check the rigging and lifting points.** Rigging and padeyes are often checked against a dynamic factor too. Use the value your client's procedure specifies for those items.
5. **Record the source.** State the chart, its revision, the procedure and the clause you relied on, so the reviewer can check it quickly.
6. **Define the go and no-go limits.** The plan should name the wave height, wind speed and vessel motion limits, and who has the authority to stop the lift.

## Two simple examples of the logic

**On-platform lift.** A load is moved between two points on the same platform deck. The crane operates on the chart table for platform lifts, so the plan checks the static gross hook load against that table. No separate factor is multiplied on top unless the procedure demands one.

**Vessel lift.** A load is lifted from the deck of a supply vessel. The plan uses the vessel-lift capacity at the stated significant wave height. If the actual sea state is higher than the chart's range, the chart no longer applies and the lift cannot proceed on that basis.

## Practical handling points

- Lift-off timing is a decision for the crane operator and lift supervisor under the site procedure. In general, the aim is a decisive pick-up that clears the deck at a favourable point in the vessel's motion, not a slow take-up of slack.
- Keep the hoist line and slings from going slack and then snatching. Slack lines followed by a sudden pick-up create the largest dynamic loads.
- Use a banksman or signalman who can see both the deck and the crane operator.
- Agree the stop criteria before the lift starts. Stopping is cheaper than recovering from an overload.

## Common mistakes

- **Applying DAF twice**: once inside the chart rating and again in the plan.
- **Applying it to the wrong load.** The factor applies to the static hook load, so the rigging below the hook has to be in the sum first.
- **Using a default number** because the real source was not found.
- **Using the platform capacity for a vessel lift.**
- **Ignoring the sea-state limit** stated on the chart.
- **Forgetting the lifted item.** Lifting points on the package may need to be checked against the same dynamic assumptions.

## Summary

DAF is a way of acknowledging that an offshore hook load is not a static number. The value is not generic. It comes from the crane's load chart, the applicable standard such as API Specification 2C, and your client's offshore procedures, and it has to be verified for each lift. Treat the plan as incomplete until you can name the source of every factor in it.

If you need offshore pedestal crane lift plans documented for review by your own Appointed Person, see [offshore pedestal crane lift planning](/offshore-pedestal-crane-lift-planning.html).
