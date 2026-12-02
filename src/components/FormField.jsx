/** Reusable labelled input/textarea with accessible error messaging. */
export default function FormField({ id, label, as = 'input', type = 'text', error, required = true, ...inputProps }) {
  const Component = as;
  const errorId = `${id}-error`;

  return (
    <div className={`form-field ${error ? 'form-field--invalid' : ''}`}>
      <label htmlFor={id} className="form-field__label">
        {label} {required && <span className="form-field__required">*</span>}
      </label>
      <Component
        id={id}
        name={id}
        type={as === 'input' ? type : undefined}
        className="form-field__control"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        aria-required={required}
        {...inputProps}
      />
      {error && (
        <span id={errorId} className="form-field__error">
          {error}
        </span>
      )}
    </div>
  );
}
