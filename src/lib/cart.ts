export type CartItem = { id: string; name: string; price: number; image_url: string | null; quantity: number };
const key = 'essenceza-cart';
export function readCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try { return JSON.parse(window.localStorage.getItem(key) || '[]') as CartItem[]; } catch { return []; }
}
export function writeCart(items: CartItem[]) {
  window.localStorage.setItem(key, JSON.stringify(items));
  window.dispatchEvent(new Event('essenceza-cart-change'));
}
export function addToCart(item: Omit<CartItem, 'quantity'>) {
  const items = readCart();
  const found = items.find((current) => current.id === item.id);
  if (found) found.quantity += 1;
  else items.push({ ...item, quantity: 1 });
  writeCart(items);
}
