// The one example used to explain every SQL idea: ChaiKart, a small online shop.
export const customers = [
  { cust_id: 1, name: 'Asha', city: 'Pune', phone: '98220' },
  { cust_id: 2, name: 'Ravi', city: 'Mumbai', phone: '99300' },
  { cust_id: 3, name: 'Meera', city: 'Delhi', phone: '98100' },
];
export const products = [
  { prod_id: 10, item: 'Pen', category: 'Stationery', price: 10 },
  { prod_id: 11, item: 'Bag', category: 'Travel', price: 500 },
  { prod_id: 12, item: 'Book', category: 'Study', price: 200 },
];
export const orders = [
  { order_id: 101, cust_id: 1, day: 'Mon', status: 'paid' },
  { order_id: 102, cust_id: 2, day: 'Mon', status: 'new' },
  { order_id: 103, cust_id: 1, day: 'Tue', status: 'shipped' },
];
export const items = [
  { order_id: 101, prod_id: 10, qty: 5 },
  { order_id: 101, prod_id: 12, qty: 1 },
  { order_id: 102, prod_id: 11, qty: 1 },
  { order_id: 103, prod_id: 10, qty: 2 },
];
// One row per product sold, with the money it earned.
export const sales = items.map((i) => {
  const o = orders.find((x) => x.order_id === i.order_id);
  const p = products.find((x) => x.prod_id === i.prod_id);
  const c = customers.find((x) => x.cust_id === o.cust_id);
  return { order_id: o.order_id, day: o.day, name: c.name, city: c.city, item: p.item, qty: i.qty, amount: i.qty * p.price };
});
