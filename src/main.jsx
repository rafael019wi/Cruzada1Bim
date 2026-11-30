import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { CheckCircle2, ChevronRight, CircleHelp, Lightbulb, RotateCcw, Sparkles } from 'lucide-react';
import './style.css';

const answers = [
  { n: 1, dir: 'H', word: 'VÍRGULA', clue: 'Marca uma pequena pausa e separa itens de uma enumeração.' },
  { n: 2, dir: 'V', word: 'ACENTO', clue: 'Sinal gráfico usado para indicar a tonicidade ou o som de uma vogal.' },
  { n: 3, dir: 'H', word: 'AGUDO', clue: 'Tipo de acento presente em café e também em sofá.' },
  { n: 4, dir: 'V', word: 'TIL', clue: 'Sinal gráfico que aparece em palavras como manhã e limão.' },
  { n: 5, dir: 'H', word: 'PONTO', clue: 'Sinal que encerra uma frase declarativa.' },
  { n: 6, dir: 'V', word: 'DOISPONTOS', clue: 'Sinal que pode anunciar uma explicação, uma fala ou uma lista.' },
  { n: 7, dir: 'H', word: 'TRAVESSÃO', clue: 'Sinal longo que pode marcar a fala de uma personagem.' },
  { n: 8, dir: 'V', word: 'PARÊNTESES', clue: 'Sinais curvos usados para inserir uma informação complementar.' },
  { n: 9, dir: 'H', word: 'RETICÊNCIAS', clue: 'Três pontos que sugerem uma interrupção ou uma ideia que continua.' },
  { n: 10, dir: 'V', word: 'EXCLAMAÇÃO', clue: 'Sinal que expressa surpresa, alegria, espanto ou uma ordem.' },
  { n: 11, dir: 'H', word: 'INTERROGAÇÃO', clue: 'Sinal usado no final de uma pergunta direta.' },
  { n: 12, dir: 'V', word: 'CIRCUNFLEXO', clue: 'Acento de palavras como você e lâmpada.' },
  { n: 13, dir: 'H', word: 'ACENTUAÇÃO', clue: 'Conjunto de regras que orienta o uso dos sinais gráficos nas palavras.' },
  { n: 14, dir: 'V', word: 'OXÍTONA', clue: 'Palavra cuja sílaba tônica é a última, como café.' },
  { n: 15, dir: 'H', word: 'PAROXÍTONA', clue: 'Palavra cuja sílaba tônica é a penúltima, como lápis.' },
  { n: 16, dir: 'V', word: 'PROPAROXÍTONA', clue: 'Palavra cuja sílaba tônica é a antepenúltima; todas são acentuadas.' },
  { n: 17, dir: 'H', word: 'HIATO', clue: 'Encontro de duas vogais pronunciadas em sílabas diferentes, como saída.' },
  { n: 18, dir: 'V', word: 'DITONGO', clue: 'Encontro de vogal e semivogal na mesma sílaba, como em pai.' },
  { n: 19, dir: 'H', word: 'PONTUAÇÃO', clue: 'Sistema de sinais que organiza as frases e ajuda a construir sentidos.' },
  { n: 20, dir: 'V', word: 'CRASE', clue: 'Fusão da preposição “a” com o artigo “a”, indicada pelo acento grave.' },
];
const clean = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z]/g, '');
const crosswordLayout = [
  ['PROPAROXITONA', 1, 16, 'A'], ['INTERROGACAO', 13, 6, 'D'], ['RETICENCIAS', 13, 10, 'A'],
  ['CIRCUNFLEXO', 9, 15, 'D'], ['ACENTUACAO', 10, 7, 'A'], ['PAROXITONA', 1, 16, 'D'],
  ['PONTOFINAL', 19, 3, 'D'], ['PARENTESES', 5, 15, 'D'], ['EXCLAMACAO', 11, 5, 'D'],
  ['DOISPONTOS', 7, 11, 'D'], ['TRAVESSAO', 19, 6, 'A'], ['PONTUACAO', 16, 0, 'D'],
  ['DITONGO', 6, 25, 'A'], ['VIRGULA', 21, 0, 'D'], ['OXITONA', 5, 13, 'A'],
  ['ACENTO', 7, 23, 'A'], ['HIATO', 3, 12, 'D'], ['AGUDO', 4, 11, 'A'],
  ['CRASE', 9, 9, 'A'], ['TIL', 0, 21, 'A'],
].map(([word, x, y, direction]) => ({
  word, x, y, direction,
  answer: answers.find((answer) => clean(answer.word) === word),
})).sort((a, b) => a.y - b.y || a.x - b.x);
const startNumbers = new Map();
crosswordLayout.forEach((entry) => {
  const key = `${entry.x},${entry.y}`;
  if (!startNumbers.has(key)) startNumbers.set(key, startNumbers.size + 1);
  entry.number = startNumbers.get(key);
});
const GRID_WIDTH = 28;
const GRID_HEIGHT = 26;

