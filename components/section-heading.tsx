type SectionHeadingProps = {
  description: string;
  id: string;
  index: string;
  title: string;
};

export function SectionHeading({
  description,
  id,
  index,
  title,
}: SectionHeadingProps) {
  return (
    <header className="section-heading">
      <p className="eyebrow">{index}</p>
      <h2 id={id}>{title}</h2>
      <p className="section-heading__description">{description}</p>
    </header>
  );
}
