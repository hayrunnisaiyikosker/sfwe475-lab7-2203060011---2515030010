'use client';

import { useFormState } from 'react-dom';
import { createTask, type FormState } from '@/app/tasks/actions';
export function NewTaskForm() {
    const [state, formAction] = useFormState(createTask, { ok: false, errors: {} } as FormState);
  

  return (
    <form action={formAction}>
      <label htmlFor="title">Task title</label>
      <p className="error">{state.errors.title?.[0]}</p>
            <input id="title" name="title" />
      <p className="error">{state.errors.title?.[0]}</p>
      <label htmlFor="note">Note (optional)</label>
      <input id="note" name="note" />
      <button>Add task</button>
      
    </form>
  );
}
