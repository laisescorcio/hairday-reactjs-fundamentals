# Hair Day

A responsive web application for managing hair salon appointments, developed as part of the Rocketseat React training program.

## About

Hair Day simplifies appointment management, allowing users to schedule, view, and cancel appointments through an intuitive interface based on a Figma design.

The project focuses on React fundamentals, reusable components, state management, accessibility, and separation of concerns.

## Live Demo

[Access Hair Day](https://hairday-reactjs-fundamentals.vercel.app/)

[Design System](https://hairday-reactjs-fundamentals.vercel.app/design-system)

## Preview

![Hair Day application preview](./docs/hairday-preview.png)

## Design Reference

The user interface was developed based on the original Figma design provided by Rocketseat.

Although the official challenge solution contains some visual differences, this implementation prioritizes fidelity to the original Figma design, including typography, spacing, colors, component sizing, and layout.

Additional improvements were made to responsive behavior, accessibility, and usability.

- [Original Figma Design](https://www.figma.com/design/QATzcFVL6rheA0IKdxJ51r/Plataforma-de-agendamento--Community-?node-id=3-809)
- [Official Challenge Solution](https://hair-day-challenge-solution.vercel.app/)

## Features

- Create and cancel appointments.
- Filter appointments by date.
- Group appointments into morning, afternoon, and evening periods.
- Disable unavailable time slots.
- Prevent duplicate appointments.
- Prevent appointments on past dates.
- Automatically reset the form after scheduling.
- Persist appointments using Local Storage.
- Display empty states.
- Responsive layout for mobile and desktop.
- Dedicated Design System page.

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- Class Variance Authority (CVA)
- React Router
- SVGR
- ESLint
- pnpm

## Technical Highlights

- **Component-based architecture:** reusable UI components and feature-based folder organization.
- **Design System:** consistent typography, buttons, inputs, icons, and component variants.
- **Custom hooks:** centralized appointment management through `useAppointments`.
- **State management:** lifting state up, derived state, and functional state updates.
- **Separation of concerns:** separation between presentation, business logic, and utility functions.
- **Type safety:** shared TypeScript interfaces and utility types.
- **Accessibility:** semantic HTML, associated form labels, and accessible icon buttons.
- **Error handling:** defensive handling of Local Storage read and write operations.

## Getting Started

### Prerequisites

- Node.js
- pnpm

### Installation

Install the project dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

### Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the development server |
| `pnpm lint` | Run ESLint |
| `pnpm build` | Check TypeScript and generate the production build |
| `pnpm preview` | Preview the production build |

## Quality Checks

- ESLint validation.
- TypeScript compilation.
- Production build.
- Manual functional testing.
- Responsive layout testing.

## Project Context

This project was developed as a practical challenge from Rocketseat's React training program, with additional features and architectural improvements beyond the original requirements.
