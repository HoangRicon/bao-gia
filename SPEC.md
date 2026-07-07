# SPEC: Phần mềm Quản lý Bán hàng Nội bộ — MVP Full Implementation

**Version:** 2.0 (MVP)
**Type:** Frontend + Mock Data (Next.js 14, TypeScript, Tailwind CSS)
**Created:** 2026-07-07
**Scope:** Tất cả 18 màn hình từ README.md

---

## 1. Design System (Design Tokens)

### Color Palette
| Token | Hex | Usage |
|---|---|---|
| `--primary` | `#2563EB` | Buttons, links, active nav |
| `--primary-hover` | `#1D4ED8` | Button hover |
| `--primary-light` | `#EFF6FF` | Selected rows, highlights |
| `--success` | `#10B981` | Delivered, paid, completed |
| `--warning` | `#F59E0B` | Pending, low stock, warning |
| `--danger` | `#EF4444` | Cancelled, overdue, errors |
| `--info` | `#6366F1` | Confirmed, in-progress |
| `--background` | `#F8FAFC` | Page background |
| `--surface` | `#FFFFFF` | Cards, panels |
| `--surface-alt` | `#F8FAFC` | Alternating table rows |
| `--border` | `#E2E8F0` | Borders, dividers |
| `--border-hover` | `#CBD5E1` | Hover borders |
| `--text` | `#0F172A` | Primary text |
| `--text-secondary` | `#64748B` | Secondary, labels |
| `--text-muted` | `#94A3B8` | Placeholders, hints |

### Typography
- **Font:** `Inter` (Google Fonts)
- **Scale:** 12/13/14/16/18/20/24/30/36px
- **Weight:** 400 (normal), 500 (medium), 600 (semibold), 700 (bold)
- **Line height:** 1.4 (headings), 1.5 (body)

### Spacing System (8px base)
| Token | Value |
|---|---|
| `xs` | 4px |
| `sm` | 8px |
| `md` | 16px |
| `lg` | 24px |
| `xl` | 32px |
| `2xl` | 48px |

### Border Radius
| Token | Value |
|---|---|
| `sm` | 6px |
| `md` | 10px (default) |
| `lg` | 16px |
| `full` | 9999px |

### Shadows
| Token | Value |
|---|---|
| `sm` | `0 1px 2px rgba(0,0,0,0.05)` |
| `md` | `0 4px 6px rgba(0,0,0,0.07)` |
| `lg` | `0 10px 15px rgba(0,0,0,0.1)` |

### Motion
- Transition: `150ms ease` (interactions), `200ms ease-out` (modals)
- Page enter: `opacity 0→1, translateY 8px→0, 200ms ease-out`
- Row hover: `background 100ms ease`

---

## 2. Layout Architecture

### AppShell
```
┌─────────────────────────────────────────────┐
│ Header (h-14, sticky top-0, z-30)           │
│ Logo │ Date │ Bell │ User                  │
├───────────┬─────────────────────────────────┤
│ Sidebar   │ Main Content (p-6, pb-20)       │
│ (w-56)    │                                 │
│ collapsible│ Page Header (title + actions)    │
│ + icon    │ Page Content                    │
│ + tooltip │ Pagination / Load More          │
└───────────┴─────────────────────────────────┘
Mobile: Bottom Nav (h-14) + hamburger menu
```

### Page Structure
```
Page Header
  title (h1)
  breadcrumb (optional)
  action buttons (right side)

Page Filters (collapsible panel)
  search input
  filter dropdowns (inline)

Page Content
  data table OR card grid OR detail view

Page Footer
  pagination OR summary stats
```

### Table Design
- Header: bg-slate-50, text-xs uppercase, font-medium
- Rows: hover:bg-slate-50/80, transition
- Alternating: odd:bg-white, even:bg-slate-50/30
- Row height: min-h-[52px]
- Cell padding: px-4 py-3

---

## 3. Full Feature List by Page

### 3.1. Dashboard (`/`) — ALREADY DONE
Không cần thay đổi. Đã đạt spec.

### 3.2. Quản lý Khách hàng (`/customers`)

**Mục đích:** CRUD khách hàng với search/filter nhanh, import/export Excel.

**Page Header:**
- Title: "Khách hàng"
- Action: [+ Thêm khách hàng] button
- Sub-header: Tổng số khách hàng + số VIP

**Filters:**
- Search input (tìm tên, mã, SĐT)
- Filter: Nhóm (VIP / Thường / Mới / Tất cả)
- Filter: Trạng thái (Hoạt động / Ngừng / Tất cả)

