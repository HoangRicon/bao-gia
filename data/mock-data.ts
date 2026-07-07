import type {
  Customer, Product, Order, InventoryItem, Receivable,
  RevenueDay, Notification, User, Payable,
} from '@/types';

export type Supplier = {
  id: string; code: string; name: string; phone: string; phone2?: string;
  address: string; email?: string; contactPerson?: string; taxCode?: string;
  industry?: string; notes?: string; status: 'active' | 'inactive';
  createdAt: string;
};

export type Employee = {
  id: string; code: string; name: string; phone: string; email?: string;
  address?: string; role: 'admin' | 'sales' | 'accountant' | 'warehouse';
  status: 'active' | 'inactive' | 'locked';
  joinDate: string; dob?: string; gender?: 'male' | 'female' | 'other';
  notes?: string; avatar?: string;
};

export type PurchaseOrder = {
  id: string; code: string; supplierId: string; supplierName: string;
  purchaseDate: string; warehouseId: string; warehouseName: string;
  invoiceNumber?: string; deliveryPerson?: string; deliveryPhone?: string;
  staffId: string; staffName: string; status: 'draft' | 'ordered' | 'partial' | 'received' | 'returned';
  subtotal: number; vatRate: number; vatAmount: number; discount: number; total: number;
  notes?: string; items: PurchaseItem[]; createdAt: string;
};

export type PurchaseItem = {
  id: string; productId: string; productName: string; unit: string;
  quantity: number; receivedQty: number; unitPrice: number; total: number;
  expiryDate?: string;
};

export type Invoice = {
  id: string; code: string; orderId: string;
  customerId: string; customerName: string; customerAddress: string;
  issueDate: string; staffId: string; staffName: string;
  subtotal: number; vatRate: number; vatAmount: number;
  discount: number; total: number;
  paymentMethod: 'cash' | 'transfer' | 'debt';
  paymentStatus: 'paid' | 'partial' | 'unpaid';
  notes?: string; items: InvoiceItem[]; createdAt: string;
};

export type InvoiceItem = {
  id: string; productId: string; productName: string; unit: string;
  quantity: number; unitPrice: number; total: number;
};

export type AuditLog = {
  id: string; timestamp: string; userId: string; userName: string;
  action: 'create' | 'update' | 'delete' | 'login' | 'logout';
  module: string; objectName: string; objectId?: string;
  ipAddress: string; details?: string;
};

export type Role = {
  id: string; name: string; code: string; description: string;
  permissions: Record<string, string[]>;
  userCount: number;
};

export const currentUser: User = {
  id: 'U001', code: 'NV001', name: 'Nguyễn Văn Minh',
  role: 'sales',
};

export const customers: Customer[] = [
  { id: 'C001', code: 'KH001', name: 'Công ty TNHH Thực Phẩm Sạch Miền Nam', phone: '0909123456', phone2: '02837561234', address: '123 Nguyễn Trãi, Quận 1', district: 'Quận 1', city: 'TP. Hồ Chí Minh', customerGroup: 'vip', debtLimit: 50_000_000, notes: 'Khách hàng VIP, thanh toán cuối tháng', status: 'active', createdAt: '2025-01-15T08:00:00Z' },
  { id: 'C002', code: 'KH002', name: 'Nhà hàng Hương Việt', phone: '0912345678', address: '45 Lê Lợi, Quận 3', district: 'Quận 3', city: 'TP. Hồ Chí Minh', customerGroup: 'vip', debtLimit: 30_000_000, status: 'active', createdAt: '2025-02-10T09:00:00Z' },
  { id: 'C003', code: 'KH003', name: 'Trần Thị Lan', phone: '0934567890', address: '78 Phạm Hùng, Quận 8', district: 'Quận 8', city: 'TP. Hồ Chí Minh', customerGroup: 'regular', debtLimit: 10_000_000, status: 'active', createdAt: '2025-03-05T10:00:00Z' },
  { id: 'C004', code: 'KH004', name: 'Cửa hàng Tiện lợi Hoa Mai', phone: '0945678901', address: '12 Nguyễn Ảnh Thủ, Quận 12', district: 'Quận 12', city: 'TP. Hồ Chí Minh', customerGroup: 'regular', status: 'active', createdAt: '2025-03-20T14:00:00Z' },
  { id: 'C005', code: 'KH005', name: 'Quán Ăn Gia Đình Bình An', phone: '0956789012', address: '34 Trần Não, Quận 2', district: 'Quận 2', city: 'TP. Hồ Chí Minh', customerGroup: 'new', status: 'active', createdAt: '2025-06-01T11:00:00Z' },
  { id: 'C006', code: 'KH006', name: 'Siêu thị Mini Sáng Tạo', phone: '0967890123', address: '56 Điện Biên Phủ, Quận Bình Thạnh', district: 'Quận Bình Thạnh', city: 'TP. Hồ Chí Minh', customerGroup: 'vip', debtLimit: 100_000_000, status: 'active', createdAt: '2025-01-20T08:00:00Z' },
  { id: 'C007', code: 'KH007', name: 'Phạm Văn Tuấn', phone: '0978901234', address: '90 Lê Văn Việt, Quận 9', district: 'Quận 9', city: 'TP. Hồ Chí Minh', customerGroup: 'regular', debtLimit: 5_000_000, status: 'active', createdAt: '2025-04-15T09:00:00Z' },
  { id: 'C008', code: 'KH008', name: 'Cơm Tấm Kiều Hối', phone: '0989012345', address: '21 Nguyễn Thị Định, Quận Bình Tân', district: 'Quận Bình Tân', city: 'TP. Hồ Chí Minh', customerGroup: 'new', status: 'active', createdAt: '2025-06-10T10:00:00Z' },
  { id: 'C009', code: 'KH009', name: 'Cửa hàng Bách Hóa Phúc An', phone: '0901122334', address: '88 Trần Hưng Đạo, Quận 5', district: 'Quận 5', city: 'TP. Hồ Chí Minh', customerGroup: 'regular', status: 'active', createdAt: '2025-05-01T08:00:00Z' },
  { id: 'C010', code: 'KH010', name: 'Trung tâm Tiệc cưới Hồng Phát', phone: '0912233445', address: '100 Nguyễn Huệ, Quận 1', district: 'Quận 1', city: 'TP. Hồ Chí Minh', customerGroup: 'vip', debtLimit: 80_000_000, status: 'active', createdAt: '2025-02-15T08:00:00Z' },
  { id: 'C011', code: 'KH011', name: 'Quán Cà Phê Sáng Tạo', phone: '0922334455', address: '25 Pasteur, Quận 1', district: 'Quận 1', city: 'TP. Hồ Chí Minh', customerGroup: 'new', status: 'active', createdAt: '2025-07-01T10:00:00Z' },
  { id: 'C012', code: 'KH012', name: 'Lê Thị Hà My', phone: '0933445566', address: '42 Trần Quốc Toản, Quận 3', district: 'Quận 3', city: 'TP. Hồ Chí Minh', customerGroup: 'regular', debtLimit: 3_000_000, status: 'inactive', createdAt: '2025-03-10T08:00:00Z' },
];

