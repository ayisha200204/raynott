export default function SectionTitle({
  eyebrow,
  title,
  description,
  centered = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  centered?: boolean;
}) {
  return (
    <div className={`${centered ? 'mx-auto text-center' : ''} mb-10 max-w-2xl`}>
      {eyebrow && <p className="section-kicker mb-3">{eyebrow}</p>}
      <h2 className="section-heading">{title}</h2>
      {description && <p className="mt-4 leading-7 text-slate-600">{description}</p>}
    </div>
  );
}