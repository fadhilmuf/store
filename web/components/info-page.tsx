export function InfoPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-[60ch] text-[17px]">
      <h1 className="mb-6 text-[28px] leading-tight font-medium lg:text-4xl">{title}</h1>
      {children}
    </div>
  );
}
