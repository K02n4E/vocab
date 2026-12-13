import { useState } from 'react';
import Choices, { TYPES } from '../components/Choices';
import { TEMPLATES } from '../data/templates';
import { rnd, shuffle } from '../utils/random';

export default function Read({ words }) {
  const [type, setType] = useState('all');
  const [count, setCount] = useState('5');
  const [passage, setPassage] = useState(null);

  function generate() {
    const picked = shuffle(words.filter((w) => type === 'all' || w.type === type)).slice(0, Number(count));
    const text = rnd(TEMPLATES)(picked).replace(/<\/?p>/g, '');
    setPassage({ picked, parts: text.split(/\{(\d+)\}/) });
  }

  return (
    <>
      <Choices label="Word type" options={TYPES} value={type} onChange={setType} />
      <Choices label="Words per passage" options={['3', '5', '8']} value={count} onChange={setCount} />
      <button className="main" onClick={generate}>{passage ? 'Another passage' : 'Make a passage'}</button>
      {passage && (
        <article>
          <p>{passage.parts.map((part, i) => i % 2 === 0 ? part : <mark key={i}>{passage.picked[part]?.word.toLowerCase() ?? '…'}</mark>)}</p>
          <p className="muted">{passage.picked.map((w) => `${w.word}: ${w.meaning[0]}`).join('; ')}</p>
        </article>
      )}
    </>
  );
}
