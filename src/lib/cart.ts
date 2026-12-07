export type PriceOption = {
  label: string;
  value: number;
};

export type CartLine = {
  key: string;
  name: string;
  category: string;
  optionLabel: string;
  unitPrice: number;
  qty: number;
};

/** Extrai opções de preço a partir de strings do cardápio (ex.: "R$ 52 / R$ 94"). */
export function parsePriceOptions(price?: string): PriceOption[] {
  if (!price) return [];

  const normalized = price.replace(/\u00a0/g, " ").trim();
  const matches = [...normalized.matchAll(/R\$\s*(\d+(?:[.,]\d+)?)/gi)];
  if (matches.length === 0) return [];

  const values = matches.map((m) =>
    Number.parseFloat(m[1].replace(",", ".")),
  );

  if (values.length === 1) {
    const prefix = /a partir/i.test(normalized) ? "a partir de" : "un";
    return [{ label: prefix, value: values[0] }];
  }

  // Dois valores: meia/inteira (massas) ou M/G (pizzas)
  if (/fatias|M\s*·|pizza/i.test(normalized) || values[1] / values[0] < 2.2) {
    // Heurística: se a razão for tipicamente M/G ou meia/inteira
  }

  return [
    { label: "opção 1", value: values[0] },
    { label: "opção 2", value: values[1] },
  ];
}

export function priceOptionsForItem(
  price: string | undefined,
  categoryId: string,
): PriceOption[] {
  const options = parsePriceOptions(price);
  if (options.length === 0) return [];
  if (options.length === 1) return options;

  if (categoryId === "pizzas") {
    return [
      { label: "M (6 fatias)", value: options[0].value },
      { label: "G (12 fatias)", value: options[1].value },
    ];
  }

  if (
    categoryId === "massas" ||
    categoryId === "risottos" ||
    categoryId === "saladas"
  ) {
    return [
      { label: "meia", value: options[0].value },
      { label: "inteira", value: options[1].value },
    ];
  }

  return [
    { label: `R$ ${options[0].value}`, value: options[0].value },
    { label: `R$ ${options[1].value}`, value: options[1].value },
  ];
}

export function formatBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

export function cartLineKey(
  categoryId: string,
  name: string,
  optionLabel: string,
) {
  return `${categoryId}::${name}::${optionLabel}`;
}

export function cartTotal(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.unitPrice * line.qty, 0);
}

export function cartItemCount(lines: CartLine[]) {
  return lines.reduce((sum, line) => sum + line.qty, 0);
}

export function buildOrderWhatsAppMessage(lines: CartLine[]) {
  if (lines.length === 0) {
    return "Olá! Vim pelo site da Osteria Preá e gostaria de fazer um pedido.";
  }

  const rows = lines.map((line) => {
    const sub = line.unitPrice * line.qty;
    const option =
      line.optionLabel && line.optionLabel !== "un"
        ? ` — ${line.optionLabel}`
        : "";
    return `• ${line.qty}x ${line.name}${option} (${formatBRL(line.unitPrice)}) = ${formatBRL(sub)}`;
  });

  return [
    "Olá! Vim pelo site da Osteria Preá e gostaria de fazer o seguinte pedido:",
    "",
    ...rows,
    "",
    `Total estimado: ${formatBRL(cartTotal(lines))}`,
    "",
    "Podem confirmar disponibilidade, retirada/entrega e a taxa de serviço (10% opcional)?",
  ].join("\n");
}
