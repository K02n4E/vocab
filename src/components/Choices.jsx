export const TYPES = ['all', 'noun', 'verb', 'adjective', 'adverb', 'connector'];

export default function Choices({ label, options, value, onChange }) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {options.map((o) => (
        <button type="button" key={o} aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>
      ))}
    </fieldset>
  );
}
