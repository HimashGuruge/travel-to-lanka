import LinkChips from "./LinkChips.jsx";

export default function Destinations({ items }) {
  return (
    <section id="destinations" className="mx-auto max-w-[1100px] px-6 py-12">
      <h2 className="mb-6 border-l-[6px] border-ocean pl-[14px] text-[1.8rem] font-bold">
        ප්‍රධාන ගමන් ස්ථාන
      </h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(320px,1fr))] gap-5">
        {items.map((d) => (
          <div
            key={String(d._id)}
            className="group overflow-hidden rounded-lg bg-white shadow-[0_6px_20px_rgba(11,59,56,0.12)] transition hover:-translate-y-[6px] hover:shadow-[0_14px_30px_rgba(11,59,56,0.22)]"
          >
            <img
              src={d.image}
              alt={d.name}
              className="h-[220px] w-full object-cover transition-transform duration-[400ms] group-hover:scale-[1.08]"
            />
            <div className="p-4">
              <div className="font-mono text-[0.75rem] uppercase tracking-[2px] text-ocean">
                {d.tag}
              </div>
              <h3 className="mt-1 mb-1.5 text-[1.25rem]">{d.name}</h3>
              <p className="text-[0.95rem] text-muted">{d.description}</p>
              {d.linkUrl && <LinkChips links={[{ label: d.linkLabel, url: d.linkUrl }]} />}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}