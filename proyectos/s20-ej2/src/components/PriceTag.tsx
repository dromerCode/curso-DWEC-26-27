export type PriceTagProps = {
  amount: number;
};

export default function PriceTag({ amount }: PriceTagProps) {
  return <span className="font-semibold">{amount.toFixed(2)} €</span>;
}
