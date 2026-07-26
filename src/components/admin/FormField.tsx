interface FormFieldProps {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  type?: "text" | "url" | "number";
  hint?: string;
}

export function FormField({
  label,
  name,
  defaultValue,
  required,
  type = "text",
  hint,
}: FormFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] tracking-widest uppercase text-subtle">
        {label}
        {required && <span className="text-danger ml-1">*</span>}
      </span>
      <input
        name={name}
        type={type}
        defaultValue={defaultValue}
        required={required}
        className="field-input"
      />
      {hint && <span className="font-mono text-[11px] text-subtle">{hint}</span>}
    </label>
  );
}

interface TextareaFieldProps {
  label: string;
  name: string;
  defaultValue?: string;
  required?: boolean;
  rows?: number;
  hint?: string;
}

export function TextareaField({
  label,
  name,
  defaultValue,
  required,
  rows = 4,
  hint,
}: TextareaFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] tracking-widest uppercase text-subtle">
        {label}
        {required && <span className="text-danger ml-1">*</span>}
      </span>
      <textarea
        name={name}
        defaultValue={defaultValue}
        required={required}
        rows={rows}
        className="field-input resize-y"
      />
      {hint && <span className="font-mono text-[11px] text-subtle">{hint}</span>}
    </label>
  );
}

interface SelectFieldProps {
  label: string;
  name: string;
  defaultValue?: string;
  options: { value: string; label: string }[];
}

export function SelectField({ label, name, defaultValue, options }: SelectFieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-mono text-[11px] tracking-widest uppercase text-subtle">
        {label}
      </span>
      <select
        name={name}
        defaultValue={defaultValue}
        className="field-input"
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