export const products: Product[] = [
  { id: 'P001', code: 'SP001', name: 'Ba chỉ bò Mỹ', category: 'Thịt bò', unit: 'kg', retailPrice: 185_000, wholesalePrice: 175_000, costPrice: 155_000, productType: 'fresh', minStock: 20, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P002', code: 'SP002', name: 'Thịt nạc xay', category: 'Thịt heo', unit: 'kg', retailPrice: 95_000, wholesalePrice: 90_000, costPrice: 80_000, productType: 'fresh', minStock: 30, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P003', code: 'SP003', name: 'Ức gà công nghiệp', category: 'Thịt gà', unit: 'kg', retailPrice: 65_000, wholesalePrice: 62_000, costPrice: 55_000, productType: 'fresh', minStock: 40, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P004', code: 'SP004', name: 'Cá basa fillet', category: 'Thủy sản', unit: 'kg', retailPrice: 75_000, wholesalePrice: 72_000, costPrice: 62_000, productType: 'fresh', minStock: 25, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P005', code: 'SP005', name: 'Tôm thẻ', category: 'Thủy sản', unit: 'kg', retailPrice: 160_000, wholesalePrice: 155_000, costPrice: 135_000, productType: 'fresh', minStock: 15, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P006', code: 'SP006', name: 'Dầu ăn Meizan 5L', category: 'Dầu ăn', unit: 'chai', retailPrice: 135_000, wholesalePrice: 128_000, costPrice: 118_000, productType: 'stored', minStock: 20, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P007', code: 'SP007', name: 'Gạo ST25 5kg', category: 'Gạo', unit: 'bao', retailPrice: 175_000, wholesalePrice: 168_000, costPrice: 155_000, productType: 'stored', minStock: 15, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P008', code: 'SP008', name: 'Nước mắm Nam Ngư 750ml', category: 'Gia vị', unit: 'chai', retailPrice: 38_000, wholesalePrice: 35_000, costPrice: 30_000, productType: 'stored', minStock: 30, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P009', code: 'SP009', name: 'Bột ngọt Ajinomoto 500g', category: 'Gia vị', unit: 'gói', retailPrice: 28_000, wholesalePrice: 26_000, costPrice: 22_000, productType: 'stored', minStock: 40, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P010', code: 'SP010', name: 'Đường trắng', category: 'Gia vị', unit: 'kg', retailPrice: 25_000, wholesalePrice: 23_000, costPrice: 20_000, productType: 'stored', minStock: 50, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P011', code: 'SP011', name: 'Thịt ba chỉ heo', category: 'Thịt heo', unit: 'kg', retailPrice: 125_000, wholesalePrice: 120_000, costPrice: 105_000, productType: 'fresh', minStock: 25, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P012', code: 'SP012', name: 'Sườn non heo', category: 'Thịt heo', unit: 'kg', retailPrice: 145_000, wholesalePrice: 140_000, costPrice: 125_000, productType: 'fresh', minStock: 20, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P013', code: 'SP013', name: 'Thịt vai heo', category: 'Thịt heo', unit: 'kg', retailPrice: 115_000, wholesalePrice: 110_000, costPrice: 95_000, productType: 'fresh', minStock: 25, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P014', code: 'SP014', name: 'Cá mối khô', category: 'Thủy sản', unit: 'kg', retailPrice: 95_000, wholesalePrice: 90_000, costPrice: 78_000, productType: 'stored', minStock: 20, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P015', code: 'SP015', name: 'Mì Hảo Hảo 75g', category: 'Mì gói', unit: 'gói', retailPrice: 5_500, wholesalePrice: 4_800, costPrice: 4_000, productType: 'stored', minStock: 100, barcode: '8934567890123', status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P016', code: 'SP016', name: 'Nước ngọt Coca Cola 330ml', category: 'Nước giải khát', unit: 'lon', retailPrice: 12_000, wholesalePrice: 10_500, costPrice: 9_000, productType: 'stored', minStock: 50, barcode: '8934567890124', status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P017', code: 'SP017', name: 'Muối ăn tinh luyện 1kg', category: 'Gia vị', unit: 'gói', retailPrice: 12_000, wholesalePrice: 10_000, costPrice: 8_500, productType: 'stored', minStock: 50, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P018', code: 'SP018', name: 'Nước mắm Nam Ngư 1L', category: 'Gia vị', unit: 'chai', retailPrice: 55_000, wholesalePrice: 50_000, costPrice: 44_000, productType: 'stored', minStock: 20, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P019', code: 'SP019', name: 'Bánh tráng trộn', category: 'Thực phẩm chế biến', unit: 'phần', retailPrice: 15_000, wholesalePrice: 12_000, costPrice: 10_000, productType: 'fresh', minStock: 30, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'P020', code: 'SP020', name: 'Rau muống', category: 'Rau củ', unit: 'kg', retailPrice: 20_000, wholesalePrice: 18_000, costPrice: 15_000, productType: 'fresh', minStock: 10, status: 'active', createdAt: '2025-01-01T00:00:00Z' },
];

export const suppliers: Supplier[] = [
  { id: 'S001', code: 'NCC001', name: 'Công ty TNHH Thực phẩm Tân Bình', phone: '02838123456', phone2: '0909123456', address: '123 Quốc lộ 1A, Phường Bình Hưng Hòa, Quận Bình Tân, TP. HCM', email: 'contact@tanbinhfood.vn', contactPerson: 'Võ Văn Thành', taxCode: '0312345678', industry: 'Thực phẩm tổng hợp', status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'S002', code: 'NCC002', name: 'Vissan — Thịt và Thực phẩm Chế biến', phone: '02838345678', address: '456 Nguyễn Trãi, Quận 5, TP. HCM', email: 'sales@vissan.com.vn', contactPerson: 'Lê Minh Quang', taxCode: '0312345679', industry: 'Thịt và chế biến', status: 'active', createdAt: '2025-01-01T00:00:00Z' },
  { id: 'S003', code: 'NCC003', name: 'CTy TNHH TMDV Sáng Tạo Food', phone: '02838654321', phone2: '0934567890', address: '789 Đường số 7, Quận Bình Thạnh, TP. HCM', email: 'info@sangtaofood.com', contactPerson: 'Nguyễn Thị Lan', taxCode: '0312345680', industry: 'Thực phẩm', status: 'active', createdAt: '2025-01-05T00:00:00Z' },
  { id: 'S004', code: 'NCC004', name: 'Hải sản Phú Mỹ Hưng', phone: '0909123457', address: '123 Nguyễn Văn Linh, Quận 7, TP. HCM', email: 'haisonphumyhung@gmail.com', contactPerson: 'Trần Văn Hải', taxCode: '0312345681', industry: 'Hải sản', status: 'active', createdAt: '2025-02-01T00:00:00Z' },
  { id: 'S005', code: 'NCC005', name: 'Vật tư Nông nghiệp Đại Thành', phone: '02838987654', address: '99 Tỉnh lộ 8, Củ Chi, TP. HCM', email: 'daihanh.agro@gmail.com', contactPerson: 'Phạm Văn Đại', taxCode: '0312345682', industry: 'Nông sản', status: 'active', createdAt: '2025-03-01T00:00:00Z' },
];

export const employees: Employee[] = [
  { id: 'U001', code: 'NV001', name: 'Nguyễn Văn Minh', phone: '0909123456', email: 'minh.nv@company.vn', role: 'sales', status: 'active', joinDate: '2025-01-15', dob: '1995-06-20', gender: 'male', notes: 'Nhân viên xuất sắc Q1/2026' },
  { id: 'U002', code: 'NV002', name: 'Trần Văn Hùng', phone: '0912345678', email: 'hung.tv@company.vn', role: 'warehouse', status: 'active', joinDate: '2025-01-10', dob: '1993-03-15', gender: 'male' },
  { id: 'U003', code: 'NV003', name: 'Lê Thị Hương', phone: '0934567890', email: 'huong.lt@company.vn', role: 'sales', status: 'active', joinDate: '2025-02-01', dob: '1997-11-25', gender: 'female' },
  { id: 'U004', code: 'NV004', name: 'Phạm Thị Mai', phone: '0945678901', email: 'mai.pt@company.vn', role: 'accountant', status: 'active', joinDate: '2025-01-05', dob: '1994-08-10', gender: 'female' },
  { id: 'U005', code: 'NV005', name: 'Võ Quốc Bảo', phone: '0956789012', email: 'bao.vq@company.vn', role: 'admin', status: 'active', joinDate: '2024-12-01', dob: '1992-04-18', gender: 'male', notes: 'Quản lý cửa hàng' },
  { id: 'U006', code: 'NV006', name: 'Đặng Thị Thanh', phone: '0967890123', email: 'thanh.dt@company.vn', role: 'warehouse', status: 'active', joinDate: '2025-03-15', dob: '1998-01-05', gender: 'female' },
  { id: 'U007', code: 'NV007', name: 'Bùi Văn Tài', phone: '0978901234', email: 'tai.bv@company.vn', role: 'sales', status: 'locked', joinDate: '2025-04-01', dob: '1996-07-22', gender: 'male', notes: 'Đang nghỉ phép dài hạn' },
  { id: 'U008', code: 'NV008', name: 'Trần Thị Ngọc', phone: '0989012345', email: 'ngoc.tt@company.vn', role: 'sales', status: 'active', joinDate: '2025-06-01', dob: '1999-09-30', gender: 'female' },
];

const today = new Date();
const d = (daysAgo: number) => {
  const dt = new Date(today);
  dt.setDate(dt.getDate() - daysAgo);
  return dt.toISOString().split('T')[0];
};

