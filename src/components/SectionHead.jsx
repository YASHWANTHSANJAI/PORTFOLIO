export default function SectionHead({ index, title, outline, note }) {
  return (
    <div className="sec-head">
      <div>
        <p className="sec-index">{index}</p>
        <h2>{title} <em>{outline}</em></h2>
      </div>
      <p className="sec-note">{note}</p>
    </div>
  );
}
