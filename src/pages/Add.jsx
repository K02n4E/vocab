import { useState } from 'react';
import Choices, { TYPES } from '../components/Choices';

export default function Add({ words, onAdd }) {
  const [word, setWord] = useState('');
  const [meaning, setMeaning] = useState('');
  const [type, setType] = useState('noun');
  const [message, setMessage] = useState('');

  function submit(e) {
    e.preventDefault();
    const name = word.trim();
    const meanings = meaning.split('/').map((m) => m.trim()).filter(Boolean);
    if (!name || !meanings.length) return setMessage('Type both the word and its meaning.');
    if (words.some((w) => w.word.toLowerCase() === name.toLowerCase())) return setMessage(`${name} is already on your list.`);
    onAdd({ word: name[0].toUpperCase() + name.slice(1), meaning: meanings, type, register: 'neutral' });
    setWord(''); setMeaning(''); setMessage(`Added ${name}.`);
  }

  return (
    <form onSubmit={submit}>
      <label>English word<input value={word} onChange={(e) => setWord(e.target.value)} /></label>
      <label>Filipino meaning (use / for more than one)<input value={meaning} onChange={(e) => setMeaning(e.target.value)} /></label>
      <Choices label="Part of speech" options={TYPES.slice(1)} value={type} onChange={setType} />
      <button className="main">Add word</button>
      <p role="status">{message}</p>
    </form>
  );
}
