export function PageHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="pt-10 lg:pt-16 pb-10">
      <h1 className="display h1">{title}</h1>
      {intro && <p className="lead mt-5">{intro}</p>}
    </div>
  );
}