function App() {
  const [values, setValues] = useState(() => Object.fromEntries(answers.map((a) => [a.n, ''])));
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [active, setActive] = useState(crosswordLayout[0].answer.n);
  const cells = new Map();
  crosswordLayout.forEach((entry) => {
    const dx = entry.direction === 'A' ? 1 : 0;
    const dy = entry.direction === 'D' ? 1 : 0;
    Array.from(entry.word).forEach((letter, i) => {
      const key = `${entry.x + dx * i},${entry.y + dy * i}`;
      const cell = cells.get(key) || { owners: [], number: null };
      cell.owners.push({ entry, i, letter });
      if (i === 0) cell.number = entry.number;
      cells.set(key, cell);
    });
  });
  const solved = answers.filter((a) => clean(values[a.n] || '') === clean(a.word)).length;
  const progress = Math.round((solved / answers.length) * 100);
  const changeCell = (entry, index, value) => {
    const character = value ? Array.from(value).at(-1).toLocaleUpperCase('pt-BR') : '';
    const x = entry.x + (entry.direction === 'A' ? index : 0);
    const y = entry.y + (entry.direction === 'D' ? index : 0);
    const sharedOwners = cells.get(`${x},${y}`)?.owners || [{ entry, i: index }];
    setValues((previous) => {
      const next = { ...previous };
      sharedOwners.forEach((owner) => {
        const letters = Array.from(previous[owner.entry.answer.n] || '');
        while (letters.length < owner.entry.word.length) letters.push(' ');
        letters[owner.i] = character || ' ';
        next[owner.entry.answer.n] = letters.join('');
      });
      return next;
    });
    setChecked(false);
  };
  const focusCell = (entry, index = 0) => {
    const dx = entry.direction === 'A' ? 1 : 0;
    const dy = entry.direction === 'D' ? 1 : 0;
    const x = entry.x + dx * index;
    const y = entry.y + dy * index;
    setActive(entry.answer.n);
    requestAnimationFrame(() => document.querySelector(`[data-cell="${x},${y}"]`)?.focus());
  };
  const reset = () => { setValues(Object.fromEntries(answers.map((a) => [a.n, '']))); setChecked(false); setActive(crosswordLayout[0].answer.n); };
  const submit = () => setChecked(true);
  const board = Array.from({ length: GRID_HEIGHT }, (_, y) => Array.from({ length: GRID_WIDTH }, (_, x) => {
    const cell = cells.get(`${x},${y}`);
    if (!cell) return <span className="crossword-empty" key={`${x}-${y}`} />;
    const owner = cell.owners.find((item) => item.entry.answer.n === active) || cell.owners[0];
    const current = cell.owners.find((item) => item.entry.answer.n === active && Array.from(values[active] || '')[item.i]?.trim())
      || cell.owners.find((item) => Array.from(values[item.entry.answer.n] || '')[item.i]?.trim()) || owner;
    const character = (Array.from(values[current.entry.answer.n] || '')[current.i] || '').trim();
    const complete = cell.owners.every((item) => Array.from(values[item.entry.answer.n] || '')[item.i]?.trim());
    const correct = complete && cell.owners.every((item) => clean(Array.from(values[item.entry.answer.n] || '')[item.i] || '') === item.letter);
    const belongsToActive = cell.owners.some((item) => item.entry.answer.n === active);
    return <span className={`crossword-square ${belongsToActive ? 'active-square' : ''} ${complete && correct ? 'square-correct' : ''} ${checked && complete && !correct ? 'square-wrong' : ''}`} key={`${x}-${y}`}>
      {cell.number && <span className="square-number">{cell.number}</span>}
      <input data-cell={`${x},${y}`} aria-label={`Casa ${cell.number || ''} ${x + 1}, ${y + 1}`} value={character}
        onFocus={() => setActive(owner.entry.answer.n)}
        onChange={(event) => { changeCell(owner.entry, owner.i, event.target.value); if (owner.i + 1 < owner.entry.word.length) focusCell(owner.entry, owner.i + 1); }}
        onKeyDown={(event) => {
          const entry = crosswordLayout.find((item) => item.answer.n === active) || owner.entry;
          const index = entry.direction === 'A' ? x - entry.x : y - entry.y;
          if (event.key === 'Backspace' && !character && index > 0) { event.preventDefault(); changeCell(entry, index - 1, ''); focusCell(entry, index - 1); }
          if (event.key === 'ArrowRight' || event.key === 'ArrowDown') { event.preventDefault(); focusCell(entry, Math.min(entry.word.length - 1, index + 1)); }
          if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') { event.preventDefault(); focusCell(entry, Math.max(0, index - 1)); }
        }} maxLength={1} autoComplete="off" spellCheck="false" />
    </span>;
  }));

  return <div className="site-shell">
    <nav className="topbar"><a className="brand" href="#top"><span className="brand-mark">&</span><span>caderno<span className="brand-dot">.</span></span></a><div className="nav-center"><span className="nav-dot"/> LÍNGUA PORTUGUESA <span className="nav-slash">/</span> 1º BIMESTRE</div><a className="nav-link" href="#sobre">Sobre a atividade <ChevronRight size={14}/></a></nav>

    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> DESAFIO EM GRUPO <span className="eyebrow-line"/></div><h1>Entre pontos<br/>& <em>acentos.</em></h1><p className="hero-text">Uma cruzadinha para colocar os conhecimentos de Língua Portuguesa em jogo — letra por letra.</p><div className="hero-meta"><span><span className="meta-number">20</span> PALAVRAS</span><span className="meta-sep"/><span><span className="meta-number">02</span> TEMAS</span><span className="meta-sep"/><span><span className="meta-number">∞</span> APRENDIZADO</span></div></div>
        <div className="hero-art" aria-hidden="true"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><span className="art-comma">,</span><span className="art-quote">“</span><span className="art-dot">.</span><span className="art-star">✳</span><span className="art-caption">PALAVRA<br/>PUXA PALAVRA</span><div className="art-tile">á</div><span className="art-note">P · A · L · A · V · R · A</span></div>
      </section>

      <section className="activity-head"><div><div className="section-kicker">01 — A ATIVIDADE</div><h2>Resolva a cruzadinha</h2><p>Leia as dicas e preencha as respostas. Os acentos não são obrigatórios nos campos.</p></div><div className="progress-wrap"><div className="progress-label"><span>SEU PROGRESSO</span><strong>{solved}<i> / 20</i></strong></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div><div className="progress-caption">{progress === 100 ? 'Mandou muito bem!' : `${progress}% concluído`}</div></div></section>

      <section className="workspace">
        <div className="board-panel"><div className="panel-top"><div className="panel-title"><span className="panel-icon"><Sparkles size={15}/></span><div><strong>Complete a cruzadinha</strong><small>Preencha as casas seguindo as pistas</small></div></div><button className="reset-btn" onClick={reset} title="Limpar respostas"><RotateCcw size={15}/><span>Recomeçar</span></button></div>
          <div className="crossword-board" role="group" aria-label="Grade da cruzadinha">{board}</div>
          <div className="board-actions"><button className="hint-btn" onClick={() => setShowHint((v) => !v)}><Lightbulb size={16}/>{showHint ? 'Ocultar dica' : 'Precisa de uma dica?'}</button><button className="check-btn" onClick={submit}>Conferir respostas <ChevronRight size={16}/></button></div>
          {showHint && <div className="hint-box"><CircleHelp size={17}/><p><strong>Uma pista:</strong> comece pelas palavras que você já conhece. Observe os números nas casas iniciais e como as respostas se cruzam.</p></div>}
          {checked && <div className={`result-box ${solved === 20 ? 'all-done' : ''}`}><CheckCircle2 size={18}/><div><strong>{solved === 20 ? 'Cruzadinha completa!' : `${solved} de 20 respostas corretas`}</strong><span>{solved === 20 ? 'Agora é hora de explicar as pistas para o grupo.' : 'Revise as respostas marcadas e tente novamente.'}</span></div></div>}
        </div>
        <aside className="clues-panel"><div className="clues-heading"><div><div className="section-kicker">AS PISTAS</div><h3>Encontre a palavra</h3></div><span className="clue-count">20 pistas</span></div><div className="clue-list">{crosswordLayout.map((entry) => <button key={entry.number} onClick={() => focusCell(entry)} className={`clue ${active === entry.answer.n ? 'active' : ''}`}><span className="clue-index">{String(entry.number).padStart(2, '0')}</span><span className="clue-body"><span className="clue-direction">{entry.direction === 'A' ? 'HORIZONTAL' : 'VERTICAL'}</span><span className="clue-text">{entry.answer.clue}</span></span><ChevronRight className="clue-arrow" size={15}/></button>)}</div></aside>
      </section>

      <section className="group-note" id="sobre"><div className="note-icon">✳</div><div><div className="section-kicker">APRENDER JUNTOS</div><h2>Uma boa conversa também<br/>faz parte da resposta.</h2><p>Formem grupos, debatam as pistas e compartilhem o raciocínio. Depois, façam uma correção coletiva para retomar os conceitos que merecem mais atenção.</p></div><div className="note-side"><span>OBJETIVO</span><p>Reconhecer e aplicar sinais de pontuação e regras de acentuação gráfica.</p><span className="note-line"/><span>CONTEÚDOS</span><p>Pontuação <i>·</i> Acentuação gráfica</p></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">&</span><span>caderno<span className="brand-dot">.</span></span></a><span>Feito para aprender, uma palavra de cada vez.</span><a href="#top" className="back-top">VOLTAR AO TOPO ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
