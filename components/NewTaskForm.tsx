'use client';
import { useFormState } from 'react-dom';

import { useEffect, useRef } from 'react';
import { createTask, type FormState } from '@/app/tasks/actions';
import { SubmitButton } from './SubmitButton';
export function NewTaskForm() {
    const [state, formAction] = useFormState(createTask, { ok: false, errors: {} } as FormState);
    const formRef = useRef<HTMLFormElement>(null);
    useEffect(() => {
    if (state.ok) formRef.current?.reset();
  }, [state]);

  return (
        <form action={formAction} ref={formRef}>
      <label htmlFor="title">Task title</label>
      
                  <input id="title" name="title" aria-describedby="title-error" />
                  <p id="title-error" role="status" aria-live="polite" className="error">
        {state.errors.title?.[0]}
      </p>
      <label htmlFor="note">Note (optional)</label>
            <input id="note" name="note" aria-describedby="note-error" />
      <p id="note-error" role="status" aria-live="polite" className="error">
        {state.errors.note?.[0]}
      </p>
            <SubmitButton />
      
    </form>
  );
}
