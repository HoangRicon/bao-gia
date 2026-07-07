export type OrderStatus = 'pending' | 'confirmed' | 'delivering' | 'delivered' | 'cancelled' | 'returned';
export type PaymentMethod = 'cash' | 'transfer' | 'debt';
export type PaymentStatus = 'paid' | 'partial' | 'unpaid';
export type DeliverySlot = 'morning' | 'afternoon' | 'evening';
export type ProductType = 'fresh' | 'stored';
export type AlertType = 'normal' | 'out_of_stock' | 'low_stock' | 'overstock';
export type CustomerGroup = 'vip' | 'regular' | 'new';
export type EmployeeRole = 'admin' | 'sales' | 'accountant' | 'warehouse';
export type PurchaseOrderStatus = 'draft' | 'ordered' | 'partial' | 'received' | 'returned';
export type AuditAction = 'create' | 'update' | 'delete' | 'login' | 'logout';

export interface Customer {
  id: string;
  code: string;
  name: string;
  phone: string;
  phone2?: string;
  address: string;
  district?: string;
  city: string;
  customerGroup: 'vip' | 'regular' | 'new';
  debtLimit?: number;
  notes?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  unit: string;
  retailPrice: number;
  wholesalePrice?: number;
  costPrice?: number;
  productType: ProductType;
  minStock?: number;
  image?: string;
  barcode?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
  notes?: string;
  prepared?: boolean;
}

export interface Order {
  id: string;
  code: string;
  orderType: 'daily' | 'weekly';
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  staffId: string;
  staffName: string;
  deliveryStaffId?: string;
  deliveryStaffName?: string;
  orderDate: string;
  deliveryDate: string;
  deliverySlot?: DeliverySlot;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  discount?: number;
  discountType?: 'percent' | 'amount';
  subtotal: number;
  total: number;
  notes?: string;
  items: OrderItem[];
  createdAt: string;
}

export interface InventoryItem {
  id: string;
  productId: string;
  productName: string;
  productCode: string;
  category: string;
  productType: ProductType;
  unit: string;
  openingStock: number;
  totalImport: number;
  totalExport: number;
  closingStock: number;
  minStock: number;
  avgCost?: number;
  alertStatus: AlertType;
  location?: string;
  updatedAt: string;
}

export type ReceivableDebtStatus = 'normal' | 'warning' | 'overdue' | 'locked';
export type PayableDebtStatus = 'normal' | 'warning' | 'overdue' | 'locked';

export interface Receivable {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  totalBilled: number;
  totalPaid: number;
  totalOutstanding: number;
  lastPaymentDate?: string;
  lastOrderDate?: string;
  overdueDays: number;
  status: ReceivableDebtStatus;
  invoiceCount: number;
}

export interface Payable {
  id: string;
  supplierId: string;
  supplierName: string;
  supplierPhone: string;
  supplierAddress: string;
  totalBilled: number;
  totalPaid: number;
  totalOutstanding: number;
  lastPaymentDate?: string;
  lastPurchaseDate?: string;
  overdueDays: number;
  status: PayableDebtStatus;
  invoiceCount: number;
}

export interface RevenueDay {
  date: string;
  label: string;
  revenue: number;
  orderCount: number;
}

export interface Notification {
  id: string;
  type: 'order_created' | 'delivery_complete' | 'payment_received' | 'stock_alert' | 'debt_overdue';
  title: string;
  message: string;
  link?: string;
  read: boolean;
  createdAt: string;
}

export interface User {
  id: string;
  code: string;
  name: string;
  role: 'admin' | 'sales' | 'accountant' | 'warehouse';
  avatar?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: 'create' | 'update' | 'delete' | 'login' | 'logout';
  module: string;
  objectName: string;
  objectId?: string;
  ipAddress: string;
  details?: string;
}

export interface Role {
  id: string;
  name: string;
  code: string;
  description: string;
  permissions: Record<string, string[]>;
  userCount: number;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  phone: string;
  phone2?: string;
  address: string;
  email?: string;
  contactPerson?: string;
  taxCode?: string;
  industry?: string;
  notes?: string;
  status: 'active' | 'inactive';
  createdAt: string;
}

export interface Employee {
  id: string;
  code: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  role: 'admin' | 'sales' | 'accountant' | 'warehouse';
  status: 'active' | 'inactive' | 'locked';
  joinDate: string;
  dob?: string;
  gender?: 'male' | 'female' | 'other';
  notes?: string;
}

export interface PurchaseOrder {
  id: string;
  code: string;
  supplierId: string;
  supplierName: string;
  purchaseDate: string;
  warehouseId: string;
  warehouseName: string;
  invoiceNumber?: string;
  deliveryPerson?: string;
  deliveryPhone?: string;
  staffId: string;
  staffName: string;
  status: 'draft' | 'ordered' | 'partial' | 'received' | 'returned';
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  discount: number;
  total: number;
  notes?: string;
  items: PurchaseItem[];
  createdAt: string;
}

export interface PurchaseItem {
  id: string;
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  receivedQty: number;
  unitPrice: number;
  total: number;
  expiryDate?: string;
}

export interface Invoice {
  id: string;
  code: string;
  orderId: string;
  customerId: string;
  customerName: string;
  customerAddress: string;
  issueDate: string;
  staffId: string;
  staffName: string;
  subtotal: number;
  vatRate: number;
  vatAmount: number;
  discount: number;
  total: number;
  paymentMethod: 'cash' | 'transfer' | 'debt';
  paymentStatus: 'paid' | 'partial' | 'unpaid';
  notes?: string;
  items: InvoiceItem[];
  createdAt: string;
}

export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
}
