import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, Check, CheckCircle2, ChevronRight, CircleHelp, Eraser, Lightbulb, RotateCcw, Sparkles } from 'lucide-react';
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

function App() {
  const [values, setValues] = useState(() => Object.fromEntries(answers.map((a) => [a.n, ''])));
  const [checked, setChecked] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [active, setActive] = useState(1);
  const solved = answers.filter((a) => clean(values[a.n] || '') === clean(a.word)).length;
  const progress = Math.round((solved / answers.length) * 100);
  const update = (n, value) => { setValues((prev) => ({ ...prev, [n]: value.toLocaleUpperCase('pt-BR') })); setChecked(false); };
  const reset = () => { setValues(Object.fromEntries(answers.map((a) => [a.n, '']))); setChecked(false); setActive(1); };
  const submit = () => setChecked(true);

  return <div className="site-shell">
    <nav className="topbar"><a className="brand" href="#top"><span className="brand-mark">&</span><span>caderno<span className="brand-dot">.</span></span></a><div className="nav-center"><span className="nav-dot"/> LÍNGUA PORTUGUESA <span className="nav-slash">/</span> 1º BIMESTRE</div><a className="nav-link" href="#sobre">Sobre a atividade <ChevronRight size={14}/></a></nav>

    <main id="top">
      <section className="hero"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> DESAFIO EM GRUPO <span className="eyebrow-line"/></div><h1>Entre pontos<br/>& <em>acentos.</em></h1><p className="hero-text">Uma cruzadinha para colocar os conhecimentos de Língua Portuguesa em jogo — letra por letra.</p><div className="hero-meta"><span><span className="meta-number">20</span> PALAVRAS</span><span className="meta-sep"/><span><span className="meta-number">02</span> TEMAS</span><span className="meta-sep"/><span><span className="meta-number">∞</span> APRENDIZADO</span></div></div>
        <div className="hero-art" aria-hidden="true"><div className="art-ring ring-one"/><div className="art-ring ring-two"/><span className="art-comma">,</span><span className="art-quote">“</span><span className="art-dot">.</span><span className="art-star">✳</span><span className="art-caption">PALAVRA<br/>PUXA PALAVRA</span><div className="art-tile">á</div><span className="art-note">P · A · L · A · V · R · A</span></div>
      </section>

      <section className="activity-head"><div><div className="section-kicker">01 — A ATIVIDADE</div><h2>Resolva a cruzadinha</h2><p>Leia as dicas e preencha as respostas. Os acentos não são obrigatórios nos campos.</p></div><div className="progress-wrap"><div className="progress-label"><span>SEU PROGRESSO</span><strong>{solved}<i> / 20</i></strong></div><div className="progress-track"><span style={{ width: `${progress}%` }}/></div><div className="progress-caption">{progress === 100 ? 'Mandou muito bem!' : `${progress}% concluído`}</div></div></section>

      <section className="workspace">
        <div className="board-panel"><div className="panel-top"><div className="panel-title"><span className="panel-icon"><Sparkles size={15}/></span><div><strong>Folha de respostas</strong><small>Preencha cada palavra com atenção</small></div></div><button className="reset-btn" onClick={reset} title="Limpar respostas"><RotateCcw size={15}/><span>Recomeçar</span></button></div>
          <div className="answer-grid">{answers.map((a) => { const good = clean(values[a.n] || '') === clean(a.word); const bad = checked && !good; return <label key={a.n} className={`answer-row ${active === a.n ? 'selected' : ''} ${good ? 'correct' : ''} ${bad ? 'incorrect' : ''}`} onClick={() => setActive(a.n)}><span className="answer-number">{String(a.n).padStart(2, '0')}</span><span className="direction">{a.dir === 'H' ? <ArrowRight size={13}/> : <ArrowDown size={13}/>}</span><input aria-label={`Resposta ${a.n}`} value={values[a.n]} onChange={(e) => update(a.n, e.target.value)} onFocus={() => setActive(a.n)} autoComplete="off" spellCheck="false"/><span className="answer-length">{clean(a.word).length} letras</span>{good && <Check size={14} className="row-check"/>}</label>; })}</div>
          <div className="board-actions"><button className="hint-btn" onClick={() => setShowHint((v) => !v)}><Lightbulb size={16}/>{showHint ? 'Ocultar dica' : 'Precisa de uma dica?'}</button><button className="check-btn" onClick={submit}>Conferir respostas <ChevronRight size={16}/></button></div>
          {showHint && <div className="hint-box"><CircleHelp size={17}/><p><strong>Uma pista:</strong> comece pelas palavras que você já conhece. A dica informa o número de letras; use as setas para identificar os dois temas.</p></div>}
          {checked && <div className={`result-box ${solved === 20 ? 'all-done' : ''}`}><CheckCircle2 size={18}/><div><strong>{solved === 20 ? 'Cruzadinha completa!' : `${solved} de 20 respostas corretas`}</strong><span>{solved === 20 ? 'Agora é hora de explicar as pistas para o grupo.' : 'Revise as respostas marcadas e tente novamente.'}</span></div></div>}
        </div>
        <aside className="clues-panel"><div className="clues-heading"><div><div className="section-kicker">AS PISTAS</div><h3>Encontre a palavra</h3></div><span className="clue-count">20 pistas</span></div><div className="clue-list">{answers.map((a) => <button key={a.n} onClick={() => { setActive(a.n); document.querySelector(`input[aria-label="Resposta ${a.n}"]`)?.focus(); }} className={`clue ${active === a.n ? 'active' : ''}`}><span className="clue-index">{String(a.n).padStart(2, '0')}</span><span className="clue-body"><span className="clue-direction">{a.dir === 'H' ? 'HORIZONTAL' : 'VERTICAL'}</span><span className="clue-text">{a.clue}</span></span><ChevronRight className="clue-arrow" size={15}/></button>)}</div></aside>
      </section>

      <section className="group-note" id="sobre"><div className="note-icon">✳</div><div><div className="section-kicker">APRENDER JUNTOS</div><h2>Uma boa conversa também<br/>faz parte da resposta.</h2><p>Formem grupos, debatam as pistas e compartilhem o raciocínio. Depois, façam uma correção coletiva para retomar os conceitos que merecem mais atenção.</p></div><div className="note-side"><span>OBJETIVO</span><p>Reconhecer e aplicar sinais de pontuação e regras de acentuação gráfica.</p><span className="note-line"/><span>CONTEÚDOS</span><p>Pontuação <i>·</i> Acentuação gráfica</p></div></section>
    </main>
    <footer><a className="brand footer-brand" href="#top"><span className="brand-mark">&</span><span>caderno<span className="brand-dot">.</span></span></a><span>Feito para aprender, uma palavra de cada vez.</span><a href="#top" className="back-top">VOLTAR AO TOPO ↑</a></footer>
  </div>;
}

createRoot(document.getElementById('root')).render(<App/>);