export const orders: Order[] = [
  { id: 'O001', code: 'DH-260707-001', orderType: 'daily', customerId: 'C001', customerName: 'Công ty TNHH Thực Phẩm Sạch Miền Nam', customerPhone: '0909123456', customerAddress: '123 Nguyễn Trãi, Quận 1, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', deliveryStaffId: 'U002', deliveryStaffName: 'Trần Văn Hùng', orderDate: d(0), deliveryDate: d(0), deliverySlot: 'morning', status: 'delivering', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 1_650_000, total: 1_650_000, notes: 'Giao buổi sáng, cần gọi trước 30 phút', items: [{ id: 'I001', productId: 'P001', productName: 'Ba chỉ bò Mỹ', unit: 'kg', quantity: 5, unitPrice: 185_000, total: 925_000 }, { id: 'I002', productId: 'P005', productName: 'Tôm thẻ', unit: 'kg', quantity: 3, unitPrice: 160_000, total: 480_000 }, { id: 'I003', productId: 'P008', productName: 'Nước mắm Nam Ngư 750ml', unit: 'chai', quantity: 6, unitPrice: 38_000, total: 228_000, prepared: true }, { id: 'I004', productId: 'P009', productName: 'Bột ngọt Ajinomoto 500g', unit: 'gói', quantity: 1, unitPrice: 28_000, total: 28_000, prepared: true }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 30).toISOString() },
  { id: 'O002', code: 'DH-260707-002', orderType: 'daily', customerId: 'C002', customerName: 'Nhà hàng Hương Việt', customerPhone: '0912345678', customerAddress: '45 Lê Lợi, Quận 3, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', deliveryStaffId: 'U003', deliveryStaffName: 'Lê Thị Hương', orderDate: d(0), deliveryDate: d(0), deliverySlot: 'morning', status: 'confirmed', paymentMethod: 'cash', paymentStatus: 'unpaid', subtotal: 2_240_000, total: 2_100_000, discount: 140_000, discountType: 'amount', items: [{ id: 'I005', productId: 'P011', productName: 'Thịt ba chỉ heo', unit: 'kg', quantity: 8, unitPrice: 125_000, total: 1_000_000, prepared: true }, { id: 'I006', productId: 'P002', productName: 'Thịt nạc xay', unit: 'kg', quantity: 6, unitPrice: 95_000, total: 570_000, prepared: true }, { id: 'I007', productId: 'P003', productName: 'Ức gà công nghiệp', unit: 'kg', quantity: 5, unitPrice: 65_000, total: 325_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 15).toISOString() },
  { id: 'O003', code: 'DH-260707-003', orderType: 'daily', customerId: 'C003', customerName: 'Trần Thị Lan', customerPhone: '0934567890', customerAddress: '78 Phạm Hùng, Quận 8, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(0), deliveryDate: d(0), deliverySlot: 'afternoon', status: 'pending', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 545_000, total: 545_000, items: [{ id: 'I010', productId: 'P012', productName: 'Sườn non heo', unit: 'kg', quantity: 2, unitPrice: 145_000, total: 290_000 }, { id: 'I011', productId: 'P004', productName: 'Cá basa fillet', unit: 'kg', quantity: 2, unitPrice: 75_000, total: 150_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0).toISOString() },
  { id: 'O004', code: 'DH-260707-004', orderType: 'daily', customerId: 'C004', customerName: 'Cửa hàng Tiện lợi Hoa Mai', customerPhone: '0945678901', customerAddress: '12 Nguyễn Ảnh Thủ, Quận 12, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(0), deliveryDate: d(0), deliverySlot: 'afternoon', status: 'delivered', paymentMethod: 'transfer', paymentStatus: 'paid', subtotal: 3_180_000, total: 3_000_000, discount: 180_000, discountType: 'amount', items: [{ id: 'I013', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 10, unitPrice: 135_000, total: 1_350_000 }, { id: 'I014', productId: 'P007', productName: 'Gạo ST25 5kg', unit: 'bao', quantity: 6, unitPrice: 175_000, total: 1_050_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 6, 30).toISOString() },
  { id: 'O005', code: 'DH-260707-005', orderType: 'daily', customerId: 'C005', customerName: 'Quán Ăn Gia Đình Bình An', customerPhone: '0956789012', customerAddress: '34 Trần Não, Quận 2, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', deliveryStaffId: 'U002', deliveryStaffName: 'Trần Văn Hùng', orderDate: d(0), deliveryDate: d(0), deliverySlot: 'evening', status: 'pending', paymentMethod: 'cash', paymentStatus: 'unpaid', subtotal: 720_000, total: 720_000, notes: 'Giao buổi tối, sau 18h', items: [{ id: 'I017', productId: 'P003', productName: 'Ức gà công nghiệp', unit: 'kg', quantity: 5, unitPrice: 65_000, total: 325_000 }, { id: 'I018', productId: 'P002', productName: 'Thịt nạc xay', unit: 'kg', quantity: 3, unitPrice: 95_000, total: 285_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 0).toISOString() },
  { id: 'O006', code: 'DH-260706-001', orderType: 'daily', customerId: 'C006', customerName: 'Siêu thị Mini Sáng Tạo', customerPhone: '0967890123', customerAddress: '56 Điện Biên Phủ, Q. Bình Thạnh, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(1), deliveryDate: d(1), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'partial', subtotal: 5_500_000, total: 5_500_000, items: [{ id: 'I020', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 20, unitPrice: 135_000, total: 2_700_000 }, { id: 'I021', productId: 'P007', productName: 'Gạo ST25 5kg', unit: 'bao', quantity: 10, unitPrice: 175_000, total: 1_750_000 }, { id: 'I022', productId: 'P010', productName: 'Đường trắng', unit: 'kg', quantity: 20, unitPrice: 25_000, total: 500_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 7, 0).toISOString() },
  { id: 'O007', code: 'DH-260706-002', orderType: 'daily', customerId: 'C001', customerName: 'Công ty TNHH Thực Phẩm Sạch Miền Nam', customerPhone: '0909123456', customerAddress: '123 Nguyễn Trãi, Quận 1, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(1), deliveryDate: d(1), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 2_850_000, total: 2_850_000, items: [{ id: 'I024', productId: 'P001', productName: 'Ba chỉ bò Mỹ', unit: 'kg', quantity: 8, unitPrice: 185_000, total: 1_480_000 }, { id: 'I025', productId: 'P005', productName: 'Tôm thẻ', unit: 'kg', quantity: 5, unitPrice: 160_000, total: 800_000 }, { id: 'I026', productId: 'P004', productName: 'Cá basa fillet', unit: 'kg', quantity: 3, unitPrice: 75_000, total: 225_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 8, 30).toISOString() },
  { id: 'O008', code: 'DH-260706-003', orderType: 'daily', customerId: 'C007', customerName: 'Phạm Văn Tuấn', customerPhone: '0978901234', customerAddress: '90 Lê Văn Việt, Quận 9, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(1), deliveryDate: d(1), deliverySlot: 'afternoon', status: 'delivered', paymentMethod: 'cash', paymentStatus: 'paid', subtotal: 620_000, total: 620_000, items: [{ id: 'I028', productId: 'P011', productName: 'Thịt ba chỉ heo', unit: 'kg', quantity: 3, unitPrice: 125_000, total: 375_000 }, { id: 'I029', productId: 'P003', productName: 'Ức gà công nghiệp', unit: 'kg', quantity: 3, unitPrice: 65_000, total: 195_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 9, 0).toISOString() },
  { id: 'O009', code: 'DH-260705-001', orderType: 'daily', customerId: 'C002', customerName: 'Nhà hàng Hương Việt', customerPhone: '0912345678', customerAddress: '45 Lê Lợi, Quận 3, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(2), deliveryDate: d(2), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'cash', paymentStatus: 'paid', subtotal: 1_980_000, total: 1_900_000, discount: 80_000, discountType: 'amount', items: [{ id: 'I031', productId: 'P012', productName: 'Sườn non heo', unit: 'kg', quantity: 6, unitPrice: 145_000, total: 870_000 }, { id: 'I032', productId: 'P002', productName: 'Thịt nạc xay', unit: 'kg', quantity: 5, unitPrice: 95_000, total: 475_000 }, { id: 'I033', productId: 'P004', productName: 'Cá basa fillet', unit: 'kg', quantity: 4, unitPrice: 75_000, total: 300_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2, 7, 30).toISOString() },
  { id: 'O010', code: 'DH-260705-002', orderType: 'daily', customerId: 'C006', customerName: 'Siêu thị Mini Sáng Tạo', customerPhone: '0967890123', customerAddress: '56 Điện Biên Phủ, Q. Bình Thạnh, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(2), deliveryDate: d(2), deliverySlot: 'afternoon', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'paid', subtotal: 4_200_000, total: 4_000_000, discount: 200_000, discountType: 'amount', items: [{ id: 'I036', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 15, unitPrice: 135_000, total: 2_025_000 }, { id: 'I037', productId: 'P007', productName: 'Gạo ST25 5kg', unit: 'bao', quantity: 8, unitPrice: 175_000, total: 1_400_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2, 8, 0).toISOString() },
  { id: 'O011', code: 'DH-260704-001', orderType: 'daily', customerId: 'C003', customerName: 'Trần Thị Lan', customerPhone: '0934567890', customerAddress: '78 Phạm Hùng, Quận 8, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(3), deliveryDate: d(3), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 890_000, total: 890_000, items: [{ id: 'I039', productId: 'P011', productName: 'Thịt ba chỉ heo', unit: 'kg', quantity: 4, unitPrice: 125_000, total: 500_000 }, { id: 'I040', productId: 'P005', productName: 'Tôm thẻ', unit: 'kg', quantity: 1, unitPrice: 160_000, total: 160_000 }, { id: 'I041', productId: 'P010', productName: 'Đường trắng', unit: 'kg', quantity: 5, unitPrice: 25_000, total: 125_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3, 8, 0).toISOString() },
  { id: 'O012', code: 'DH-260703-001', orderType: 'daily', customerId: 'C004', customerName: 'Cửa hàng Tiện lợi Hoa Mai', customerPhone: '0945678901', customerAddress: '12 Nguyễn Ảnh Thủ, Quận 12, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(4), deliveryDate: d(4), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'transfer', paymentStatus: 'paid', subtotal: 2_640_000, total: 2_500_000, discount: 140_000, discountType: 'amount', items: [{ id: 'I043', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 8, unitPrice: 135_000, total: 1_080_000 }, { id: 'I044', productId: 'P008', productName: 'Nước mắm Nam Ngư 750ml', unit: 'chai', quantity: 20, unitPrice: 38_000, total: 760_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 4, 7, 0).toISOString() },
  { id: 'O013', code: 'DH-260702-001', orderType: 'daily', customerId: 'C008', customerName: 'Cơm Tấm Kiều Hối', customerPhone: '0989012345', customerAddress: '21 Nguyễn Thị Định, Q. Bình Tân, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(5), deliveryDate: d(5), deliverySlot: 'afternoon', status: 'cancelled', paymentMethod: 'cash', paymentStatus: 'unpaid', subtotal: 680_000, total: 680_000, notes: 'Khách hủy đơn — không có người nhận', items: [{ id: 'I047', productId: 'P003', productName: 'Ức gà công nghiệp', unit: 'kg', quantity: 6, unitPrice: 65_000, total: 390_000 }, { id: 'I048', productId: 'P002', productName: 'Thịt nạc xay', unit: 'kg', quantity: 2, unitPrice: 95_000, total: 190_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 5, 9, 0).toISOString() },
  { id: 'O014', code: 'DH-260701-001', orderType: 'daily', customerId: 'C001', customerName: 'Công ty TNHH Thực Phẩm Sạch Miền Nam', customerPhone: '0909123456', customerAddress: '123 Nguyễn Trãi, Quận 1, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(6), deliveryDate: d(6), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 3_200_000, total: 3_200_000, items: [{ id: 'I050', productId: 'P001', productName: 'Ba chỉ bò Mỹ', unit: 'kg', quantity: 10, unitPrice: 185_000, total: 1_850_000 }, { id: 'I051', productId: 'P005', productName: 'Tôm thẻ', unit: 'kg', quantity: 5, unitPrice: 160_000, total: 800_000 }, { id: 'I052', productId: 'P004', productName: 'Cá basa fillet', unit: 'kg', quantity: 4, unitPrice: 75_000, total: 300_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6, 7, 0).toISOString() },
  { id: 'O015', code: 'DH-260630-001', orderType: 'daily', customerId: 'C006', customerName: 'Siêu thị Mini Sáng Tạo', customerPhone: '0967890123', customerAddress: '56 Điện Biên Phủ, Q. Bình Thạnh, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(7), deliveryDate: d(7), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 6_000_000, total: 6_000_000, items: [{ id: 'I054', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 25, unitPrice: 135_000, total: 3_375_000 }, { id: 'I055', productId: 'P007', productName: 'Gạo ST25 5kg', unit: 'bao', quantity: 10, unitPrice: 175_000, total: 1_750_000 }, { id: 'I056', productId: 'P010', productName: 'Đường trắng', unit: 'kg', quantity: 30, unitPrice: 25_000, total: 750_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 7, 7, 0).toISOString() },
  { id: 'O016', code: 'DH-260629-001', orderType: 'daily', customerId: 'C009', customerName: 'Cửa hàng Bách Hóa Phúc An', customerPhone: '0901122334', customerAddress: '88 Trần Hưng Đạo, Quận 5, TP. HCM', staffId: 'U003', staffName: 'Lê Thị Hương', orderDate: d(8), deliveryDate: d(8), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'cash', paymentStatus: 'paid', subtotal: 1_200_000, total: 1_200_000, items: [{ id: 'I057', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 5, unitPrice: 135_000, total: 675_000 }, { id: 'I058', productId: 'P008', productName: 'Nước mắm Nam Ngư 750ml', unit: 'chai', quantity: 10, unitPrice: 38_000, total: 380_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 8, 7, 30).toISOString() },
  { id: 'O017', code: 'DH-260628-001', orderType: 'daily', customerId: 'C010', customerName: 'Trung tâm Tiệc cưới Hồng Phát', customerPhone: '0912233445', customerAddress: '100 Nguyễn Huệ, Quận 1, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(9), deliveryDate: d(9), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'debt', paymentStatus: 'unpaid', subtotal: 12_500_000, total: 12_000_000, discount: 500_000, discountType: 'amount', items: [{ id: 'I059', productId: 'P001', productName: 'Ba chỉ bò Mỹ', unit: 'kg', quantity: 30, unitPrice: 185_000, total: 5_550_000 }, { id: 'I060', productId: 'P005', productName: 'Tôm thẻ', unit: 'kg', quantity: 20, unitPrice: 160_000, total: 3_200_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 9, 6, 0).toISOString() },
  { id: 'O018', code: 'DH-260627-001', orderType: 'daily', customerId: 'C011', customerName: 'Quán Cà Phê Sáng Tạo', customerPhone: '0922334455', customerAddress: '25 Pasteur, Quận 1, TP. HCM', staffId: 'U003', staffName: 'Lê Thị Hương', orderDate: d(10), deliveryDate: d(10), deliverySlot: 'afternoon', status: 'delivered', paymentMethod: 'cash', paymentStatus: 'paid', subtotal: 420_000, total: 420_000, items: [{ id: 'I061', productId: 'P016', productName: 'Nước ngọt Coca Cola 330ml', unit: 'lon', quantity: 20, unitPrice: 12_000, total: 240_000 }, { id: 'I062', productId: 'P015', productName: 'Mì Hảo Hảo 75g', unit: 'gói', quantity: 30, unitPrice: 5_500, total: 165_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 10, 8, 0).toISOString() },
  { id: 'O019', code: 'DH-260626-001', orderType: 'daily', customerId: 'C005', customerName: 'Quán Ăn Gia Đình Bình An', customerPhone: '0956789012', customerAddress: '34 Trần Não, Quận 2, TP. HCM', staffId: 'U001', staffName: 'Nguyễn Văn Minh', orderDate: d(11), deliveryDate: d(11), deliverySlot: 'morning', status: 'delivered', paymentMethod: 'cash', paymentStatus: 'paid', subtotal: 890_000, total: 890_000, items: [{ id: 'I063', productId: 'P011', productName: 'Thịt ba chỉ heo', unit: 'kg', quantity: 4, unitPrice: 125_000, total: 500_000 }, { id: 'I064', productId: 'P002', productName: 'Thịt nạc xay', unit: 'kg', quantity: 3, unitPrice: 95_000, total: 285_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 11, 7, 0).toISOString() },
  { id: 'O020', code: 'DH-260625-001', orderType: 'daily', customerId: 'C012', customerName: 'Lê Thị Hà My', customerPhone: '0933445566', customerAddress: '42 Trần Quốc Toản, Quận 3, TP. HCM', staffId: 'U008', staffName: 'Trần Thị Ngọc', orderDate: d(12), deliveryDate: d(12), deliverySlot: 'afternoon', status: 'cancelled', paymentMethod: 'cash', paymentStatus: 'unpaid', subtotal: 350_000, total: 350_000, notes: 'Khách hủy — giao trễ', items: [{ id: 'I065', productId: 'P003', productName: 'Ức gà công nghiệp', unit: 'kg', quantity: 4, unitPrice: 65_000, total: 260_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 12, 9, 0).toISOString() },
];

export const purchaseOrders: PurchaseOrder[] = [
  { id: 'PO001', code: 'PN-260707-001', supplierId: 'S001', supplierName: 'Công ty TNHH Thực phẩm Tân Bình', purchaseDate: d(0), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', invoiceNumber: 'HD001234', deliveryPerson: 'Võ Văn Thành', deliveryPhone: '0909123456', staffId: 'U002', staffName: 'Trần Văn Hùng', status: 'received', subtotal: 5_000_000, vatRate: 8, vatAmount: 400_000, discount: 0, total: 5_400_000, items: [{ id: 'PI001', productId: 'P002', productName: 'Thịt nạc xay', unit: 'kg', quantity: 50, receivedQty: 50, unitPrice: 80_000, total: 4_000_000 }, { id: 'PI002', productId: 'P011', productName: 'Thịt ba chỉ heo', unit: 'kg', quantity: 10, receivedQty: 10, unitPrice: 100_000, total: 1_000_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 5, 0).toISOString() },
  { id: 'PO002', code: 'PN-260707-002', supplierId: 'S003', supplierName: 'CTy TNHH TMDV Sáng Tạo Food', purchaseDate: d(0), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', staffId: 'U001', staffName: 'Nguyễn Văn Minh', status: 'partial', subtotal: 3_600_000, vatRate: 8, vatAmount: 288_000, discount: 0, total: 3_888_000, items: [{ id: 'PI003', productId: 'P006', productName: 'Dầu ăn Meizan 5L', unit: 'chai', quantity: 20, receivedQty: 20, unitPrice: 118_000, total: 2_360_000 }, { id: 'PI004', productId: 'P007', productName: 'Gạo ST25 5kg', unit: 'bao', quantity: 8, receivedQty: 8, unitPrice: 155_000, total: 1_240_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 6, 0).toISOString() },
  { id: 'PO003', code: 'PN-260706-001', supplierId: 'S002', supplierName: 'Vissan — Thịt và Thực phẩm Chế biến', purchaseDate: d(1), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', invoiceNumber: 'HD001230', deliveryPerson: 'Lê Minh Quang', deliveryPhone: '0912345678', staffId: 'U002', staffName: 'Trần Văn Hùng', status: 'received', subtotal: 8_000_000, vatRate: 8, vatAmount: 640_000, discount: 0, total: 8_640_000, items: [{ id: 'PI005', productId: 'P001', productName: 'Ba chỉ bò Mỹ', unit: 'kg', quantity: 30, receivedQty: 30, unitPrice: 155_000, total: 4_650_000 }, { id: 'PI006', productId: 'P003', productName: 'Ức gà công nghiệp', unit: 'kg', quantity: 50, receivedQty: 50, unitPrice: 55_000, total: 2_750_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 5, 30).toISOString() },
  { id: 'PO004', code: 'PN-260705-001', supplierId: 'S004', supplierName: 'Hải sản Phú Mỹ Hưng', purchaseDate: d(2), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', invoiceNumber: 'HD001225', staffId: 'U001', staffName: 'Nguyễn Văn Minh', status: 'received', subtotal: 4_500_000, vatRate: 8, vatAmount: 360_000, discount: 200_000, total: 4_660_000, items: [{ id: 'PI007', productId: 'P005', productName: 'Tôm thẻ', unit: 'kg', quantity: 20, receivedQty: 20, unitPrice: 135_000, total: 2_700_000 }, { id: 'PI008', productId: 'P004', productName: 'Cá basa fillet', unit: 'kg', quantity: 25, receivedQty: 25, unitPrice: 62_000, total: 1_550_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 2, 6, 0).toISOString() },
  { id: 'PO005', code: 'PN-260704-001', supplierId: 'S005', supplierName: 'Vật tư Nông nghiệp Đại Thành', purchaseDate: d(3), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', staffId: 'U002', staffName: 'Trần Văn Hùng', status: 'ordered', subtotal: 1_800_000, vatRate: 0, vatAmount: 0, discount: 0, total: 1_800_000, items: [{ id: 'PI009', productId: 'P020', productName: 'Rau muống', unit: 'kg', quantity: 100, receivedQty: 0, unitPrice: 15_000, total: 1_500_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 3, 5, 0).toISOString() },
  { id: 'PO006', code: 'PN-260703-001', supplierId: 'S001', supplierName: 'Công ty TNHH Thực phẩm Tân Bình', purchaseDate: d(4), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', invoiceNumber: 'HD001220', staffId: 'U002', staffName: 'Trần Văn Hùng', status: 'received', subtotal: 3_200_000, vatRate: 8, vatAmount: 256_000, discount: 0, total: 3_456_000, items: [{ id: 'PI010', productId: 'P010', productName: 'Đường trắng', unit: 'kg', quantity: 100, receivedQty: 100, unitPrice: 20_000, total: 2_000_000 }, { id: 'PI011', productId: 'P017', productName: 'Muối ăn tinh luyện 1kg', unit: 'gói', quantity: 50, receivedQty: 50, unitPrice: 8_500, total: 425_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 4, 5, 0).toISOString() },
  { id: 'PO007', code: 'PN-260702-001', supplierId: 'S002', supplierName: 'Vissan — Thịt và Thực phẩm Chế biến', purchaseDate: d(5), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', invoiceNumber: 'HD001215', staffId: 'U001', staffName: 'Nguyễn Văn Minh', status: 'received', subtotal: 5_500_000, vatRate: 8, vatAmount: 440_000, discount: 0, total: 5_940_000, items: [{ id: 'PI012', productId: 'P012', productName: 'Sườn non heo', unit: 'kg', quantity: 30, receivedQty: 30, unitPrice: 125_000, total: 3_750_000 }, { id: 'PI013', productId: 'P013', productName: 'Thịt vai heo', unit: 'kg', quantity: 15, receivedQty: 15, unitPrice: 95_000, total: 1_425_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 5, 5, 30).toISOString() },
  { id: 'PO008', code: 'PN-260701-001', supplierId: 'S003', supplierName: 'CTy TNHH TMDV Sáng Tạo Food', purchaseDate: d(6), warehouseId: 'WH001', warehouseName: 'Kho chính Q.Bình Tân', staffId: 'U002', staffName: 'Trần Văn Hùng', status: 'returned', subtotal: 2_000_000, vatRate: 8, vatAmount: 160_000, discount: 500_000, total: 1_660_000, items: [{ id: 'PI014', productId: 'P014', productName: 'Cá mối khô', unit: 'kg', quantity: 20, receivedQty: 0, unitPrice: 78_000, total: 1_560_000 }], createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 6, 5, 0).toISOString() },
];

export const invoices: Invoice[] = orders
  .filter((o) => o.status === 'delivered')
  .map((o, i) => ({
    id: `INV${String(i + 1).padStart(3, '0')}`,
    code: `PX-2026${String(o.orderDate.replace(/-/g, '').slice(2)).padStart(6, '0')}-${String(i + 1).padStart(3, '0')}`,
    orderId: o.id,
    customerId: o.customerId,
    customerName: o.customerName,
    customerAddress: o.customerAddress,
    issueDate: o.orderDate,
    staffId: o.staffId,
    staffName: o.staffName,
    subtotal: o.subtotal,
    vatRate: 0,
    vatAmount: 0,
    discount: o.discount || 0,
    total: o.total,
    paymentMethod: o.paymentMethod,
    paymentStatus: o.paymentStatus,
    notes: o.notes,
    items: o.items.map((item, j) => ({
      id: `IVI${i}${j}`,
      productId: item.productId,
      productName: item.productName,
      unit: item.unit,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      total: item.total,
    })),
    createdAt: o.createdAt,
  }));

export const inventory: InventoryItem[] = [
  { id: 'INV001', productId: 'P001', productName: 'Ba chỉ bò Mỹ', productCode: 'SP001', category: 'Thịt bò', productType: 'fresh', unit: 'kg', openingStock: 50, totalImport: 30, totalExport: 35, closingStock: 45, minStock: 20, avgCost: 155_000, alertStatus: 'normal', location: 'Kho lạnh A1', updatedAt: d(0) },
  { id: 'INV002', productId: 'P002', productName: 'Thịt nạc xay', productCode: 'SP002', category: 'Thịt heo', productType: 'fresh', unit: 'kg', openingStock: 40, totalImport: 50, totalExport: 40, closingStock: 50, minStock: 30, avgCost: 80_000, alertStatus: 'normal', location: 'Kho lạnh A1', updatedAt: d(0) },
  { id: 'INV003', productId: 'P003', productName: 'Ức gà công nghiệp', productCode: 'SP003', category: 'Thịt gà', productType: 'fresh', unit: 'kg', openingStock: 30, totalImport: 20, totalExport: 35, closingStock: 15, minStock: 40, avgCost: 55_000, alertStatus: 'low_stock', location: 'Kho lạnh A2', updatedAt: d(0) },
  { id: 'INV004', productId: 'P004', productName: 'Cá basa fillet', productCode: 'SP004', category: 'Thủy sản', productType: 'fresh', unit: 'kg', openingStock: 20, totalImport: 10, totalExport: 20, closingStock: 10, minStock: 25, avgCost: 62_000, alertStatus: 'low_stock', location: 'Kho lạnh B1', updatedAt: d(0) },
  { id: 'INV005', productId: 'P005', productName: 'Tôm thẻ', productCode: 'SP005', category: 'Thủy sản', productType: 'fresh', unit: 'kg', openingStock: 15, totalImport: 5, totalExport: 15, closingStock: 5, minStock: 15, avgCost: 135_000, alertStatus: 'low_stock', location: 'Kho lạnh B1', updatedAt: d(0) },
  { id: 'INV006', productId: 'P006', productName: 'Dầu ăn Meizan 5L', productCode: 'SP006', category: 'Dầu ăn', productType: 'stored', unit: 'chai', openingStock: 80, totalImport: 30, totalExport: 60, closingStock: 50, minStock: 20, avgCost: 118_000, alertStatus: 'normal', location: 'Kệ A-01', updatedAt: d(0) },
  { id: 'INV007', productId: 'P007', productName: 'Gạo ST25 5kg', productCode: 'SP007', category: 'Gạo', productType: 'stored', unit: 'bao', openingStock: 40, totalImport: 20, totalExport: 25, closingStock: 35, minStock: 15, avgCost: 155_000, alertStatus: 'normal', location: 'Kệ B-03', updatedAt: d(0) },
  { id: 'INV008', productId: 'P008', productName: 'Nước mắm Nam Ngư 750ml', productCode: 'SP008', category: 'Gia vị', productType: 'stored', unit: 'chai', openingStock: 100, totalImport: 20, totalExport: 50, closingStock: 70, minStock: 30, avgCost: 30_000, alertStatus: 'normal', location: 'Kệ C-02', updatedAt: d(0) },
  { id: 'INV009', productId: 'P009', productName: 'Bột ngọt Ajinomoto 500g', productCode: 'SP009', category: 'Gia vị', productType: 'stored', unit: 'gói', openingStock: 60, totalImport: 30, totalExport: 20, closingStock: 70, minStock: 40, avgCost: 22_000, alertStatus: 'normal', location: 'Kệ C-03', updatedAt: d(0) },
  { id: 'INV010', productId: 'P010', productName: 'Đường trắng', productCode: 'SP010', category: 'Gia vị', productType: 'stored', unit: 'kg', openingStock: 100, totalImport: 50, totalExport: 30, closingStock: 120, minStock: 50, avgCost: 20_000, alertStatus: 'normal', location: 'Kệ D-01', updatedAt: d(0) },
  { id: 'INV011', productId: 'P011', productName: 'Thịt ba chỉ heo', productCode: 'SP011', category: 'Thịt heo', productType: 'fresh', unit: 'kg', openingStock: 30, totalImport: 20, totalExport: 25, closingStock: 25, minStock: 25, avgCost: 105_000, alertStatus: 'normal', location: 'Kho lạnh A1', updatedAt: d(0) },
  { id: 'INV012', productId: 'P012', productName: 'Sườn non heo', productCode: 'SP012', category: 'Thịt heo', productType: 'fresh', unit: 'kg', openingStock: 10, totalImport: 5, totalExport: 15, closingStock: 0, minStock: 20, avgCost: 125_000, alertStatus: 'out_of_stock', location: 'Kho lạnh A1', updatedAt: d(0) },
  { id: 'INV013', productId: 'P013', productName: 'Thịt vai heo', productCode: 'SP013', category: 'Thịt heo', productType: 'fresh', unit: 'kg', openingStock: 20, totalImport: 15, totalExport: 10, closingStock: 25, minStock: 25, avgCost: 95_000, alertStatus: 'normal', location: 'Kho lạnh A1', updatedAt: d(0) },
  { id: 'INV014', productId: 'P014', productName: 'Cá mối khô', productCode: 'SP014', category: 'Thủy sản', productType: 'stored', unit: 'kg', openingStock: 30, totalImport: 0, totalExport: 5, closingStock: 25, minStock: 20, avgCost: 78_000, alertStatus: 'normal', location: 'Kệ B-05', updatedAt: d(0) },
  { id: 'INV015', productId: 'P015', productName: 'Mì Hảo Hảo 75g', productCode: 'SP015', category: 'Mì gói', productType: 'stored', unit: 'gói', openingStock: 200, totalImport: 100, totalExport: 80, closingStock: 220, minStock: 100, avgCost: 4_000, alertStatus: 'normal', location: 'Kệ E-01', updatedAt: d(0) },
  { id: 'INV016', productId: 'P016', productName: 'Nước ngọt Coca Cola 330ml', productCode: 'SP016', category: 'Nước giải khát', productType: 'stored', unit: 'lon', openingStock: 100, totalImport: 50, totalExport: 60, closingStock: 90, minStock: 50, avgCost: 9_000, alertStatus: 'normal', location: 'Kệ F-02', updatedAt: d(0) },
  { id: 'INV017', productId: 'P017', productName: 'Muối ăn tinh luyện 1kg', productCode: 'SP017', category: 'Gia vị', productType: 'stored', unit: 'gói', openingStock: 80, totalImport: 50, totalExport: 20, closingStock: 110, minStock: 50, avgCost: 8_500, alertStatus: 'normal', location: 'Kệ D-02', updatedAt: d(0) },
  { id: 'INV018', productId: 'P018', productName: 'Nước mắm Nam Ngư 1L', productCode: 'SP018', category: 'Gia vị', productType: 'stored', unit: 'chai', openingStock: 40, totalImport: 20, totalExport: 15, closingStock: 45, minStock: 20, avgCost: 44_000, alertStatus: 'normal', location: 'Kệ C-02', updatedAt: d(0) },
  { id: 'INV019', productId: 'P019', productName: 'Bánh tráng trộn', productCode: 'SP019', category: 'Thực phẩm chế biến', productType: 'fresh', unit: 'phần', openingStock: 50, totalImport: 30, totalExport: 40, closingStock: 40, minStock: 30, avgCost: 10_000, alertStatus: 'normal', location: 'Tủ mát C-01', updatedAt: d(0) },
  { id: 'INV020', productId: 'P020', productName: 'Rau muống', productCode: 'SP020', category: 'Rau củ', productType: 'fresh', unit: 'kg', openingStock: 20, totalImport: 0, totalExport: 15, closingStock: 5, minStock: 10, avgCost: 15_000, alertStatus: 'low_stock', location: 'Tủ mát D-01', updatedAt: d(0) },
];

export const receivables: Receivable[] = [
  { id: 'R001', customerId: 'C001', customerName: 'Công ty TNHH Thực Phẩm Sạch Miền Nam', customerPhone: '0909123456', customerAddress: '123 Nguyễn Trãi, Quận 1, TP. HCM', totalBilled: 7_700_000, totalPaid: 0, totalOutstanding: 7_700_000, lastOrderDate: d(0), overdueDays: 15, status: 'overdue', invoiceCount: 3 },
  { id: 'R002', customerId: 'C006', customerName: 'Siêu thị Mini Sáng Tạo', customerPhone: '0967890123', customerAddress: '56 Điện Biên Phủ, Q. Bình Thạnh, TP. HCM', totalBilled: 9_500_000, totalPaid: 4_000_000, totalOutstanding: 5_500_000, lastPaymentDate: d(2), lastOrderDate: d(1), overdueDays: 7, status: 'warning', invoiceCount: 3 },
  { id: 'R003', customerId: 'C003', customerName: 'Trần Thị Lan', customerPhone: '0934567890', customerAddress: '78 Phạm Hùng, Quận 8, TP. HCM', totalBilled: 1_435_000, totalPaid: 0, totalOutstanding: 1_435_000, lastOrderDate: d(0), overdueDays: 3, status: 'normal', invoiceCount: 2 },
  { id: 'R004', customerId: 'C007', customerName: 'Phạm Văn Tuấn', customerPhone: '0978901234', customerAddress: '90 Lê Văn Việt, Quận 9, TP. HCM', totalBilled: 620_000, totalPaid: 620_000, totalOutstanding: 0, lastPaymentDate: d(1), lastOrderDate: d(1), overdueDays: 0, status: 'normal', invoiceCount: 1 },
  { id: 'R005', customerId: 'C002', customerName: 'Nhà hàng Hương Việt', customerPhone: '0912345678', customerAddress: '45 Lê Lợi, Quận 3, TP. HCM', totalBilled: 4_000_000, totalPaid: 4_000_000, totalOutstanding: 0, lastPaymentDate: d(3), lastOrderDate: d(2), overdueDays: 0, status: 'normal', invoiceCount: 2 },
  { id: 'R006', customerId: 'C004', customerName: 'Cửa hàng Tiện lợi Hoa Mai', customerPhone: '0945678901', customerAddress: '12 Nguyễn Ảnh Thủ, Quận 12, TP. HCM', totalBilled: 5_500_000, totalPaid: 5_500_000, totalOutstanding: 0, lastPaymentDate: d(0), lastOrderDate: d(0), overdueDays: 0, status: 'normal', invoiceCount: 2 },
  { id: 'R007', customerId: 'C010', customerName: 'Trung tâm Tiệc cưới Hồng Phát', customerPhone: '0912233445', customerAddress: '100 Nguyễn Huệ, Quận 1, TP. HCM', totalBilled: 12_000_000, totalPaid: 0, totalOutstanding: 12_000_000, lastOrderDate: d(9), overdueDays: 30, status: 'overdue', invoiceCount: 1 },
];

export const payables: Payable[] = [
  { id: 'PA001', supplierId: 'S001', supplierName: 'Công ty TNHH Thực phẩm Tân Bình', supplierPhone: '02838123456', supplierAddress: '123 Quốc lộ 1A, Q.Bình Tân, TP.HCM', totalBilled: 8_456_000, totalPaid: 5_000_000, totalOutstanding: 3_456_000, lastPurchaseDate: d(0), overdueDays: 20, status: 'overdue', invoiceCount: 3 },
  { id: 'PA002', supplierId: 'S002', supplierName: 'Vissan — Thịt và Thực phẩm Chế biến', supplierPhone: '02838345678', supplierAddress: '456 Nguyễn Trãi, Quận 5, TP.HCM', totalBilled: 14_580_000, totalPaid: 8_640_000, totalOutstanding: 5_940_000, lastPaymentDate: d(1), lastPurchaseDate: d(1), overdueDays: 5, status: 'warning', invoiceCount: 4 },
  { id: 'PA003', supplierId: 'S003', supplierName: 'CTy TNHH TMDV Sáng Tạo Food', supplierPhone: '02838654321', supplierAddress: '789 Đường số 7, Q.Bình Thạnh, TP.HCM', totalBilled: 5_548_000, totalPaid: 5_548_000, totalOutstanding: 0, lastPaymentDate: d(3), lastPurchaseDate: d(3), overdueDays: 0, status: 'normal', invoiceCount: 2 },
  { id: 'PA004', supplierId: 'S004', supplierName: 'Hải sản Phú Mỹ Hưng', supplierPhone: '0909123457', supplierAddress: '123 Nguyễn Văn Linh, Quận 7, TP.HCM', totalBilled: 4_660_000, totalPaid: 4_660_000, totalOutstanding: 0, lastPaymentDate: d(2), lastPurchaseDate: d(2), overdueDays: 0, status: 'normal', invoiceCount: 1 },
  { id: 'PA005', supplierId: 'S005', supplierName: 'Vật tư Nông nghiệp Đại Thành', supplierPhone: '02838987654', supplierAddress: '99 Tỉnh lộ 8, Củ Chi, TP.HCM', totalBilled: 1_800_000, totalPaid: 0, totalOutstanding: 1_800_000, lastPurchaseDate: d(3), overdueDays: 0, status: 'normal', invoiceCount: 1 },
];

export const auditLogs: AuditLog[] = [
  { id: 'AL001', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 15).toISOString(), userId: 'U001', userName: 'Nguyễn Văn Minh', action: 'create', module: 'Đơn hàng', objectName: 'DH-260707-005', objectId: 'O005', ipAddress: '192.168.1.100' },
  { id: 'AL002', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0).toISOString(), userId: 'U001', userName: 'Nguyễn Văn Minh', action: 'create', module: 'Đơn hàng', objectName: 'DH-260707-003', objectId: 'O003', ipAddress: '192.168.1.100' },
  { id: 'AL003', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 30).toISOString(), userId: 'U002', userName: 'Trần Văn Hùng', action: 'update', module: 'Kho hàng', objectName: 'Phiếu nhập PN-260707-001', objectId: 'PO001', ipAddress: '192.168.1.101', details: 'Cập nhật trạng thái: Đã nhận hàng' },
  { id: 'AL004', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 15).toISOString(), userId: 'U001', userName: 'Nguyễn Văn Minh', action: 'create', module: 'Đơn hàng', objectName: 'DH-260707-002', objectId: 'O002', ipAddress: '192.168.1.100' },
  { id: 'AL005', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 30).toISOString(), userId: 'U001', userName: 'Nguyễn Văn Minh', action: 'create', module: 'Đơn hàng', objectName: 'DH-260707-001', objectId: 'O001', ipAddress: '192.168.1.100' },
  { id: 'AL006', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 6, 0).toISOString(), userId: 'U002', userName: 'Trần Văn Hùng', action: 'create', module: 'Phiếu nhập', objectName: 'PN-260707-002', objectId: 'PO002', ipAddress: '192.168.1.101' },
  { id: 'AL007', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 5, 0).toISOString(), userId: 'U002', userName: 'Trần Văn Hùng', action: 'create', module: 'Phiếu nhập', objectName: 'PN-260707-001', objectId: 'PO001', ipAddress: '192.168.1.101' },
  { id: 'AL008', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 5, 0).toISOString(), userId: 'U005', userName: 'Võ Quốc Bảo', action: 'login', module: 'Hệ thống', objectName: 'Đăng nhập', ipAddress: '192.168.1.105' },
  { id: 'AL009', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 45).toISOString(), userId: 'U004', userName: 'Phạm Thị Mai', action: 'update', module: 'Công nợ', objectName: 'Thu tiền từ Khách hàng Tiện lợi Hoa Mai', objectId: 'R006', ipAddress: '192.168.1.103', details: 'Thu 3.000.000 đ tiền mặt' },
  { id: 'AL010', timestamp: new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1, 15, 30).toISOString(), userId: 'U001', userName: 'Nguyễn Văn Minh', action: 'update', module: 'Khách hàng', objectName: 'Công ty TNHH Thực Phẩm Sạch Miền Nam', objectId: 'C001', ipAddress: '192.168.1.100', details: 'Cập nhật hạn mức công nợ: 30M → 50M' },
];

const revenueDays: RevenueDay[] = [];
for (let i = 6; i >= 0; i--) {
  const date = new Date(today);
  date.setDate(date.getDate() - i);
  const dateStr = date.toISOString().split('T')[0];
  const dayNames = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const revenue = Math.floor(Math.random() * 10_000_000) + 8_000_000;
  const orderCount = Math.floor(Math.random() * 8) + 5;
  revenueDays.push({ date: dateStr, label: dayNames[date.getDay()], revenue, orderCount });
}
revenueDays[6].revenue = orders.filter((o) => o.status === 'delivered' && o.orderDate === revenueDays[6].date).reduce((sum, o) => sum + o.total, 0) + 5_200_000;
revenueDays[6].orderCount = orders.filter((o) => o.orderDate === revenueDays[6].date).length + 3;

export const revenueData: RevenueDay[] = revenueDays;

export const notifications: Notification[] = [
  { id: 'N001', type: 'order_created', title: 'Đơn hàng mới', message: 'Trần Thị Lan đặt đơn hàng mới trị giá 545.000 đ', link: '/orders/O003', read: false, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 9, 0).toISOString() },
  { id: 'N002', type: 'order_created', title: 'Đơn hàng mới', message: 'Quán Ăn Gia Đình Bình An đặt đơn hàng mới trị giá 720.000 đ', link: '/orders/O005', read: false, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 10, 0).toISOString() },
  { id: 'N003', type: 'delivery_complete', title: 'Giao hàng thành công', message: 'Đơn hàng DH-260707-004 đã được giao thành công', link: '/orders/O004', read: true, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 30).toISOString() },
  { id: 'N004', type: 'stock_alert', title: 'Cảnh báo kho', message: 'Sườn non heo đã hết hàng trong kho', link: '/inventory', read: true, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 0).toISOString() },
  { id: 'N005', type: 'debt_overdue', title: 'Công nợ quá hạn', message: 'Công ty TNHH Thực Phẩm Sạch Miền Nam nợ 7.700.000 đ quá hạn 15 ngày', link: '/receivables', read: true, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 30).toISOString() },
  { id: 'N006', type: 'stock_alert', title: 'Cảnh báo kho', message: 'Ức gà công nghiệp sắp hết (15kg, min: 40kg)', link: '/inventory', read: true, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 7, 15).toISOString() },
  { id: 'N007', type: 'order_created', title: 'Đơn hàng mới', message: 'Nhà hàng Hương Việt đặt đơn hàng mới trị giá 2.100.000 đ', link: '/orders/O002', read: false, createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8, 15).toISOString() },
];

export const roles: Role[] = [
  {
    id: 'RL001', code: 'admin', name: 'Quản trị viên', description: 'Toàn quyền truy cập hệ thống',
    permissions: { dashboard: ['read'], orders: ['create','read','update','delete'], delivery: ['create','read','update','delete'], purchase: ['create','read','update','delete'], inventory: ['create','read','update','delete'], customers: ['create','read','update','delete'], products: ['create','read','update','delete'], suppliers: ['create','read','update','delete'], employees: ['create','read','update','delete'], receivables: ['create','read','update','delete'], reports: ['create','read'], settings: ['read','update'] },
    userCount: 1,
  },
  {
    id: 'RL002', code: 'sales', name: 'Nhân viên bán hàng', description: 'Xử lý đơn hàng, giao hàng, khách hàng',
    permissions: { dashboard: ['read'], orders: ['create','read','update'], delivery: ['create','read','update'], purchase: ['read'], inventory: ['read'], customers: ['create','read','update'], products: ['read'], suppliers: ['read'], employees: ['read'], receivables: ['read'], reports: ['read'], settings: [] },
    userCount: 5,
  },
  {
    id: 'RL003', code: 'accountant', name: 'Kế toán', description: 'Quản lý công nợ, báo cáo tài chính',
    permissions: { dashboard: ['read'], orders: ['read'], delivery: ['read'], purchase: ['read'], inventory: ['read'], customers: ['read'], products: ['read'], suppliers: ['read'], employees: [], receivables: ['create','read','update'], reports: ['create','read'], settings: [] },
    userCount: 1,
  },
  {
    id: 'RL004', code: 'warehouse', name: 'Nhân viên kho', description: 'Quản lý nhập xuất kho',
    permissions: { dashboard: ['read'], orders: ['read'], delivery: ['read'], purchase: ['create','read','update'], inventory: ['create','read','update'], customers: [], products: ['read'], suppliers: ['read'], employees: [], receivables: [], reports: ['read'], settings: [] },
    userCount: 2,
  },
];

// ── Utility functions ──────────────────────────────────────────────────────

export function getDashboardStats() {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter((o) => o.orderDate === todayStr);
  const pendingDelivery = todayOrders.filter((o) => ['pending', 'confirmed', 'delivering'].includes(o.status));
  const completedToday = todayOrders.filter((o) => o.status === 'delivered');
  const totalRevenueToday = completedToday.reduce((sum, o) => sum + o.total, 0);
  const totalReceivable = receivables.filter((r) => r.totalOutstanding > 0).reduce((sum, r) => sum + r.totalOutstanding, 0);
  const totalPayable = payables.filter((p) => p.totalOutstanding > 0).reduce((sum, p) => sum + p.totalOutstanding, 0);
  const overdueReceivable = receivables.filter((r) => r.status === 'overdue').reduce((sum, r) => sum + r.totalOutstanding, 0);
  const overduePayable = payables.filter((p) => p.status === 'overdue').reduce((sum, p) => sum + p.totalOutstanding, 0);
  const lowStockCount = inventory.filter((i) => i.alertStatus !== 'normal').length;
  return {
    todayOrderCount: todayOrders.length,
    pendingDeliveryCount: pendingDelivery.length,
    completedDeliveryCount: completedToday.length,
    todayRevenue: totalRevenueToday,
    totalReceivable,
    totalPayable,
    overdueReceivable,
    overduePayable,
    lowStockCount,
  };
}

export function getOrderStatusCounts() {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayOrders = orders.filter((o) => o.orderDate === todayStr);
  return {
    delivered: todayOrders.filter((o) => o.status === 'delivered').length,
    delivering: todayOrders.filter((o) => o.status === 'delivering').length,
    confirmed: todayOrders.filter((o) => o.status === 'confirmed').length,
    pending: todayOrders.filter((o) => o.status === 'pending').length,
    cancelled: todayOrders.filter((o) => o.status === 'cancelled').length,
  };
}

export function getTopCustomers() {
  const customerRevenue = new Map<string, { name: string; revenue: number; orderCount: number }>();
  orders.forEach((o) => {
    if (o.status === 'delivered') {
      const existing = customerRevenue.get(o.customerId) || { name: o.customerName, revenue: 0, orderCount: 0 };
      customerRevenue.set(o.customerId, { name: o.customerName, revenue: existing.revenue + o.total, orderCount: existing.orderCount + 1 });
    }
  });
  return Array.from(customerRevenue.entries()).sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 5).map(([id, data]) => ({ id, ...data }));
}

export function getTopProducts() {
  const productSales = new Map<string, { name: string; category: string; unit: string; qty: number; revenue: number }>();
  orders.forEach((o) => {
    if (o.status === 'delivered') {
      o.items.forEach((item) => {
        const product = products.find((p) => p.id === item.productId);
        const existing = productSales.get(item.productId) || { name: item.productName, category: product?.category || '', unit: item.unit, qty: 0, revenue: 0 };
        productSales.set(item.productId, { name: item.productName, category: product?.category || '', unit: item.unit, qty: existing.qty + item.quantity, revenue: existing.revenue + item.total });
      });
    }
  });
  return Array.from(productSales.entries()).sort((a, b) => b[1].revenue - a[1].revenue).slice(0, 5).map(([id, data]) => ({ id, ...data }));
}

export function getPrepList() {
  const todayStr = new Date().toISOString().split('T')[0];
  const todayPending = orders.filter((o) => o.orderDate === todayStr && ['pending', 'confirmed', 'delivering'].includes(o.status));
  const productNeeds = new Map<string, { productName: string; productType: 'fresh' | 'stored'; unit: string; totalQty: number; preparedQty: number; productId: string }>();
  todayPending.forEach((o) => {
    o.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      const existing = productNeeds.get(item.productId) || { productName: item.productName, productType: product?.productType || 'stored', unit: item.unit, totalQty: 0, preparedQty: 0, productId: item.productId };
      existing.totalQty += item.quantity;
      if (item.prepared) existing.preparedQty += item.quantity;
      productNeeds.set(item.productId, existing);
    });
  });
  return Array.from(productNeeds.values()).sort((a, b) => b.totalQty - a.totalQty);
}

export function getPurchaseSummary(dateFrom: string, dateTo: string) {
  const filtered = orders.filter((o) => {
    if (!['pending', 'confirmed', 'delivering'].includes(o.status)) return false;
    const d = o.deliveryDate;
    return d >= dateFrom && d <= dateTo;
  });
  const aggregated = new Map<string, { productId: string; productName: string; unit: string; category: string; totalQty: number; receivedQty: number }>();
  filtered.forEach((o) => {
    o.items.forEach((item) => {
      const product = products.find((p) => p.id === item.productId);
      const existing = aggregated.get(item.productId);
      if (existing) {
        existing.totalQty += item.quantity;
      } else {
        aggregated.set(item.productId, {
          productId: item.productId, productName: item.productName,
          unit: item.unit, category: product?.category || '',
          totalQty: item.quantity, receivedQty: 0,
        });
      }
    });
  });
  return Array.from(aggregated.values()).sort((a, b) => b.totalQty - a.totalQty);
}

export function getReportData(type: string, dateFrom: string, dateTo: string) {
  const filtered = orders.filter((o) => o.orderDate >= dateFrom && o.orderDate <= dateTo);
  if (type === 'revenue') {
    const byDate = new Map<string, { revenue: number; orderCount: number }>();
    filtered.forEach((o) => {
      if (o.status === 'delivered') {
        const existing = byDate.get(o.orderDate) || { revenue: 0, orderCount: 0 };
        byDate.set(o.orderDate, { revenue: existing.revenue + o.total, orderCount: existing.orderCount + 1 });
      }
    });
    return Array.from(byDate.entries()).map(([date, data]) => ({ date, label: date.split('-').slice(1).join('/'), ...data }));
  }
  if (type === 'orders') {
    return filtered;
  }
  return filtered;
}
