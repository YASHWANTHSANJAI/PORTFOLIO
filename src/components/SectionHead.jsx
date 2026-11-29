/**
 * Section header: index + label, a large title that slides up line by line,
 * and a short note. `title` is an array of lines (strings or JSX).
 */
export default function SectionHead({ num, label, title, note }) {
  return (
    <div className="sec-head reveal">
      <p className="sec-num"><b>{num}</b>{label}</p>
      <h2>{title.map((line, i) => <span className="mask" key={i}><span>{line}</span></span>)}</h2>
      <p className="sec-note">{note}</p>
    </div>
  );
}