**Table Columns:**
| # | Mã KH | Tên khách hàng | SĐT | Địa chỉ | Nhóm | Trạng thái | Công nợ | Thao tác |
Khách hàng | | | | | | | | |

**Actions per row:**
- Edit (icon): Mở modal edit
- Delete (icon): Xác nhận xóa → toast
- View debt: Navigate to receivables filtered by customer

**Add/Edit Modal (full-screen or large modal):**
Fields:
- Mã khách hàng (auto-generated, editable)
- Tên doanh nghiệp / cá nhân *
- SĐT *
- SĐT 2 (optional)
- Địa chỉ *
- Quận/Huyện
- Tỉnh/TP *
- Người liên hệ
- Chức vụ
- Email
- MST
- Nhóm khách (VIP / Thường / Mới)
- Hạn mức công nợ (VNĐ)
- Ghi chú (textarea)
- Trạng thái (toggle Hoạt động / Ngừng)

**Import/Export:**
- Export Excel button → download file mẫu + data hiện có
- Import Excel: drag-drop zone → preview → confirm → toast

### 3.3. Quản lý Sản phẩm (`/products`)

**Mục đích:** CRUD sản phẩm với phân loại hàng tươi / lưu kho.

**Page Header:**
- Title: "Sản phẩm"
- Action: [+ Thêm sản phẩm] button
- Sub-header: Tổng + Hàng tươi + Hàng lưu kho counts

**Filters:**
- Search (tên, mã, barcode)
- Filter: Loại hàng (Tươi / Lưu kho / Tất cả)
- Filter: Nhóm hàng (dropdown từ data)
- Filter: Trạng thái (Hoạt động / Ngừng / Tất cả)

**Table Columns:**
| Mã hàng | Tên sản phẩm | Nhóm | Loại | ĐVT | Giá lẻ | Giá sỉ | Tồn kho | Cảnh báo | Trạng thái | Thao tác |

**Add/Edit Modal Fields:**
- Mã hàng (auto/generated)
- Tên hàng *
- Nhóm hàng (dropdown) *
- Loại hàng (Tươi / Lưu kho) *
- ĐVT *
- Giá bán lẻ *
- Giá bán sỉ (optional)
- Giá vốn (optional)
- Tồn kho tối thiểu
- Barcode (optional)
- Mô tả (optional)
- Trạng thái

### 3.4. Nhà cung cấp (`/suppliers`)

**Mục đích:** CRUD nhà cung cấp.

**Table Columns:**
| Mã NCC | Tên NCC | SĐT | Địa chỉ | Người liên hệ | Ngành hàng | Nợ phải trả | Trạng thái | Thao tác |

**Modal Fields:**
- Mã NCC (auto)
- Tên NCC *
- SĐT *
- SĐT dự phòng
- Địa chỉ *
- Email
- Người liên hệ
- MST
- Ngành hàng
- Ghi chú
- Trạng thái

### 3.5. Đơn hàng (`/orders`) — UPGRADE

**Hiện tại:** Simple table. **Cần upgrade:**

**Page Header:**
- Title: "Đơn hàng"
- Action: [+ Tạo đơn] button
- Sub-header tabs: Tất cả | Hôm nay | Chờ xác nhận | Đang giao | Đã giao

**Filters:**
- Search (mã đơn, tên khách)
- Date range picker
- Filter: Trạng thái (multi-select dropdown)
- Filter: Nhân viên
- Filter: Hình thức thanh toán

**Table Columns:**
| Mã đơn | Khách hàng | Ngày đặt | Ngày giao | Buổi | Trạng thái | Thanh toán | Tổng tiền | NV phụ trách | Thao tác |

**Row expansion:** Click row → expand hiển thị danh sách sản phẩm + ghi chú

**Batch actions:** Select multiple rows → [Hủy đơn] [In phiếu]

### 3.6. Kế hoạch giao hàng (`/delivery`) — FULL IMPLEMENT

**Mục đích:** Timeline/kanban view cho việc giao hàng.

**Page Header:**
- Title: "Kế hoạch giao hàng"
- Date navigator: [◀] Hôm nay, 07/07/2026 [▶] + Date picker
- Action: [Lịch giao hàng] button

**View Modes:**
- **Kanban View (default):** 3 columns: Chưa giao | Đang giao | Đã giao
- **Timeline View:** Danh sách theo giờ trong ngày

**Kanban Column — "Chưa giao":**
- Card per order: Customer name, address, amount, time slot
- Drag card to "Đang giao" column
- Click card → OrderDrawer

