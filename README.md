# Personalized Workout & Diet Planner with AI

> A personalized workout and diet planner for students, designed around a construction-blueprint metaphor.

THE BUILD helps students create practical fitness plans around the conditions they actually have: available equipment, weekly food budget, diet type, cuisine preference, food access, and class schedule.

## What the prototype does

- Guides the user through a five-step **Site Survey**.
- Generates a combined weekly **Blueprint** with workout sessions and meal plans.
- Filters workouts by the equipment selected in the survey.
- Selects meal templates by diet type: vegetarian, eggetarian, non-vegetarian, or vegan.
- Shows meals as a **Bill of Materials (BOM)** with quantity, local cost, protein, carbohydrates, and fat.
- Calculates a daily budget cap from the weekly budget and highlights over-budget plans.
- Allows an exercise or meal-material swap without recreating the complete plan.
- Records a weekly **Site Inspection**: body weight, workout completion, diet adherence, and notes.
- Shows progress through an SVG **Elevation Tracker** building animation.
- Saves the survey and generated blueprint in browser `localStorage`.
- Supports keyboard focus states, reduced motion, and responsive layouts down to a 375px viewport.

## Current scope

This repository contains a functional client-side prototype.

The current plan generator is a transparent **rule-based constraint engine**, not a live LLM integration. It uses the supplied survey inputs to select permitted exercises, diet-compatible food templates, targets, and budget calculations. The interface is designed to support a future server-side AI “Foreman” that returns validated structured plan data.

It is not a medical, nutritional, or clinical recommendation service.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 19, JavaScript, JSX |
| Development/build | Vite |
| Styling | Custom CSS with blueprint design tokens |
| Icons | Lucide React |
| Persistence | Browser `localStorage` |
| Visuals | Hand-built SVG elevations and progress tracker |

## Project structure

```text
AI_fitness_builder/
├── index.html          # Vite HTML entry point and font imports
├── package.json        # Scripts and dependencies
├── src/
│   ├── main.jsx        # Components, plan logic, state, routes, SVG visuals
│   └── styles.css      # Blueprint design system and responsive styling
└── README.md
