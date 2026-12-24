type SectionHeadingProps = {
  description?: string;
  id: string;
  index?: string;
  title: string;
};

export function SectionHeading({
  description,
  id,
  index,
  title,
}: SectionHeadingProps) {
  return (
    <header className={`section-heading${description ? "" : " section-heading--single"}`}>
      {index && <p className="eyebrow">{index}</p>}
      <h2 id={id}>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </header>
  );
}
