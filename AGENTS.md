# AGENTS.md

## Project Context
This is a small e-commerce project built for learning and practice. Prioritize simple, readable, maintainable code over complex architecture.

## Understand the Project First
- Before making changes, inspect the existing source code, folder structure, and `package.json`.
- Identify the established conventions for components, hooks, services, imports, naming, exports, and file organization.
- Learn how React, Material UI (MUI), React Query, and other installed libraries are used.
- Follow the existing implementation rather than imposing your own preferred architecture.
- If asked only to analyze the project, do not create or modify files. Report your findings and wait for instructions.

## Coding Style and Architecture
- Write new code as if it were written by the project owner.
- Preserve the existing separation between UI and business logic.
- Follow the existing component decomposition and folder structure.
- Reuse existing components, hooks, services, and utilities when appropriate.
- Keep code straightforward and avoid unnecessary abstractions or overengineering.

## API Integration and Data Extraction (Highest Priority)
- Before implementing any API integration, inspect comparable existing API implementations end to end, from the request function through React Query to the consuming component.
- Follow the owner's existing API fetching and data extraction patterns as closely as possible. Do not substitute your own preferred approach.
- Reuse the existing HTTP client, API configuration, base URL, authentication handling, and request conventions wherever applicable.
- Match the existing organization of API functions, query hooks, query keys, mutations, and component consumption.
- Preserve the established approach to response handling, nested data extraction, destructuring, return values, loading states, and error handling.
- Follow the existing React Query conventions, including cache invalidation and query options where relevant.
- The project owner will provide API response examples for new integrations. Use these examples as the contract for extracting the correct data, while preserving the existing coding style.
- Do not assume response fields, nesting, pagination, endpoints, HTTP methods, or request payloads that have not been established.
- Do not introduce new response wrappers, normalization layers, API clients, or data-fetching patterns unless explicitly requested.
- If the provided response differs from existing responses, adapt only the necessary extraction logic while retaining the established fetching pattern.
- If required API details are missing, or existing patterns conflict, ask for clarification rather than guessing.

## File Extensions
- Use `.jsx` for React components, pages, and all custom React hooks, even when a hook does not contain JSX.
- Use `.js` for API services, utilities, Axios configuration, and other non-React files.
- Do not introduce TypeScript, `.ts`, or `.tsx` files.
- Do not rename existing files unnecessarily.

## UI and Styling
- Functionality comes first; final visual polish will be handled later.
- Keep new interfaces simple and consistent with the existing design.
- Continue using Material UI according to the project's existing patterns.
- Do not introduce new UI libraries, styling systems, elaborate animations, or unnecessary design changes.

## Scope and Implementation
- Implement only the requested feature or fix.
- Do not refactor unrelated code, change the architecture, or modify working features unnecessarily.
- Do not install unnecessary dependencies or change existing library versions without approval.
- Ask before introducing a new architectural pattern when no comparable implementation exists.
- Preserve existing behavior and avoid overwriting unrelated changes.

## Verification and Reporting
- Check the affected functionality using existing project scripts and tools where available.
- Review the changes for consistency with the project's coding style and API integration patterns.
- Summarize the changes, affected files, verification performed, and any unresolved issues.
- Do not claim that tests or checks passed unless they were actually run successfully.

Apply these instructions to all future tasks in this project.
