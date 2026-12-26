/** One section of the page view, with a title and an optional line under it. */
export default function Block({ id, title, note, children }: { id: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-[168px] pb-14 lg:scroll-mt-[96px]">
      <h2 className="font-heading text-2xl font-bold tracking-tight text-ink">{title}</h2>
      {note && <p className="mt-1 text-ink-2">{note}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
