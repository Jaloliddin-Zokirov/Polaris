type TextFieldProps = {
  label: string;
  value: string;
  maxLength: number;
  placeholder?: string;
  onChange: (value: string) => void;
};

export function TextField({ label, value, maxLength, placeholder, onChange }: TextFieldProps) {
  return (
    <label className="grid gap-2">
      <span className="text-sm text-star-muted">{label}</span>
      <input
        type="text"
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        autoComplete="off"
        onChange={(event) => onChange(event.target.value)}
        className="min-h-11 w-full rounded-md border border-line-strong bg-night px-3 text-base text-star placeholder:text-star-muted"
      />
    </label>
  );
}
