/** Telefone público do Osteria/Delly no CSV de prospecção. Não inventar outro. */
export const WHATSAPP_E164 = "5588982154553";
export const WHATSAPP_DISPLAY = "+55 88 98215-4553";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Vim pelo site da Osteria Preá e gostaria de fazer um pedido ou reservar uma mesa.";

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(message)}`;
}
