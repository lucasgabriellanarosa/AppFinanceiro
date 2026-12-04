const formatter = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL'
});

export const formatterToBRL = (balance: number) => {
    return formatter.format(balance)
}