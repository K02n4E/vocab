import { useState } from 'react';
import Choices, { TYPES } from '../components/Choices';
import WordList from '../components/WordList';

export default function Words({ words }) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState('all');
  const q = query.trim().toLowerCase();
  const shown = words
    .filter((w) => (type === 'all' || w.type === type) && [w.word, ...w.meaning].join(' ').toLowerCase().includes(q))
    .sort((a, b) => a.word.localeCompare(b.word));
  return (
    <>
      <input type="search" placeholder="Search English or Filipino" value={query} onChange={(e) => setQuery(e.target.value)} />
      <Choices label={`${shown.length} words`} options={TYPES} value={type} onChange={setType} />
      <WordList words={shown} empty="No match. You can add it in the Add tab." />
    </>
  );
}