**Kanban Column — "Đang giao":**
- Card per active delivery
- Real-time location indicator (mock)
- "Đã giao" button on card

**Kanban Column — "Đã giao":**
- Cards for completed deliveries today
- Grayed out

**Filters:**
- Nhân viên giao (dropdown)
- Khu vực / Quận

### 3.7. Tổng hợp nhập hàng (`/purchase-summary`)

**Mục đích:** Auto-aggregate order items across pending orders to plan purchases.

**Page Header:**
- Title: "Tổng hợp nhu cầu nhập hàng"
- Date range: [Từ ngày] [Đến ngày]
- Action: [Xuất Excel] [In báo cáo]

**Content:**
- Grouped table by product category
- Each row: Product | Tổng cần nhập | Đã nhập | Còn thiếu | Đơn vị
- Expandable rows showing which orders need this product
- Color coding: Đã đủ (green) vs Còn thiếu (amber)

**Aggregation logic:**
- Sum qty across all unfulfilled orders
- Compare with purchase orders not yet received
- Show deficit quantity

### 3.8. Phiếu nhập hàng (`/purchase`) — FULL IMPLEMENT

**Mục đích:** CRUD phiếu nhập hàng.

**Page Header:**
- Title: "Phiếu nhập hàng"
- Action: [+ Tạo phiếu nhập]
- Tabs: Tất cả | Hôm nay | Nhận thiếu | Đã trả lại

**Table Columns:**
| Số phiếu | Ngày nhập | Nhà cung cấp | Số hàng | Tổng tiền | Thuế | Trạng thái | Người tạo | Thao tác |

**Create/Edit Modal:**
- Nhà cung cấp (searchable dropdown) *
- Ngày nhập * (default: today)
- Kho nhập (dropdown: Kho chính)
- Số hóa đơn (optional)
- Người giao (optional)
- SĐT người giao (optional)

**Line items (dynamic table inside modal):**
| # | Sản phẩm (search) | ĐVT | Số lượng | Đơn giá | Thành tiền | Hạn SD | X |

- [+ Thêm dòng] button
- Auto-calculate total

**Footer:**
- Tổng tiền (auto)
- % Thuế VAT (input)
- Tiền thuế (auto)
- Chiết khấu (input)
- **Tổng thanh toán** (bold)

### 3.9. Xuất phiếu bán hàng (`/invoices`)

**Mục đích:** Danh sách phiếu bán đã xuất.

**Page Header:**
- Title: "Phiếu bán hàng"
- Action: [In phiếu] (batch)

**Table Columns:**
| Số phiếu | Ngày xuất | Mã đơn | Khách hàng | Tổng tiền | Thanh toán | NV xuất | Thao tác |

**View Invoice:** Click → full-screen view with print layout (A5/A4)

**Invoice Print Layout:**
```
┌────────────────────────────────────┐
│ [LOGO] CÔNG TY ABC                 │
│ Địa chỉ | SĐT | MST               │
├────────────────────────────────────┤
│ Số phiếu: PX-2026-0001            │
│ Ngày: 07/07/2026                  │
│ Khách hàng: ...                    │
│ Địa chỉ: ...                       │
├────────────────────────────────────┤
│ STT | Tên hàng | SL | Đơn giá | TT │
│  1  | ...        | 5  | 185.000 | 925.000 │
├────────────────────────────────────┤
│              Tổng tiền: 1.650.000  │
│              Chiết khấu:     0      │
│              Thuế VAT 8%:   132.000  │
│              ─────────────────────── │
│              TỔNG:         1.782.000│
├────────────────────────────────────┤
│ Thanh toán: Tiền mặt               │
│ Ghi chú: ...                       │
├────────────────────────────────────┤
│ Ký nhận: _________  Ký giao: _____ │
└────────────────────────────────────┘
```

### 3.10. Kho hàng (`/inventory`) — UPGRADE

**Hiện tại:** Simple table. **Cần upgrade:**

**Page Header:**
- Title: "Quản lý kho"
- Tabs: [Tất cả] [Hàng tươi] [Hàng lưu kho]
- Action: [Kiểm kê] [Điều chỉnh tồn]

**Filters:**
- Search (tên, mã)
- Loại hàng
- Alert status (Bình thường / Sắp hết / Hết hàng / Quá tồn)
- Nhóm hàng

**Table Columns:**
| Mã hàng | Tên sản phẩm | Loại | ĐVT | Tồn đầu | Nhập | Xuất | Tồn cuối | Tối thiểu | Cảnh báo | Vị trí | Thao tác |

