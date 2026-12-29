import { Icon } from "./icon";

type SelectFieldProps<Value extends string> = {
  name: string;
  label: string;
  value: Value;
  options: Record<Value, string>;
  onChange: (value: Value) => void;
};

export function SelectField<Value extends string>({ name, label, value, options, onChange }: SelectFieldProps<Value>) {
  return (
    <span className="relative inline-flex items-center text-ink">
      <select
        name={name}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value as Value)}
        className="select-menu peer field-sizing-content h-10 cursor-pointer rounded-pill bg-paper pr-6.5 pl-2.5 text-sm font-semibold transition-colors hover:bg-blue-tint open:bg-blue-tint lg:pr-9 lg:pl-4 lg:text-base"
      >
        {(Object.entries(options) as [Value, string][]).map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
      <Icon
        name="chevron"
        className="pointer-events-none absolute right-2 size-3.5 text-muted peer-open:rotate-180 lg:right-3.5 lg:size-4"
      />
    </span>
  );
}
