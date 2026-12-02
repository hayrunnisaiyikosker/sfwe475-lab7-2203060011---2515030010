# Task Board: Week 7 Lab Starter

SFWE475 Advanced Web Programming. Chapter 7: Integration and Feature Polish.

This Task Board is nearly working, but it has bugs. Your job in the lab is to find each one with the method from the lecture, not by guessing.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Useful commands: `npm run typecheck` and `npm run build`.

## The method

1. Reproduce the bug on demand.
2. Find the boundary: browser to server, input to schema, server to client, action to store, store to screen.
3. Check both sides of that boundary.
4. Fix the cause, not the symptom.
5. Re-test with the smoke test.

## Smoke test (do this first, and after every fix)

1. Open /tasks: the list renders with no console errors.
2. Add a valid task: it appears at once.
3. Refresh the page: the task is still there.
4. Submit an empty title: a clear error appears next to the field.
5. Open a task by clicking its title: the detail page loads.
6. Repeat the form steps using only the keyboard.

## Tiers

- **Core:** fix every bug the smoke test finds.
- **Stretch:** make errors accessible (linked to the field and announced), add an empty state, and a loading state.
- **Challenge:** disable the button while saving, and write a short note for each bug in `docs/bugs.md`: symptom, boundary, cause, fix.

## Where things live

| Idea | File |
|---|---|
| Zod schema and Task type | lib/schemas.ts |
| In-memory store | lib/store.ts |
| Server Action | app/tasks/actions.ts |
| List page | app/tasks/page.tsx |
| Detail page | app/tasks/[id]/page.tsx |
| Form and card (client) | components/ |


## lab work
1. Bug 1: 500 error on /tasks
- **Reproduce:** Open http://localhost:3000/tasks → red error box / 500
- **Boundary:** Server to client
- **Cause:** `TaskCard.tsx` uses `useState` but is missing `'use client'`, so Next.js renders as a Server Component, and hooks cannot run there.
- **Fix:** Added `'use client';`to the `components/TaskCard.tsx`

2. Bug 2: Task disappears after refresh
- **Boundary:** Browser to server
- **Cause:** Form used onSubmit + preventDefault and kept tasks in useState, so the Server Action was never called.
- **Fix:** Connected the form with useFormState(createTask) and action={formAction}.

3. Bug 3: Title not received by the action
- **Boundary:** Input to schema
- **Cause:** Title input had no `name` attribute, so FormData did not include it.
- **Fix:** Added name="title".

4. Bug 4: List not updating after add
- **Boundary:** Store to screen
- **Cause:** No revalidatePath after store.add.
- **Fix:** Added revalidatePath('/tasks').

5. Bug 5: No error message for empty title
- **Boundary:** Server to screen
- **Cause:** The action returned errors in state, but NewTaskForm never rendered state.errors.title.
- **Fix:** Added `<p className="error">{state.errors.title?.[0]}</p>` under the title input.