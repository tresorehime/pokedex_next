export const formatId = (id: number): string =>
    `#${String(id).padStart(3, "0")}`;

export const capitalize = (text: string): string =>
    text.charAt(0).toUpperCase() + text.slice(1);

export const formatPrice = (price: number): string =>
    new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" }).format(price);

