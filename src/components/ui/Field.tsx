import { useId, type ComponentProps, type ReactNode } from 'react';

const CONTROL =
  'w-full rounded-lg border border-line bg-white px-3 outline-none transition-colors focus:border-ink disabled:bg-surface disabled:text-muted';

interface FieldProps {
  label: string;
  hint?: string;
}

interface LabelledProps extends FieldProps {
  id: string;
  required?: boolean;
  children: ReactNode;
}

function Labelled({ id, label, hint, required, children }: LabelledProps) {
  return (
    <div className="w-full">
      <label htmlFor={id} className="mb-1.5 block font-medium">
        {label}
        {required && (
          <span aria-hidden className="text-muted">
            {' '}
            *
          </span>
        )}
      </label>
      {children}
      {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
  );
}

export function TextField({ label, hint, className = '', ...props }: FieldProps & ComponentProps<'input'>) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required}>
      <input id={id} className={`${CONTROL} h-10 ${className}`} {...props} />
    </Labelled>
  );
}

export function NumberField(props: ComponentProps<typeof TextField>) {
  return <TextField type="number" min={0} step="any" inputMode="decimal" {...props} />;
}

export function TextArea({ label, hint, className = '', ...props }: FieldProps & ComponentProps<'textarea'>) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required}>
      <textarea id={id} rows={4} className={`${CONTROL} py-2 ${className}`} {...props} />
    </Labelled>
  );
}

interface SelectFieldProps extends FieldProps, ComponentProps<'select'> {
  /** The choices, as value and label. */
  options: Record<string, string>;
  /** Shown first, for "nothing chosen". */
  emptyLabel?: string;
}

export function SelectField({ label, hint, options, emptyLabel, className = '', ...props }: SelectFieldProps) {
  const id = useId();
  return (
    <Labelled id={id} label={label} hint={hint} required={props.required}>
      <select id={id} className={`${CONTROL} ${props.size ? 'p-1' : 'h-10 pr-10'} ${className}`} {...props}>
        {emptyLabel !== undefined && <option value="">{emptyLabel}</option>}
        {Object.entries(options).map(([value, text]) => (
          <option key={value} value={value}>
            {text}
          </option>
        ))}
      </select>
    </Labelled>
  );
}

export function CheckField({ label, ...props }: { label: string } & ComponentProps<'input'>) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5">
      <input type="checkbox" className="checkbox" {...props} />
      {label}
    </label>
  );
}

/** Whether something is shown in the shop. */
export function StatusField({ name = 'status', defaultValue = 'active' }: { name?: string; defaultValue?: string }) {
  return (
    <SelectField label="Status" name={name} defaultValue={defaultValue} options={{ active: 'Active', inactive: 'Inactive' }} />
  );
}
