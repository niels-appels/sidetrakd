function InputField({
  label,
  name,
  type = "text",
  value,
  onChange,
  required = false,
  autoComplete,
  minLength,
}) {
  return (
    <label>
      {label}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        autoComplete={autoComplete}
        minLength={minLength}
      />
    </label>
  );
}

export default InputField;
