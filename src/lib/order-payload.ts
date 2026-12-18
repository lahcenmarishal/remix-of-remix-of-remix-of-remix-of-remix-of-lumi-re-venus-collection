import { z } from 'zod';
import { sizes, type Product } from '@/data/catalog';

export const orderSubmissionSchema = z.object({
  customerName: z.string().trim().min(2).max(100),
  phone: z.string().trim().regex(/^(?:\+212|0)[5-7][0-9]{8}$/),
  city: z.string().trim().min(2).max(80),
  address: z.string().trim().min(5).max(400),
  items: z.array(z.object({
    productId: z.string().max(100),
    size: z.enum(sizes),
    quantity: z.number().int().min(1).max(10),
  })).min(1).max(20),
});

export type OrderSubmission = z.infer<typeof orderSubmissionSchema>;

export type SheetsOrderPayload = {
  created_at: string;
  order_id: string;
  customer_name: string;
  customer_phone: string;
  customer_city: string;
  customer_address: string;
  items_summary: string;
  total_items: number;
  total_price: number;
};

export type OrderDatabaseRow = {
  id: string;
  customer_name: string;
  phone: string;
  city: string;
  address: string;
  items: { product_id: string; name: string; size: string; quantity: number; unit_price: number }[];
  total: number;
  status: 'pending';
  created_at: string;
};

export function buildOrderPayload(data: OrderSubmission, products: readonly Product[], orderId: string, createdAt: string) {
  const catalog = new Map(products.map(product => [product.id, product]));
  const items = data.items.map(item => {
    const product = catalog.get(item.productId);
    if (!product || !product.active || !product.available || !product.sizes.includes(item.size)) {
      throw new Error('Ce modèle ou cette taille n’est pas disponible.');
    }
    return { product_id: product.id, name: product.name, size: item.size, quantity: item.quantity, unit_price: product.price };
  });
  const total = items.reduce((sum, item) => sum + item.unit_price * item.quantity, 0);
  const payload: SheetsOrderPayload = {
    created_at: createdAt,
    order_id: orderId,
    customer_name: data.customerName,
    customer_phone: data.phone,
    customer_city: data.city,
    customer_address: data.address,
    items_summary: items.map(item => `${item.name} × ${item.quantity}`).join('; '),
    total_items: items.reduce((sum, item) => sum + item.quantity, 0),
    total_price: total,
  };

  const databaseOrder: OrderDatabaseRow = {
    id: orderId,
    customer_name: data.customerName,
    phone: data.phone,
    city: data.city,
    address: data.address,
    items,
    total,
    status: 'pending',
    created_at: createdAt,
  };

  return { reference: orderId.slice(0, 8).toUpperCase(), total, payload, databaseOrder };
}