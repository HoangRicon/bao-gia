'use client';

import * as React from 'react';
import { Settings2, Building, FileText, Warehouse } from 'lucide-react';
import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select, SelectValue, SelectTrigger, SelectContent, SelectItem } from '@/components/ui/Select';
import { useToast } from '@/components/ui/Toast';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';

export default function SettingsPage() {
  const { success } = useToast();
  const [activeTab, setActiveTab] = React.useState('company');

  return (
    <div className="p-4 lg:p-6 space-y-5">
      <PageHeader title="Cài đặt" subtitle="Quản lý cấu hình hệ thống" />

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="company" className="gap-2">
            <Building className="h-4 w-4" />
            Thông tin công ty
          </TabsTrigger>
          <TabsTrigger value="invoice" className="gap-2">
            <FileText className="h-4 w-4" />
            Cài đặt phiếu
          </TabsTrigger>
          <TabsTrigger value="inventory" className="gap-2">
            <Warehouse className="h-4 w-4" />
            Cài đặt kho
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Company Info */}
        <TabsContent value="company">
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-6">
            <CompanyInfoForm />
          </div>
        </TabsContent>

        {/* Tab 2: Invoice Settings */}
        <TabsContent value="invoice">
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-6">
            <InvoiceSettingsForm />
          </div>
        </TabsContent>

        {/* Tab 3: Inventory Settings */}
        <TabsContent value="inventory">
          <div className="bg-surface border border-border rounded-[var(--radius-lg)] p-6">
            <InventorySettingsForm />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function CompanyInfoForm() {
  const { success } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({
    companyName: 'Công ty TNHH Thực Phẩm Sạch Miền Nam',
    address: '123 Nguyễn Trãi, Quận 1, TP. Hồ Chí Minh',
    phone: '0909123456',
    email: 'contact@company.vn',
    taxCode: '0312345678',
    hotline: '19001234',
  });

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    success('Đã lưu', 'Thông tin công ty đã được cập nhật');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h3 className="text-base font-semibold text-foreground mb-1">Thông tin công ty</h3>
        <p className="text-sm text-muted-foreground">Cập nhật thông tin doanh nghiệp hiển thị trên hóa đơn và phiếu xuất</p>
      </div>

      {/* Logo upload */}
      <div>
        <label className="text-sm font-medium text-foreground block mb-2">Logo công ty</label>
        <div className="border-2 border-dashed border-border rounded-[var(--radius-lg)] p-8 flex flex-col items-center justify-center gap-3 hover:border-primary/50 transition-colors cursor-pointer">
          <div className="h-16 w-16 rounded-[var(--radius)] bg-slate-100 flex items-center justify-center">
            <Building className="h-8 w-8 text-slate-300" />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-foreground">Kéo thả logo hoặc nhấn để tải lên</p>
            <p className="text-xs text-muted-foreground mt-1">PNG, JPG tối đa 2MB · Khuyến nghị: 200×200px</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Tên công ty"
          value={form.companyName}
          onChange={(e) => setForm((p) => ({ ...p, companyName: e.target.value }))}
          placeholder="Nhập tên công ty"
        />
        <Input
          label="Mã số thuế"
          value={form.taxCode}
          onChange={(e) => setForm((p) => ({ ...p, taxCode: e.target.value }))}
          placeholder="Mã số thuế"
        />
        <Input
          label="Địa chỉ"
          value={form.address}
          onChange={(e) => setForm((p) => ({ ...p, address: e.target.value }))}
          placeholder="Địa chỉ công ty"
          className="sm:col-span-2"
        />
        <Input
          label="Số điện thoại"
          value={form.phone}
          onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
          placeholder="Điện thoại liên hệ"
        />
        <Input
          label="Email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          placeholder="Email công ty"
        />
        <Input
          label="Hotline"
          value={form.hotline}
          onChange={(e) => setForm((p) => ({ ...p, hotline: e.target.value }))}
          placeholder="Hotline hỗ trợ"
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} loading={loading}>
          Lưu thông tin
        </Button>
      </div>
    </div>
  );
}

