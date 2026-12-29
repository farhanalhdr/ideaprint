type NoticeProps = { title: string; text: string };

export function Notice({ title, text }: NoticeProps) {
  return (
    <div role="alert" className="rounded-3xl bg-cream px-5 py-4.5 text-ink lg:rounded-[1.75rem] lg:px-7 lg:py-6">
      <p className="font-display text-20 leading-[1.2] font-semibold lg:text-25">{title}</p>
      <p className="mt-2 text-pretty lg:mt-3">{text}</p>
    </div>
  );
}
