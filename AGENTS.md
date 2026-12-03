# Project Guidelines



## Before Making Changes



Before modifying code:



- Inspect the relevant implementation and its dependencies.

- Inspect existing pages, layouts, components, hooks, services, types, and utilities.

- Inspect related backend entities, DTOs, and enums when implementing features that depend on backend data.

- Inspect existing tests to understand the project's testing patterns and conventions.

- Identify existing reusable components before creating new ones.

- Use the existing project structure and implementation as the source of truth.

- Do not assume APIs, component props, type definitions, or behaviors that are not present in the codebase.

- Do not modify any files during analysis or planning tasks unless explicitly requested.



## Figma and UI Implementation



When implementing interfaces based on Figma:



- Use the provided Figma design and screenshots as visual references.

- Use Figma MCP when available to inspect design specifications.

- Follow the existing design system, including colors, typography, spacing, and breakpoints.

- Reuse existing UI components, styles, and design tokens.

- Maintain maximum visual fidelity to the provided design.

- Respect the responsive behavior defined in the design.

- Do not introduce new visual patterns when existing ones can be reused.

- Do not invent missing design details or interactions. Report uncertainties when necessary.



## Components and Pages



When creating or modifying components and pages:



- Follow the existing Next.js App Router architecture and project conventions.

- Reuse existing layouts and shared components whenever possible.

- Keep components focused on a single responsibility.

- Extract reusable components when necessary, avoiding unnecessary abstractions.

- Prefer Server Components by default and use Client Components only when client-side interactivity is required.

- Add `"use client"` only when necessary.

- Follow existing patterns for component props, composition, and file organization.

- Prefer semantic HTML and native element behavior.
- Do not add `aria-label` or `role` attributes by default or solely for compliance; add them only when required for a specific accessibility need or an existing component contract.
- Do not duplicate native semantics with redundant ARIA attributes.

- Do not duplicate existing components or functionality.

- Keep event handlers simple and focused on coordinating existing hooks and services.

- Do not duplicate error handling, request state, or business logic already encapsulated in services or hooks.

- Prefer straightforward React state over refs, flags, or additional abstractions for ordinary UI interactions.

- Before adding a new state variable, ref, effect, or error handler, verify whether the existing implementation already covers that responsibility.



## State Management and Data



When implementing state and data handling:



- Follow the state management patterns already established in the project.

- Use React `useState` for simple local component state when appropriate.

- Avoid introducing global state when local state is sufficient.

- Reuse existing TypeScript types, interfaces, and enums.

- Maintain consistency with backend contracts when applicable.

- Follow existing patterns for API requests, loading states, and error handling.

- Use mock data only when explicitly requested or when backend integration is not part of the task.

- Keep mock data separate from component presentation logic.

- Do not invent API endpoints, response structures, or business rules.

- Prefer `useState` for UI state such as submission progress, loading indicators, disabled buttons, and form interactions.

- Do not use `useRef` to track submission or loading states when `useState` is sufficient.

- Prevent duplicate submissions by disabling the submit button while the request is in progress.

- Avoid redundant state variables, refs, and synchronization mechanisms.

- Use `useRef` only when a persistent mutable reference is genuinely required and cannot be appropriately handled through React state.

- Do not introduce defensive state-management abstractions without a concrete need.



## API Requests and Services



### GET Requests



- All GET requests must be implemented through custom React hooks using the existing `useApi` hook.

- Follow the patterns established by existing hooks in the project.

- Do not create standalone services for GET requests.

- Keep API request logic outside page and presentation components.

- Reuse existing API clients, authentication mechanisms, types, and utilities.

- Handle loading, error, and response states according to the existing `useApi` implementation.

- Do not implement GET requests directly inside components or pages.

- Do not introduce alternative data-fetching libraries or patterns unless explicitly requested.



### Non-GET Requests



- All non-GET requests (POST, PUT, PATCH, DELETE) must have dedicated service functions.

- Follow the existing service structure and naming conventions.

- Each service must handle HTTP requests using `try/catch`.

- Use the existing `handlerError` utility from `utils` inside the service's `catch` block.

- Error handling must return an object containing:

  - `success`: boolean

  - `message`: string

  - `status`: number

