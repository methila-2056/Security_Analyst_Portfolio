export default function SectionHeading({ index, label, title, accent, description, meta }) {
  return (
    <header className="chapter">
      <div className="chapter__rail">
        <span className="chapter__index">{index}</span>
        <span className="chapter__label">{label}</span>
        <span className="chapter__rule" aria-hidden="true" />
        <span className="chapter__meta">{meta}</span>
      </div>
      <div className="chapter__body">
        <h2 className="chapter__title">
          {title} {accent ? <em>{accent}</em> : null}
        </h2>
        {description ? <p className="chapter__description">{description}</p> : null}
      </div>
    </header>
  );
}
