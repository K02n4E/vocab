import { useState } from 'react';
import Choices, { TYPES } from '../components/Choices';
import WordList from '../components/WordList';
import { shuffle } from '../utils/random';

const MODES = ['English to Filipino', 'Filipino to English'];

export default function Quiz({ words, onMistakes }) {
  const [type, setType] = useState('all');
  const [mode, setMode] = useState(MODES[0]);
  const [limit, setLimit] = useState('');
  const [quiz, setQuiz] = useState(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [result, setResult] = useState(null);
  const [missed, setMissed] = useState([]);
  const toFilipino = mode === MODES[0];

  function start() {
    const pool = shuffle(words.filter((w) => type === 'all' || w.type === type));
    if (!pool.length) return;
    setQuiz(pool.slice(0, Number(limit) > 0 ? Number(limit) : pool.length));
    setIndex(0); setMissed([]); setAnswer(''); setResult(null);
  }

  if (!quiz) return (
    <>
      <Choices label="Word type" options={TYPES} value={type} onChange={setType} />
      <Choices label="Direction" options={MODES} value={mode} onChange={setMode} />
      <label>How many questions<input type="number" min="1" inputMode="numeric" placeholder="All" value={limit} onChange={(e) => setLimit(e.target.value)} /></label>
      <button className="main" onClick={start}>Start quiz</button>
    </>
  );

  const word = quiz[index];
  if (!word) return (
    <>
      <h2>You got {quiz.length - missed.length} of {quiz.length}</h2>
      <WordList words={missed} empty="No mistakes this round." />
      <button className="main" onClick={() => setQuiz(null)}>Take another</button>
    </>
  );

  function submit(e) {
    e.preventDefault();
    if (result !== null) {
      setIndex(index + 1); setAnswer(''); setResult(null);
      return;
    }
    const given = answer.trim().toLowerCase();
    const correct = (toFilipino ? word.meaning : [word.word]).some((m) => m.toLowerCase() === given);
    setResult(correct);
    onMistakes(word, correct);
    if (!correct) setMissed([...missed, word]);
  }

  return (
    <form onSubmit={submit}>
      <progress value={index} max={quiz.length} />
      <p className="muted">Question {index + 1} of {quiz.length}</p>
      <h2 className="prompt">{toFilipino ? word.word : word.meaning.join(', ')}</h2>
      <input autoFocus autoComplete="off" autoCapitalize="none" aria-label="Your answer" placeholder={toFilipino ? 'Sa Filipino…' : 'In English…'} value={answer} readOnly={result !== null} onChange={(e) => setAnswer(e.target.value)} />
      <p role="status" className={result ? 'right' : 'wrong'}>
        {result === true && 'Correct.'}
        {result === false && `Answer: ${toFilipino ? word.meaning.join(', ') : word.word}`}
      </p>
      <button className="main">{result === null ? 'Check' : 'Next'}</button>
      <button type="button" onClick={() => setQuiz(null)}>End quiz</button>
    </form>
  );
}
