export function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="max-w-2xl">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-cream-50 leading-[1.05]">{title}</h2>
      <div className="rule mt-5" />
      {text ? <p className="mt-5 text-sm sm:text-base leading-relaxed text-cream-300">{text}</p> : null}
    </div>
  );
}
