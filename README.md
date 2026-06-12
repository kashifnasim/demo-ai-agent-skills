# Demo AI Agent Skills: User Portal

A small React + Vite demo project for the Lunch & Learn presentation: **"Building AI Agents and Skills That Live in Your Codebase."**

The app is a simple user portal dashboard powered only by local JSON files. It displays a user profile, account summary, recent activity, support tickets, and notifications.

The starting app intentionally does **not** include an Employees section. That section is meant to be created live during the presentation from a prompt that uses `AGENTS.md` and the reusable Skills.

## Why This Project Exists

This project demonstrates how repository-level instructions and reusable Skills can guide AI tools like Codex, Claude, Cursor, and Copilot.

Instead of relying on one long prompt every time, the project keeps shared guidance close to the code:

- `AGENTS.md` explains the project rules and engineering expectations.
- `skills/` contains reusable task instructions for common work.
- `src/data/` keeps demo data local and easy to inspect.
- `src/components/` keeps dashboard sections small and reusable.

## How AGENTS.md Helps

`AGENTS.md` acts like a team handbook for AI coding tools. It tells the AI what kind of app this is, which stack to use, what patterns to follow, and what not to add.

For this demo, the most important rules are:

- Use React functional components.
- Use TypeScript.
- Use Tailwind CSS.
- Load data only from local JSON files.
- Do not add backend or API calls.
- Keep new UI sections componentized.
- Keep the interface clean and dashboard-style.

## How Skills Work

Skills are reusable instruction files for common tasks. Each folder in `skills/` has a `SKILL.md` file that describes how an AI assistant should complete a specific type of work.

This project includes Skills for:

- Adding a new User Portal section.
- Improving dashboard UI.
- Adding a JSON-powered dashboard section.
- Creating dashboard summary cards.
- Creating searchable, sortable data tables.
- Reviewing changes against project rules.

During the presentation, you can ask an AI tool to use a specific Skill. The Skill gives the tool a repeatable process to follow, which makes the output more predictable across the team.

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Demo Prompts

### Prompt 1

“Read AGENTS.md and explain the rules of this project.”

### Prompt 2

“In the user portal, create a new Employees section.

Use the existing repository instructions:
- Read AGENTS.md

Use these skills:
- skills/create-user-portal-section/SKILL.md
- skills/add-json-data-section/SKILL.md
- skills/cards-skill/SKILL.md
- skills/data-table-skill/SKILL.md

Requirements:
- Add local employee data in src/data
- Add summary cards for Total, Active, On Leave
- Add a searchable, sortable employee table
- Columns: Name, Email, Role, Department, Status
- Follow existing Tailwind spacing and component patterns
- Do not add a backend or API calls
- Do not add new packages”

### Prompt 3

“Use the improve-ui skill and make the User Portal look more like a polished SaaS dashboard.”

### Prompt 4

“Use the add-json-data-section skill and add a simple Product Usage section from a new JSON file.”

### Prompt 5

“Use the code-review skill and review whether the latest changes follow AGENTS.md.”