**Stock Adjustment Modal:**
- Chọn sản phẩm
- Loại điều chỉnh: Nhập bù / Hao hụt / Kiểm kê
- Số lượng điều chỉnh (+/-)
- Lý do
- Ghi chú

### 3.11. Công nợ (`/receivables`) — UPGRADE

**Hiện tại:** Basic table. **Cần upgrade:**

**Page Header:**
- Title: "Công nợ phải thu"
- Summary cards: Tổng phải thu | Quá hạn | Sắp đến hạn
- Action: [Thu tiền]

**Filters:**
- Search (tên, SĐT)
- Trạng thái: Tất cả | Bình thường | Sắp hạn | Quá hạn
- Nhóm khách

**Table Columns:**
| Khách hàng | SĐT | Tổng phát sinh | Đã thanh toán | Còn nợ | Ngày thanh toán gần nhất | Số lần | Trạng thái | Thao tác |

**Expandable row:** Click → show invoice history + payment history

**Collect Debt (modal — already implemented, good)**

### 3.12. Báo cáo (`/reports`) — FULL IMPLEMENT

**Mục đích:** Biểu đồ + data cho 5 loại báo cáo.

**Report Types (tabbed navigation):**

**Tab 1: Doanh thu**
- Date range: Ngày / Tháng / Quý / Năm picker
- Bar chart: Doanh thu theo ngày
- Summary: Tổng doanh thu, số đơn, AOV
- Table: Chi tiết theo ngày

**Tab 2: Bán hàng**
- Sub-tabs: Theo khách hàng | Theo sản phẩm | Theo nhóm hàng | Theo nhân viên
- Charts + data tables

**Tab 3: Nhập hàng**
- Theo ngày / Theo nhà cung cấp
- Tổng chi phí + biểu đồ

**Tab 4: Kho hàng**
- Tồn kho hiện tại
- Biến động tồn kho
- Hàng sắp hết

**Tab 5: Công nợ**
- Biểu đồ công nợ theo tháng
- Bảng chi tiết công nợ

### 3.13. Nhân viên (`/employees`)

**Mục đích:** CRUD nhân viên + phân quyền.

**Table Columns:**
| Mã NV | Họ tên | SĐT | Vai trò | Trạng thái | Ngày vào làm | Thao tác |

**Modal Fields:**
- Mã NV (auto)
- Họ tên *
- Ngày sinh
- Giới tính (Nam/Nữ/Khác)
- Địa chỉ
- SĐT *
- Email
- Tài khoản đăng nhập *
- Mật khẩu * (chỉ khi tạo mới)
- Vai trò (Admin / Bán hàng / Kế toán / Kho) *
- Ngày vào làm
- Ghi chú
- Trạng thái (Hoạt động / Khóa / Nghỉ việc)

### 3.14. Phân quyền (`/roles`)

**Mục đích:** Xem cấu hình vai trò.

**Display:** Cards cho mỗi vai trò
- Admin: Full access
- Nhân viên bán hàng: Orders, Invoices, Delivery, Customers
- Kế toán: Receivables, Reports, Payments
- Nhân viên kho: Inventory, Purchase

**Permissions Matrix Table:**
| Module | Admin | Bán hàng | Kế toán | Kho |
|---|---|---|---|---|
| Dashboard | ✅ | ✅ | ✅ | ✅ |
| Đơn hàng | CRUD | CRUD | Read | Read |
| Giao hàng | CRUD | CRUD | Read | — |
| ... | ... | ... | ... | ... |

### 3.15. Thông báo (`/notifications`)

**Mục đích:** Full notification center.

**Page Header:**
- Title: "Thông báo"
- Actions: [Đánh dấu đã đọc tất cả] [Xóa tất cả đã đọc]

**Filters:** Tất cả | Chưa đọc | Đơn hàng | Kho | Công nợ

**Notification List:**
- Icon by type (bell/order/debt/stock)
- Title + message + time
- Unread indicator (dot)
- Click → mark read + navigate
- Bulk select + delete

### 3.16. Lịch sử thao tác (`/audit-log`) — Admin only

**Mục đích:** Audit trail for all system changes.

**Table Columns:**
| Thời gian | Người thực hiện | Hành động | Module | Đối tượng | Địa chỉ IP |

**Filters:**
- Date range
- Người dùng
- Module (dropdown)
- Hành động (Tạo / Sửa / Xóa / Đăng nhập)

**Expandable row:** Click → show before/after data (JSON diff)

### 3.17. Cài đặt (`/settings`) — FULL IMPLEMENT

**Tabbed settings page:**

**Tab 1: Thông tin công ty**
- Tên công ty
- Địa chỉ
- MST
- SĐT
- Email
- Logo upload

