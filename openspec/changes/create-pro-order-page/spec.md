# SPEC: Trang Thêm Đơn Hàng Chuyên Nghiệp

**Change**: `create-pro-order-page`
**Created**: 2026-07-07

---

## 1. Mục tiêu & Tổng quan

Tạo trang `/orders/new` — một trang chuyên nghiệp để tạo đơn hàng với 3 chế độ nhập liệu:

| Chế độ | Mô tả |
|--------|--------|
| **Nhanh** | Tạo đơn đơn lẻ, ngày giao hôm nay hoặc chọn ngày |
| **Tuần** | Chọn nhiều ngày trong tuần hiện tại (hoặc tuần tùy chọn), mỗi ngày gán delivery slot |
| **Tháng** | Lịch tháng, bấm chọn/bỏ nhiều ngày, mỗi ngày gán delivery slot |

**Nguyên tắc**: Dùng chế độ nào thì giỏ hàng chung — sản phẩm + số lượng được áp dụng cho tất cả các ngày đã chọn (mỗi ngày tạo 1 đơn riêng).

---

## 2. Layout trang

```
┌─ Sidebar ─┬──────────────────────────────────────────────────┐
│            │  PageHeader: "Tạo đơn hàng" + breadcrumb        │
│            ├──────────────────────────────────────────────────┤
│            │  ┌─────────────────┐  ┌────────────────────────┐ │
│            │  │  LEFT PANEL     │  │  RIGHT PANEL            │ │
│            │  │  (60%)          │  │  (40%)                  │ │
│            │  │                 │  │                         │ │
│            │  │  Mode Toggle     │  │  Cart Summary           │ │
│            │  │  ─────────────  │  │  ─────────────────────  │ │
│            │  │  Nhanh│Tuần│Tháng │  │  Product count          │ │
│            │  │                 │  │  Subtotal               │ │
│            │  │  ─────────────  │  │  Discount input         │ │
│            │  │  Customer Select │  │  ─────────────────────  │ │
│            │  │  (Searchable)    │  │  Total per day:         │ │
│            │  │                 │  │  📅 01/07: 500.000₫     │ │
│            │  │  ─────────────  │  │  📅 02/07: 500.000₫     │ │
│            │  │  Barcode Scan    │  │  ...                    │ │
│            │  │  [📷 Quét mã]   │  │  ─────────────────────  │ │
│            │  │                 │  │  TOTAL: 2 đơn × 500K    │ │
│            │  │  ─────────────  │  │                         │ │
│            │  │  Date Picker     │  │  [💾 Tạo X đơn hàng]   │ │
│            │  │  (theo mode)     │  │                         │ │
│            │  │                 │  │                         │ │
│            │  │  ─────────────  │  │                         │ │
│            │  │  Product Search  │  │                         │ │
│            │  │  + Cart Items    │  │                         │ │
│            │  │                 │  │                         │ │
│            │  │  ─────────────  │  │                         │ │
│            │  │  Notes           │  │                         │ │
│            │  └─────────────────┘  └────────────────────────┘ │
└────────────┴──────────────────────────────────────────────────┘
```

---

## 3. Chế độ nhập liệu

### 3.1. Mode "Nhanh" (default)

- **Ngày giao**: date picker đơn, mặc định hôm nay
- **Delivery slot**: Sáng / Chiều / Tối (radio)
- **Tạo**: 1 đơn hàng duy nhất

### 3.2. Mode "Tuần"

- Hiển thị strip **7 ngày** (CN → T7) của tuần hiện tại
- Mỗi ngày: checkbox bật/tắt + delivery slot (Sáng/Chiều/Tối)
- Prev/Next week navigation
- Tạo: N đơn (1 đơn/mỗi ngày được chọn), cùng giỏ hàng
- Badge hiển thị số ngày đã chọn

### 3.3. Mode "Tháng"

- Lịch tháng 7 cột (full grid, Google Calendar style)
- Click ngày để toggle chọn/bỏ
- Mỗi ngày đã chọn có delivery slot (click icon 🕐 bên cạnh ngày để chọn slot)
- Prev/Next month navigation
- Tạo: N đơn (1 đơn/mỗi ngày được chọn), cùng giỏ hàng

