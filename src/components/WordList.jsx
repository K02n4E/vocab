export default function WordList({ words, empty }) {
  if (!words.length) return <p className="muted">{empty}</p>;
  return (
    <dl className="words">
      {words.map((w) => (
        <div key={w.word}>
          <dt>{w.word} <small>{w.type}</small></dt>
          <dd>{w.meaning.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
}
