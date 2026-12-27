import { MAX_QUANTITY } from "@/lib/cart";

export function Quantity({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const button = "size-12 text-xl disabled:text-line";
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-line">
      <button
        type="button"
        aria-label="Kurangi"
        disabled={value <= 1}
        onClick={() => onChange(value - 1)}
        className={button}
      >
        −
      </button>
      <span aria-live="polite" className="w-8 text-center">
        <span key={value} className="rise inline-block">
          {value}
        </span>
      </span>
      <button
        type="button"
        aria-label="Tambah"
        disabled={value >= MAX_QUANTITY}
        onClick={() => onChange(value + 1)}
        className={button}
      >
        +
      </button>
    </div>
  );
}
