import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export type OrderByOption =
  | "name-asc"
  | "name-desc"
  | "balance-asc"
  | "balance-desc";

const ORDER_BY_LABELS: Record<OrderByOption, string> = {
  "name-asc": "A - Z",
  "name-desc": "Z - A",
  "balance-asc": "Menor saldo",
  "balance-desc": "Maior saldo",
};

interface AccountsFilterProps {
  value: OrderByOption;
  onChange: (value: OrderByOption) => void;
}

export default function AccountsFilter({
  value,
  onChange,
}: AccountsFilterProps) {
  return (
    <Select value={value} onValueChange={(v) => onChange(v as OrderByOption)}>
        <SelectTrigger className="w-full max-w-48">
          <SelectValue>{(v: OrderByOption) => ORDER_BY_LABELS[v]}</SelectValue>
        </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Ordenar por...</SelectLabel>
          {(Object.keys(ORDER_BY_LABELS) as OrderByOption[]).map((key) => (
            <SelectItem key={key} value={key}>
              {ORDER_BY_LABELS[key]}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
