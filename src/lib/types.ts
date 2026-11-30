export type CategoryKey = "ayollar" | "erkaklar" | "aksessuarlar";

export type ColorKey =
  | "qora" | "oq" | "kulrang" | "qum" | "zaytun" | "kok" | "havorang" | "jigarrang"
  | "terrakota" | "qizil" | "bordo" | "binafsha" | "sariq" | "pushti" | "firuza" | "tilla" | "rangli";

export type ProductType =
  | "dress" | "skirt" | "sweater" | "coat" | "shirt" | "pants" | "tshirt" | "jacket" | "blazer"
  | "hoodie" | "sweatshirt" | "sneakers" | "bag" | "backpack" | "cap" | "belt" | "watch"
  | "sunglasses" | "wallet";

/** Bitta rang: o'z fotosi va har bir o'lcham bo'yicha qoldig'i. */
export interface Variant {
  color: ColorKey;
  image: string;
  stock: Record<string, number>;
}

export interface Product {
  id: number;
  slug: string;
  name: string;
  category: CategoryKey;
  type: ProductType;
  price: number;
  oldPrice?: number;
  material: string;
  description: string;
  popularity: number;
  isNew?: boolean;
  sizes: string[];
  variants: Variant[];
}

export interface CartItem {
  productId: number;
  color: ColorKey;
  size: string;
  qty: number;
}

export type DeliveryMethod = "kuryer" | "olib";

export interface OrderLine {
  name: string;
  color: string;
  size: string;
  qty: number;
  price: number;
  sum: number;
}

export interface PlacedOrder {
  number: string;
  name: string;
  phone: string;
  delivery: DeliveryMethod;
  district: string;
  address: string;
  note: string;
  deliveryDate: string;
  lines: OrderLine[];
  subtotal: number;
  fee: number;
  total: number;
}
