import { useState } from 'react';
import { words as baseWords } from './data/words';
import { useStored } from './hooks/useStored';
import Quiz from './pages/Quiz';
import Words from './pages/Words';
import Read from './pages/Read';
import Add from './pages/Add';
import WordList from './components/WordList';

const TABS = ['Words', 'Quiz', 'Mistakes', 'Read', 'Add'];

export default function App() {
  const [tab, setTab] = useState('Words');
  const [added, setAdded] = useStored('vocab-added', []);
  const [mistakes, setMistakes] = useStored('vocab-mistakes', []);
  const words = [...baseWords, ...added];
  const missed = words.filter((w) => mistakes.includes(w.word));

  const track = (w, correct) =>
    setMistakes((list) => [...list.filter((x) => x !== w.word), ...(correct ? [] : [w.word])]);

  return (
    <>
      <header>
        <h1>My words</h1>
        <nav>
          {TABS.map((t) => (
            <button key={t} aria-current={t === tab ? 'page' : undefined} onClick={() => setTab(t)}>{t}</button>
          ))}
        </nav>
      </header>
      <main>
        {tab === 'Words' && <Words words={words} />}
        <div hidden={tab !== 'Quiz'}>{tab === 'Quiz' && <Quiz words={words} onMistakes={track} />}</div>
        {tab === 'Mistakes' && <WordList words={missed} empty="Nothing here yet. Words you miss in a quiz show up here until you get them right." />}
        {tab === 'Read' && <Read words={words} />}
        {tab === 'Add' && <Add words={words} onAdd={(w) => setAdded([...added, w])} />}
      </main>
    </>
  );
}