---

## 4. Thành phần chi tiết

### 4.1. Barcode Scanner

- Nút **"📷 Quét mã vạch"** → mở overlay camera (quagga2)
- Overlay: video stream chiếm màn hình, crosshair ở giữa, nút đóng
- Khi quét thành công:
  - Tự động tìm sản phẩm theo `product.barcode`
  - Nếu tìm thấy → thêm vào cart, tăng số lượng +1
  - Nếu không → toast warning "Không tìm thấy sản phẩm với mã: XXX"
  - Quay lại overlay để quét tiếp
- Nút "Dừng quét" để đóng camera

### 4.2. Customer Search

- `SearchableSelect` component
- Tìm theo tên, SĐT, mã khách
- Khi chọn → hiển thị thông tin: tên + SĐT + địa chỉ (label bên dưới input)
- Nếu chưa chọn → disabled nút tạo đơn

### 4.3. Cart (Left Panel)

- Search sản phẩm → autocomplete dropdown
- Mỗi item: tên, đơn vị, giá, input số lượng, nút × xóa
- Tăng/giảm số lượng bằng +/−
- Running subtotal hiển thị tại mỗi item
- Cart rỗng → disabled nút tạo đơn

### 4.4. Right Panel Summary

- Số sản phẩm trong cart
- Subtotal
- Discount input: số tiền hoặc % (toggle)
- Mỗi ngày được chọn hiển thị dòng: `📅 DD/MM: total`
- Tổng số đơn sẽ tạo
- **Nút chính**: "Tạo X đơn hàng" (disabled khi cart rỗng hoặc chưa chọn KH)

### 4.5. Thành công

- Toast thành công: "Đã tạo X đơn hàng!"
- Reset form (cart rỗng, ngày về mặc định)
- Có thể redirect về `/orders` hoặc ở lại trang tạo tiếp

---

## 5. Form state

```typescript
type OrderMode = 'quick' | 'week' | 'month';

interface FormState {
  mode: OrderMode;
  selectedCustomerId: string | null;
  cart: CartItem[];
  deliverySlots: Record<string, DeliverySlot>; // date → slot
  discountValue: number;
  discountType: 'amount' | 'percent';
  notes: string;
  // week-specific
  weekOffset: number; // 0 = current week
  // month-specific
  monthOffset: number; // 0 = current month
}

interface CartItem {
  productId: string;
  productName: string;
  unit: string;
  quantity: number;
  unitPrice: number;
  total: number;
}
```

---

## 6. Validation

| Rule | Message |
|------|---------|
| Chưa chọn khách hàng | "Vui lòng chọn khách hàng" |
| Cart rỗng | "Vui lòng thêm sản phẩm vào giỏ hàng" |
| 0 ngày được chọn (week/month) | "Vui lòng chọn ít nhất 1 ngày giao hàng" |
| Discount % > 100 | "Chiết khấu % không được vượt quá 100%" |
| Quantity < 1 | "Số lượng phải lớn hơn 0" |

---

## 7. Routing

- Route: `/orders/new`
- Sidebar: thêm nav item `{ href: '/orders/new', label: 'Tạo đơn hàng', icon: PlusCircle }` (sau "Đơn hàng")
- Có thể truy cập từ: nút "Tạo đơn" trên trang Orders, FAB, Dashboard quick actions

---

## 8. Dependencies

- `quagga2` — barcode scanning (camera-based, supports EAN/Code128/QR)
- Không thêm dependency mới cho phần lịch (tự build CSS grid)

---

## 9. Tech notes

- Dùng `quagga2` với `MediaDevices.getUserMedia` (yêu cầu HTTPS hoặc localhost)
- Mỗi đơn tạo ra gọi `generateOrderCode()` từ `lib/utils.ts`
- Orders được mock thêm vào `orders` array (không persist)
- Slot selection UI: icon click → popover nhỏ với 3 lựa chọn
