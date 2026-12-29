type TextButtonProps = { label: string; onClick: () => void; className?: string };

export function TextButton({ label, onClick, className = "" }: TextButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`-mx-1.5 min-h-11 cursor-pointer rounded-lg px-1.5 text-16 font-semibold text-white underline-offset-4 hover:underline ${className}`}
    >
      {label}
    </button>
  );
}
