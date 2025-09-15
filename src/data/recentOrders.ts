export interface Order {
  id: number;
  customer: string;
  amount: number;
  date: string;
  status: "Pending" | "Completed" | "Cancelled";
}

export const recentOrders: Order[] = [
  { id: 1, customer: "Alice Smith", amount: 199, date: "2025-09-12", status: "Completed" },
  { id: 2, customer: "John Doe", amount: 299, date: "2025-09-13", status: "Pending" },
  { id: 3, customer: "Jane Lee", amount: 149, date: "2025-09-13", status: "Completed" },
  { id: 4, customer: "Mike Brown", amount: 499, date: "2025-09-14", status: "Cancelled" },
  { id: 5, customer: "Sara White", amount: 349, date: "2025-09-14", status: "Completed" },
];