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
        className="select-menu peer field-sizing-content h-11 cursor-pointer rounded-full bg-mist pr-7 pl-3 text-16 font-semibold transition-colors hover:bg-sky-pale open:bg-sky-pale lg:h-12 lg:pr-10 lg:pl-5.5"
      >
        {(Object.entries(options) as [Value, string][]).map(([key, text]) => (
          <option key={key} value={key}>
            {text}
          </option>
        ))}
      </select>
      <Icon
        name="chevron"
        className="pointer-events-none absolute right-2.5 size-3.5 peer-open:rotate-180 lg:right-5 lg:size-4"
      />
    </span>
  );
}
