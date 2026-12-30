const formatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export const formatterToBRL = (balance: number) => {
  return formatter.format(balance / 100);
};

export function formatterBRLtoNumber(value: string): number {
  const normalized = value
    .replace(/[^\d,-]/g, "") // remove "R$", pontos e espaços
    .replace(",", ".");
  return Number(normalized) * 100;
}

export const onChangeFormatterToBRL = (
  e: React.ChangeEvent<HTMLInputElement>,
) => {
  const digits = e.target.value.replace(/\D/g, "");

  const formatted = formatterToBRL(Number(digits || 0));

  return formatted;
};
