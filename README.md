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


## Lab Work

### Bug 1: 500 Error on /tasks
- Reproduce: We opened /tasks and got a 500 error.
- Boundary: Server to client.
- Cause: TaskCard.tsx used useState, but it was missing 'use client'. Next.js treated it as a Server Component. Hooks cannot be used in Server Components.
- Fix: We added 'use client'; to components/TaskCard.tsx.

### Bug 2: Task Disappears After Refresh
- Reproduce: We added a task, but it disappeared after we refreshed the page.
- Boundary: Browser to server.
- Cause: The form used onSubmit and preventDefault. Tasks were saved only in useState in the browser. The Server Action was not called.
- Fix: We connected the form to createTask using useFormState and action={formAction}.

### Bug 3: Title Not Received by the Action
- Reproduce: We tried to add a task, but the title was not received.
- Boundary: Input to schema.
- Cause: The title input did not have a name attribute. Because of this, FormData could not get the title.
- Fix: We added name="title" to the input.

### Bug 4: List Does Not Update After Adding a Task
- Reproduce: We added a task, but the list did not update.
- Boundary: Store to screen.
- Cause: There was no revalidatePath after store.add. The page did not show the latest data.
- Fix: We added revalidatePath('/tasks') to update the task list.

### Bug 5: No Error Message for Empty Title
- Reproduce: We submitted the form without a title, but no error message appeared.
- Boundary: Server to screen.
- Cause: The Server Action returned the error, but NewTaskForm did not show state.errors.title.
- Fix: We added an error message under the title input:
`<p className="error">{state.errors.title?.[0]}</p>`

### Bug 6: Form Not Cleared After Adding a Task
- Reproduce: We added a task, but the title and note fields were not cleared.
- Boundary: Store to screen.
- Cause: The task was saved, but the form still showed the old values. The form was not reset after the Server Action returned ok: true.
- Fix: We added a ref to the form and a useEffect. When state.ok is true, formRef.current?.reset() clears the form.

## 3. Smoke Test

We tested the project before and after fixing the bugs. We used Pass or Fail for each test.

| # | Test | Expected Result | Before | After |
|---|---|---|---|---|
| 1 | Open `/tasks` with the Console open. | The task list appears without red errors in the Console. | Fail: 500 error, red error box (Bug 1) | Pass: the list opens with no errors |
| 2 | Type "Buy milk" in the title field and press Add task. | "Buy milk" appears in the list. | Fail: it only appeared in a fake local list, the server never received it (Bug 2, 3, 4) | Pass: the task appears in the real list |
| 3 | Press F5 to refresh the page. | "Buy milk" is still in the list. | Fail: the task disappeared after refresh (Bug 2) | Pass: the task is still there because the server stores it |
| 4 | Leave the title empty and press Add task. | An error message appears next to the title field. | Fail: no message was shown (Bug 5) | Pass: "Title is required" appears under the title input |
| 5 | Click a task title in the list. | The detail page shows the task name and a Back link. | Pass: the detail page opened correctly once /tasks loaded | Pass: the detail page opens with a Back link |
| 6 | Reload `/tasks`. Use only the keyboard to add a task. | The task is added, and all fields and buttons show a visible focus outline. | Pass: Tab and Enter worked and every field and button had a focus outline | Pass: the task is added and every field and button has a focus outline |
| 7 | Add a task and check the form. (extra check we added) | The title and note fields are empty. | Fail: the old values stayed in the form (Bug 6) | Pass: the form is cleared after adding a task |

## Stretch 5.1: Accessible Error Messages
We connected each input to its error message using aria-describedby. We also added role="status" and aria-live="polite" so screen readers can read the error messages without moving the focus.

## Stretch 5.2: Empty State
We added a check in page.tsx. If there are no tasks, the page shows "No tasks yet. Add your first one." instead of an empty list.

## Stretch 5.3: Loading State
We added app/tasks/loading.tsx. While the tasks are loading, the page shows "Loading tasks...". We tested it with a temporary 1500 ms delay in store.all and removed the delay after testing.

## Challenge 6.1: Disable the Button While Saving
Before this change, users could click Add task many times while saving. This could create duplicate tasks. We created `components/SubmitButton.tsx` and used `useFormStatus` to check if the form is saving. The button is disabled and shows "Adding..." while saving. We tested it with a temporary 1500 ms delay in createTask and removed the delay after testing.

## Challenge 6.2: Test Plan

| Bug | Exact action to run | Expected result |
|---|---|---|
| Bug 1: 500 error on /tasks | Open http://localhost:3000/tasks with the Console open. | The task list opens without red errors in the Console. |
| Bug 2: Task disappears after refresh | Type "Buy milk", click Add task, and press F5. | "Buy milk" is still in the list after refreshing. |
| Bug 3: Title not received by the action | Type "Buy milk", click Add task, and check the terminal. | The terminal shows `received { title: 'Buy milk', note: '' }` and the task appears in the list. |
| Bug 4: List does not update after adding | Add "Buy milk" without refreshing the page. | "Buy milk" appears in the list immediately. |
| Bug 5: No error message for empty title | Leave the title empty and click Add task. | "Title is required" appears under the title input. |
| Bug 6: Form not cleared after adding a task | Type "Buy milk" in the title and "test" in the note, then click Add task. | The task is added, and both input fields are empty. |

## 7. Bug Notes

The same table is also in `docs/bugs.md`.

| Symptom (what we saw) | Boundary | Cause | Fix | Commit message |
|---|---|---|---|---|
| Opening /tasks showed a 500 error and a red error box. | Server to client | `TaskCard.tsx` used `useState` but did not have `'use client'`. Next.js treated it as a Server Component, where hooks cannot be used. | We added `'use client';` as the first line of `components/TaskCard.tsx`. | Fixed before git init (included in the Starter commit) |
| The task disappeared after pressing F5. The terminal showed only GET requests and no POST. | Browser to server | The form used `onSubmit` and `preventDefault`. Tasks were saved only in `useState`, so the Server Action was not called. | We connected the form to `createTask` using `useFormState` and `action={formAction}`. | Connect form to createTask action and revalidate /tasks |
| The action did not receive the title. `formData.get('title')` returned null. | Input to schema | The title input did not have a `name` attribute. Forms use `name` to send input values. | We added `name="title"` to the title input. | Connect form to createTask action and revalidate /tasks |
| The task was saved, but the list did not update. | Store to screen | There was no `revalidatePath` after `store.add`, so the page did not show the latest data. | We added `revalidatePath('/tasks')` after `store.add` in `actions.ts`. | Connect form to createTask action and revalidate /tasks |
| No error message appeared when the title was empty. | Server to screen | The action returned an error, but `NewTaskForm` did not show `state.errors.title`. | We added `<p className="error">{state.errors.title?.[0]}</p>` under the title input. | Show title error from action state under the title input |
| The title and note stayed in the inputs after adding a task. | Store to screen | The form was not cleared after the action returned `ok: true`. | We added a `ref` and a `useEffect` to reset the form when `state.ok` is true. | Reset form after a successful add |

**Team:** Hayrunnisa İYİKÖŞKER 2203060011 and ahmet arda doğan 2515030010

## Ethical Declaration

We completed this lab work together and tested the changes ourselves. We used AI tools only to help us understand some concepts and improve our code. We reviewed the suggestions and checked the final results ourselves. We take responsibility for the code and the work submitted.