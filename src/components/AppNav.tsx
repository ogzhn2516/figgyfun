import Link from "next/link";

export function AppNav() {
  return (
    <nav className="flex flex-wrap gap-3 border-b p-4 text-sm">
      <Link href="/products">Products</Link>
      <Link href="/create">Create</Link>
      <Link href="/cart">Cart</Link>
      <Link href="/checkout">Checkout</Link>
      <Link href="/account/orders">My Orders</Link>
      <Link href="/admin">Admin</Link>
    </nav>
  );
}
