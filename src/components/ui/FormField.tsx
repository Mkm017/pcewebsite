import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const controlClasses =
  "w-full rounded-md border border-line-strong bg-white px-3.5 py-2.5 text-[0.9375rem] text-ink placeholder:text-muted/70 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-accent";

interface FieldShellProps {
  id: string;
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}

function FieldShell({ id, label, error, className, children }: FieldShellProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-ink">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-accent">
          {error}
        </p>
      )}
    </div>
  );
}

type BaseProps = { id: string; label: string; error?: string; className?: string };

const a11y = (id: string, error?: string) => ({
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

export function TextField({ id, label, error, className, ...props }: BaseProps & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <input id={id} name={id} className={controlClasses} {...a11y(id, error)} {...props} />
    </FieldShell>
  );
}

export function TextAreaField({ id, label, error, className, ...props }: BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <textarea id={id} name={id} rows={5} className={cn(controlClasses, "resize-y")} {...a11y(id, error)} {...props} />
    </FieldShell>
  );
}

type SelectFieldProps = BaseProps &
  SelectHTMLAttributes<HTMLSelectElement> & {
    options: readonly string[];
    placeholder?: string;
  };

export function SelectField({ id, label, error, className, options, placeholder, ...props }: SelectFieldProps) {
  return (
    <FieldShell id={id} label={label} error={error} className={className}>
      <select id={id} name={id} defaultValue="" className={controlClasses} {...a11y(id, error)} {...props}>
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