- Reuse existing response and error types whenever possible.

- Do not implement HTTP requests directly inside components or pages.

- Do not duplicate error-handling logic already provided by `handlerError`.

- Preserve the existing authentication and Axios configuration.



### Service Consumption and Error Handling



- Services are responsible for catching and normalizing HTTP request errors.

- Components and pages must consume the structured response returned by the service.

- Do not wrap service calls in additional `try/catch` blocks when the service already handles errors and returns a structured result.

- Check the service response's `success` property to determine whether the operation succeeded.

- Handle success and failure states using the returned response, without duplicating the service's error-handling logic.

- Use the existing toast notification system to display success or error messages when appropriate.

- Do not call `handlerError` again in components or pages.

- Only introduce an additional `try/catch` when handling an independent operation that can throw an error not covered by the service's contract.

- Avoid unnecessary error-handling layers, wrappers, and abstractions.



### General Rules



- Inspect `useApi`, `handlerError`, and existing hooks and services before implementing new API requests.

- Use existing implementations as the source of truth for function signatures, return types, and error handling.

- Maintain strict TypeScript typing.

- Do not use `any` or unnecessary type assertions.

- Do not introduce new API abstractions without explicit approval.

- Do not modify `useApi` or `handlerError` unless explicitly requested.

- Follow ESLint, Prettier, and all other project conventions.



## Testing



When creating or modifying tests:



- Follow the testing patterns and libraries already used by the project.

- Test component behavior and user interactions rather than implementation details.

- Mock external dependencies, API requests, and services when necessary.

- Do not mock the behavior of the component or function being tested.

- Reuse existing types, factories, and test utilities.

- Verify important user interactions and state changes.

- Test relevant loading, error, disabled, and selected states when applicable.

- Keep each test focused on one behavior.

- Use descriptive test names.

- Avoid unnecessary abstractions and helper functions unless they significantly reduce duplication.



## Production Code



When a task is scoped to tests:



- Do not modify production code to make tests pass.

- If a requirement conflicts with the current implementation, report the mismatch instead of changing production behavior.

- Do not refactor unrelated code.



When implementation changes are explicitly requested:



- Follow the architecture and patterns already established by existing pages and components.

- Make the minimum changes necessary to satisfy the requirements.

- Do not change unrelated behavior.

- Do not modify shared components in ways that break existing pages.

- Do not introduce new dependencies or architectural patterns without approval.



## Code Style



- Follow the project's existing ESLint and Prettier configuration.

- Follow existing TypeScript conventions and maintain type safety.

- Avoid using `any` unless explicitly justified.

- Follow the naming and file organization conventions already established in the project.

- Use the existing styling solution and design tokens.
- Prefer existing Tailwind CSS utility classes for styling whenever possible.
- Avoid creating new CSS classes, stylesheets, CSS modules, or custom CSS rules when the same result can be achieved with Tailwind utilities.
- Introduce custom CSS only when Tailwind utilities or existing project styles cannot reasonably express the required design or behavior.

- Avoid hardcoded colors, fonts, and spacing values when equivalent design tokens exist.

- Do not add unnecessary comments.

- Do not install new dependencies unless explicitly approved.



## Validation



After making changes:



1. Run the tests relevant to the changed code, when available.

2. Fix issues caused by the changes.

3. Run the project's TypeScript, lint, and formatting validation when applicable.

4. Run the build when appropriate for the scope of the task.

5. Verify responsive behavior and visual consistency for UI changes when browser validation is available.

6. Do not modify unrelated code to resolve failures.

7. If an existing failure is unrelated to the task, report it instead of attempting to fix it.



## Scope



- Modify only files necessary for the requested task.

- Do not perform unrelated refactors.

- Do not introduce new abstractions unless they are necessary.

- Do not install dependencies without explicit approval.

- Do not change existing routes, layouts, or shared behavior unless required.

- Preserve compatibility with existing pages and application flows.

- Report any limitations or unresolved requirements after implementation.



<!-- BEGIN:nextjs-agent-rules -->



**# This is NOT the Next.js you know**



This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.



This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.



<!-- END:nextjs-agent-rules -->