function InvoiceSettingsForm() {
  const { success } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({
    startingInvoiceNumber: '1000',
    invoiceTemplate: 'A4',
    autoOpenPrintDialog: true,
    defaultVatRate: '8',
    printFooterNote: 'Cảm ơn quý khách! Hẹn gặp lại.',
  });

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    success('Đã lưu', 'Cài đặt phiếu đã được cập nhật');
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h3 className="text-base font-semibold text-foreground mb-1">Cài đặt phiếu xuất</h3>
        <p className="text-sm text-muted-foreground">Cấu hình định dạng và số phiếu xuất hàng</p>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Số bắt đầu phiếu"
            type="number"
            value={form.startingInvoiceNumber}
            onChange={(e) => setForm((p) => ({ ...p, startingInvoiceNumber: e.target.value }))}
            hint="Số phiếu sẽ tự động tăng từ giá trị này"
          />
          <div className="flex flex-col gap-1">
            <label className="text-sm font-medium text-foreground">Mẫu phiếu</label>
            <Select value={form.invoiceTemplate} onValueChange={(v) => setForm((p) => ({ ...p, invoiceTemplate: v }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="A4">A4 (210 × 297mm)</SelectItem>
                <SelectItem value="A5">A5 (148 × 210mm)</SelectItem>
                <SelectItem value="mini">Khổ nhỏ (80mm)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Input
            label="Thuế VAT mặc định (%)"
            type="number"
            value={form.defaultVatRate}
            onChange={(e) => setForm((p) => ({ ...p, defaultVatRate: e.target.value }))}
            hint="Áp dụng cho các đơn hàng mới"
          />
        </div>

        {/* Toggle */}
        <div className="flex items-center justify-between p-4 bg-slate-50 rounded-[var(--radius)] border border-border">
          <div>
            <p className="text-sm font-medium text-foreground">Tự động mở hộp thoại in</p>
            <p className="text-xs text-muted-foreground mt-0.5">Hiển thị hộp thoại in ngay sau khi tạo phiếu</p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={form.autoOpenPrintDialog}
            onClick={() => setForm((p) => ({ ...p, autoOpenPrintDialog: !p.autoOpenPrintDialog }))}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
              form.autoOpenPrintDialog ? 'bg-primary' : 'bg-slate-200'
            }`}
          >
            <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
              form.autoOpenPrintDialog ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>

        <div>
          <label className="text-sm font-medium text-foreground block mb-1.5">Ghi chú chân phiếu</label>
          <textarea
            value={form.printFooterNote}
            onChange={(e) => setForm((p) => ({ ...p, printFooterNote: e.target.value }))}
            rows={3}
            placeholder="VD: Cảm ơn quý khách! Hẹn gặp lại."
            className="w-full rounded-[var(--radius)] border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} loading={loading}>
          Lưu cài đặt
        </Button>
      </div>
    </div>
  );
}

function InventorySettingsForm() {
  const { success } = useToast();
  const [loading, setLoading] = React.useState(false);
  const [form, setForm] = React.useState({
    defaultMinStock: '10',
    enableStockAlert: true,
    enableLowStockAlert: true,
    stockAlertThreshold: '20',
    autoDeductOnDelivery: true,
    expiryWarningDays: '7',
  });

  const handleSave = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);
    success('Đã lưu', 'Cài đặt kho đã được cập nhật');
  };

  const ToggleField = ({
    label,
    description,
    value,
    onChange,
  }: {
    label: string;
    description: string;
    value: boolean;
    onChange: (v: boolean) => void;
  }) => (
    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-[var(--radius)] border border-border">
      <div>
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
          value ? 'bg-primary' : 'bg-slate-200'
        }`}
      >
        <span className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-sm transition-transform ${
          value ? 'translate-x-6' : 'translate-x-1'
        }`} />
      </button>
    </div>
  );

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h3 className="text-base font-semibold text-foreground mb-1">Cài đặt kho hàng</h3>
        <p className="text-sm text-muted-foreground">Cấu hình ngưỡng tồn kho và cảnh báo</p>
      </div>

      <div className="space-y-4">
        <Input
          label="Số lượng tồn tối thiểu mặc định"
          type="number"
          value={form.defaultMinStock}
          onChange={(e) => setForm((p) => ({ ...p, defaultMinStock: e.target.value }))}
          hint="Áp dụng cho sản phẩm mới khi chưa thiết lập riêng"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Ngưỡng cảnh báo (%)"
            type="number"
            value={form.stockAlertThreshold}
            onChange={(e) => setForm((p) => ({ ...p, stockAlertThreshold: e.target.value }))}
            hint="% so với tồn tối thiểu"
          />
          <Input
            label="Cảnh báo hết hạn (ngày)"
            type="number"
            value={form.expiryWarningDays}
            onChange={(e) => setForm((p) => ({ ...p, expiryWarningDays: e.target.value }))}
            hint="Trước bao nhiêu ngày"
          />
        </div>

        <div className="border-t border-border pt-4">
          <p className="text-sm font-semibold text-foreground mb-3">Cảnh báo</p>
          <ToggleField
            label="Bật cảnh báo hết hàng"
            description="Thông báo khi sản phẩm hết hàng trong kho"
            value={form.enableStockAlert}
            onChange={(v) => setForm((p) => ({ ...p, enableStockAlert: v }))}
          />
          <ToggleField
            label="Bật cảnh báo sắp hết"
            description="Thông báo khi sản phẩm dưới ngưỡng tồn tối thiểu"
            value={form.enableLowStockAlert}
            onChange={(v) => setForm((p) => ({ ...p, enableLowStockAlert: v }))}
          />
          <ToggleField
            label="Tự động trừ kho khi giao hàng"
            description="Giảm tồn kho ngay khi đơn hàng chuyển trạng thái giao"
            value={form.autoDeductOnDelivery}
            onChange={(v) => setForm((p) => ({ ...p, autoDeductOnDelivery: v }))}
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button onClick={handleSave} loading={loading}>
          Lưu cài đặt
        </Button>
      </div>
    </div>
  );
}