**Tab 2: Cài đặt phiếu**
- Số phiếu bắt đầu từ
- Mẫu phiếu (A5/A4/Khổ nhỏ)
- Tự động mở hộp thoại in
- Thuế VAT mặc định (%)

**Tab 3: Cài đặt kho**
- Tồn tối thiểu mặc định
- Bật cảnh báo hết hàng
- Bật cảnh báo sắp hết

---

## 4. Global Components

### 4.1. DataTable (CRITICAL)
Reusable component với:
- `columns`: Column definitions (key, label, render, sortable, width)
- `data`: Array of items
- `searchable`: Enable global search
- `filterable`: Enable column filters
- `sortable`: Enable column sorting
- `selectable`: Enable row selection (checkbox)
- `expandable`: Enable row expansion
- `pagination`: Enable pagination (page, pageSize, total)
- `loading`: Skeleton rows
- `empty`: Empty state component
- `actions`: Row action buttons
- `onRowClick`: Navigate or open detail

### 4.2. FilterBar
Collapsible panel containing:
- Search input
- Date range picker
- Dropdown filters
- Active filter chips (removable)
- "Clear all" button

### 4.3. FormModal
Standard modal for create/edit:
- Header: Title + Close button
- Body: Form fields
- Footer: Cancel + Save (primary)
- Loading state on save
- Error display
- Width variants: sm (400px), md (560px), lg (720px), xl (960px)

### 4.4. ConfirmDialog
Simple confirmation modal:
- Icon (warning/danger)
- Title
- Message
- Cancel + Confirm buttons

### 4.5. Toast Notifications
Global toast system:
- Success (green)
- Error (red)
- Warning (amber)
- Info (blue)
- Auto-dismiss: 4 seconds
- Position: bottom-right

### 4.6. EmptyState
Reusable empty state:
- Icon
- Title
- Description
- Action button (optional)

### 4.7. PageHeader
Standard page header:
- Left: Title + breadcrumb
- Right: Action buttons
- Below: Filter/search bar

---

## 5. Mock Data Expansion

### Additional mock data needed:
- **10 more customers** (18 total)
- **8 more products** (20 total)
- **5 suppliers**
- **8 employees**
- **20 more orders** (historical data for reports)
- **10 purchase orders**
- **15 invoices**
- **Audit log entries**
- **More notifications**

### Mock data functions:
- `getFilteredCustomers(filters)` → filtered + paginated
- `getFilteredProducts(filters)`
- `getFilteredOrders(filters)`
- `getFilteredReceivables(filters)`
- `getPurchaseSummary(dateRange)` → aggregated items
- `getAuditLog(filters)`
- `getReportData(reportType, dateRange)`

---

## 6. Implementation Priority

### Phase 1: Foundation (CRITICAL)
1. `DataTable` component — dùng cho TẤT CẢ các trang list
2. `FormModal` component — dùng cho TẤT CẢ các trang CRUD
3. `PageHeader` + `FilterBar` components
4. `Toast` system
5. `EmptyState` component
6. `ConfirmDialog` component

### Phase 2: Core CRUD Pages
7. Customers page (full CRUD + import/export)
8. Products page (full CRUD)
9. Suppliers page (full CRUD)
10. Employees page (full CRUD)

### Phase 3: Workflow Pages
11. Delivery page (kanban + timeline)
12. Purchase orders page (CRUD)
13. Purchase summary page
14. Invoices page (list + print)

### Phase 4: Reports + Admin
15. Reports page (all 5 report types with charts)
16. Roles & Permissions page
17. Notifications page (full)
18. Audit log page
19. Settings page (all 3 tabs)

### Phase 5: Polish
20. Upgrade existing pages (Orders, Inventory, Receivables)
21. Global search (Cmd+K)
22. Responsive audit + mobile polish
23. Loading states for all async operations
24. Final Vercel redeploy

---

## 7. Acceptance Criteria

1. ✅ Tất cả 18 trang từ README.md đều có UI hoàn chỉnh
2. ✅ Tất cả form CRUD đều validate và hoạt động
3. ✅ DataTable có search, sort, filter, pagination, expandable rows
4. ✅ Tất cả charts hiển thị dữ liệu thực từ mock data
5. ✅ Responsive trên mobile (375px+)
6. ✅ Toast notifications cho mọi action
7. ✅ Loading skeletons cho mọi async operation
8. ✅ Empty states cho mọi trang khi không có data
9. ✅ Build thành công không lỗi TypeScript
10. ✅ Deploy lên Vercel production
