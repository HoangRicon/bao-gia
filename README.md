# TÀI LIỆU CHỨC NĂNG PHẦN MỀM QUẢN LÝ BÁN HÀNG NỘI BỘ

**Phiên bản:** 1.0

**Khách hàng:** ...

**Ngày:** ...

---

## 1. Mục tiêu

Xây dựng hệ thống quản lý bán hàng nội bộ trên nền tảng Web nhằm:

- Quản lý đơn đặt hàng theo ngày hoặc theo tuần.
- Lập kế hoạch giao hàng.
- Tổng hợp nhu cầu nhập hàng.
- Quản lý hàng tươi và hàng lưu kho.
- Xuất phiếu bán hàng.
- Quản lý công nợ khách hàng.
- Quản lý nhân viên và phân quyền.
- Quản lý nhà cung cấp và nợ phải trả.
- Báo cáo doanh thu và hoạt động kinh doanh.

---

## 2. Đối tượng sử dụng

| STT | Đối tượng              | Mô tả                                              |
|-----|------------------------|------------------------------------------------------|
| 1   | Chủ doanh nghiệp       | Giám sát toàn bộ hệ thống, cài đặt, báo cáo tổng |
| 2   | Nhân viên bán hàng     | Tạo và quản lý đơn hàng, xuất phiếu bán hàng     |
| 3   | Nhân viên kho          | Quản lý nhập/xuất kho, kiểm kê, điều chỉnh tồn  |
| 4   | Kế toán                | Theo dõi công nợ, lập báo cáo tài chính           |
| 5   | Nhân viên giao hàng    | Cập nhật trạng thái giao hàng (tùy chọn)          |

---

## 3. Quy trình hoạt động

```
Khách đặt hàng
       │
       ▼
  Tạo đơn hàng ── Xác nhận đơn
       │
       ▼
 Lưu lịch giao hàng ── Phân công nhân viên giao
       │
       ▼
 Tổng hợp nhu cầu nhập hàng ── Tạo đơn nhập
       │
       ▼
    Nhập hàng ── Cập nhật tồn kho
       │
       ▼
 Xuất phiếu bán hàng ── Giao hàng cho khách
       │
       ▼
 Cập nhật công nợ ── Thu tiền
       │
       ▼
    Báo cáo
```

---

## 4. Danh sách chức năng

### 4.1. Dashboard

Hiển thị tổng quan tình hình kinh doanh trên một trang duy nhất.

**4.1.1. Thống kê tổng quan (biểu ng)**

| Chỉ số                    | Mô tả                                              |
|---------------------------|----------------------------------------------------|
| Tổng đơn hàng hôm nay     | Số lượng đơn đặt trong ngày hiện tại             |
| Đơn cần giao              | Số đơn chưa hoàn thành việc giao hàng            |
| Đơn đã giao               | Số đơn đã hoàn thành giao hàng                    |
| Doanh thu                 | Tổng doanh thu trong ngày / tuần / tháng         |
| Công nợ                   | Tổng số tiền khách hàng còn nợ                   |
| Nhu cầu nhập hàng         | Tổng hợp sản phẩm cần nhập theo đơn hàng         |

**4.1.2. Biểu đồ**

| Biểu đồ               | Mô tả                                              |
|-----------------------|----------------------------------------------------|
| Doanh thu 7 ngày gần nhất | Biểu đồ cột / đường doanh thu theo ngày       |
| Tổng đơn hàng         | Số đơn đã giao / chưa giao / đã hủy              |

**4.1.3. Danh sách nhanh**

| Danh sách             | Mô tả                                              |
|-----------------------|----------------------------------------------------|
| Top khách hàng        | 5 khách hàng có doanh thu cao nhất trong tháng   |
| Top sản phẩm bán chạy| 5 sản phẩm bán nhiều nhất trong tháng             |
| Đơn hàng gần đây     | 10 đơn mới nhất                                    |
| Công nợ quá hạn       | Danh sách khách hàng có công nợ quá hạn           |

**4.1.4. Thông báo & Cảnh báo**

| Loại                     | Mô tả                                              |
|--------------------------|----------------------------------------------------|
| Hàng sắp hết trong kho   | Sản phẩm có số lượng tồn dưới tồn tối thiểu       |
| Đơn hàng chưa xác nhận   | Đơn đặt hàng chưa được xác nhận                   |
| Công nợ đến hạn          | Khách hàng sắp đến hạn thanh toán                 |

---

### 4.2. Quản lý khách hàng

**Chức năng chính:**

| Thao tác     | Mô tả                                      |
|--------------|--------------------------------------------|
| Thêm         | Tạo mới thông tin khách hàng               |
| Sửa          | Chỉnh sửa thông tin khách hàng            |
| Xóa          | Xóa khách hàng (có xác nhận)               |
| Tìm kiếm     | Tìm theo tên, mã, số điện thoại            |
| Import Excel | Nhập danh sách khách hàng từ file Excel    |
| Export Excel | Xuất danh sách khách hàng ra file Excel    |

**Thông tin khách hàng:**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                              |
|---------------------|--------------|----------|------------------------------------|
| Mã khách hàng       | Text         | Có       | Mã định danh (tự động hoặc nhập tay)|
| Tên                 | Text         | Có       | Tên doanh nghiệp / cá nhân         |
| Địa chỉ             | Text         | Có       | Địa chỉ giao hàng                 |
| Quận / Huyện        | Text         | Không    | Phường / xã                        |
| Tỉnh / Thành phố   | Text         | Có       | Tỉnh / TP giao hàng                |
| Điện thoại          | Text         | Có       | Số điện thoại liên hệ             |
| Điện thoại 2        | Text         | Không    | Số điện thoại dự phòng            |
| MST                 | Text         | Không    | Mã số thuế                         |
| Người liên hệ       | Text         | Không    | Người đại diện                    |
| Chức vụ             | Text         | Không    | Chức vụ người liên hệ            |
| Email               | Text         | Không    | Địa chỉ email                     |
| Nhóm khách hàng     | Enum         | Không    | Khách VIP / Khách thường / Khách mới |
| Hạn mức công nợ     | Number       | Không    | Số tiền tối đa được nợ (VNĐ)      |
| Ghi chú             | Text         | Không    | Ghi chú riêng về khách hàng       |
| Trạng thái          | Enum         | Có       | Hoạt động / Ngừng theo dõi        |
| Ngày tạo            | DateTime     | Tự động  | Ngày khách hàng được thêm vào     |
| Người tạo           | Text         | Tự động  | Nhân viên tạo khách hàng          |

---

### 4.3. Quản lý sản phẩm

**Chức năng chính:**

| Thao tác      | Mô tả                                      |
|---------------|--------------------------------------------|
| Thêm          | Tạo mới sản phẩm                           |
| Sửa           | Chỉnh sửa thông tin sản phẩm              |
| Xóa           | Xóa sản phẩm (có xác nhận)                 |
| Import Excel  | Nhập danh sách sản phẩm từ file Excel     |
| Export Excel  | Xuất danh sách sản phẩm ra file Excel      |

**Thông tin sản phẩm:**

| Trường            | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|-------------------|--------------|----------|----------------------------------------|
| Mã hàng           | Text         | Có       | Mã định danh sản phẩm (duy nhất)       |
| Tên hàng          | Text         | Có       | Tên thương mại sản phẩm               |
| Nhóm hàng         | Enum/List    | Có       | Phân loại sản phẩm                    |
| Đơn vị tính       | Text         | Có       | ĐVT: kg, cái, lít, gam, chai...       |
| Giá bán lẻ        | Number       | Có       | Đơn giá bán lẻ (VNĐ)                  |
| Giá bán sỉ        | Number       | Không    | Đơn giá bán sỉ (VNĐ)                  |
| Giá vốn           | Number       | Không    | Giá nhập / giá gốc (VNĐ)             |
| Loại hàng         | Enum         | Có       | Hàng tươi / Hàng lưu kho              |
| Tồn kho tối thiểu| Number       | Không    | Số lượng tồn kho tối thiểu để cảnh báo |
| Hình ảnh           | Image        | Không    | Hình ảnh sản phẩm                     |
| Mô tả             | Text         | Không    | Mô tả chi tiết sản phẩm               |
| Trạng thái        | Enum         | Có       | Hoạt động / Ngừng kinh doanh          |
| Barcode           | Text         | Không    | Mã vạch sản phẩm                      |
| Ngày tạo          | DateTime     | Tự động  | Ngày sản phẩm được thêm vào           |

> **Phân biệt loại hàng:**
>
> - **Hàng tươi:** sản phẩm cần bảo quản lạnh, hạn sử dụng ngắn, cần nhập hàng thường xuyên.
> - **Hàng lưu kho:** sản phẩm bảo quản được lâu, có thể dự trữ trong kho.

---

### 4.4. Quản lý đơn hàng

**Chức năng chính:**

| Thao tác     | Mô tả                                      |
|--------------|--------------------------------------------|
| Tạo đơn      | Tạo đơn hàng mới cho khách                 |
| Chỉnh sửa   | Sửa nội dung đơn hàng chưa giao           |
| Copy đơn     | Sao chép đơn hàng cũ thành đơn mới        |
| Hủy đơn      | Hủy đơn hàng (có ghi nhận lý do)          |

**Phân loại đơn hàng:**

| Loại           | Mô tả                                           |
|----------------|--------------------------------------------------|
| Đơn theo ngày  | Đơn đặt cho một ngày cụ thể                     |
| Đơn theo tuần  | Đơn đặt cho cả tuần, giao theo lịch trong tuần  |

**Trạng thái đơn hàng:**

| Trạng thái          | Mô tả                                           |
|---------------------|--------------------------------------------------|
| Chờ xác nhận        | Đơn mới tạo, chờ nhân viên xác nhận            |
| Đã xác nhận         | Đã xác nhận, chờ giao hàng                      |
| Đang giao           | Đang trong quá trình giao                       |
| Đã giao             | Đã giao thành công                              |
| Đã hủy              | Đã bị hủy (có ghi lý do)                       |
| Đơn trả lại         | Khách hàng trả lại hàng                        |

**Nội dung đơn hàng:**

| Trường                | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|-----------------------|--------------|----------|----------------------------------------|
| Mã đơn hàng           | Text         | Tự động  | Mã đơn (tự động tăng theo ngày: DH-250707-001) |
| Ngày đặt              | DateTime     | Có       | Ngày khách đặt hàng                   |
| Loại đơn              | Enum         | Có       | Đơn theo ngày / Đơn theo tuần          |
| Khách hàng            | Relation     | Có       | Liên kết đến bảng khách hàng          |
| Nhân viên phụ trách   | Relation     | Có       | Nhân viên tạo đơn                     |
| Nhân viên giao hàng   | Relation     | Không    | Nhân viên phụ trách giao hàng         |
| Ngày giao dự kiến     | Date         | Có       | Ngày giao hàng cho khách               |
| Giờ giao dự kiến      | Time         | Không    | Giờ giao dự kiến (buổi sáng / chiều / tối) |
| Địa chỉ giao          | Text         | Có       | Địa chỉ giao hàng (lấy từ KH hoặc nhập mới) |
| Trạng thái            | Enum         | Có       | Trạng thái đơn hàng                    |
| Ghi chú               | Text         | Không    | Ghi chú đơn hàng                       |
| Chiết khấu             | Number       | Không    | Số tiền hoặc % chiết khấu             |
| Tổng tiền hàng        | Number       | Tự động  | Tổng tiền trước chiết khấu           |
| Tổng thanh toán       | Number       | Tự động  | Tổng tiền sau chiết khấu              |
| Hình thức thanh toán   | Enum         | Có       | Tiền mặt / Chuyển khoản / Công nợ    |
| Ngày tạo              | DateTime     | Tự động  | Ngày giờ tạo đơn                      |
| Người tạo             | Text         | Tự động  | Nhân viên tạo đơn                     |

**Chi tiết sản phẩm trong đơn hàng:**

| Trường        | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|---------------|--------------|----------|----------------------------------------|
| Sản phẩm      | Relation     | Có       | Liên kết đến bảng sản phẩm            |
| Tên sản phẩm  | Text         | Tự động  | Lấy từ bảng sản phẩm                  |
| Đơn vị tính   | Text         | Tự động  | Lấy từ bảng sản phẩm                  |
| Số lượng      | Number       | Có       | Số lượng đặt                          |
| Đơn giá       | Number       | Có       | Giá bán tại thời điểm đặt             |
| Thành tiền    | Number       | Tự động  | Số lượng × Đơn giá                    |
| Ghi chú       | Text         | Không    | Ghi chú riêng cho sản phẩm này       |

---

### 4.5. Kế hoạch giao hàng

**Mục đích:** Lập lịch và theo dõi việc giao hàng cho khách.

**Hiển thị:**

| Trạng thái              | Mô tả                                           |
|------------------------|--------------------------------------------------|
| Đơn cần giao hôm nay   | Danh sách đơn hàng cần giao trong ngày         |
| Đơn đã giao            | Đơn đã hoàn thành giao hàng                    |
| Đơn chưa giao          | Đơn đã tạo nhưng chưa đến ngày giao           |
| Đơn giao thất bại      | Đơn giao không thành công (khách không nhận,...) |

**Bộ lọc / Tìm kiếm:**

| Tiêu chí      | Mô tả                                              |
|---------------|----------------------------------------------------|
| Khách hàng    | Lọc theo tên / mã khách hàng                      |
| Ngày          | Lọc theo ngày giao cụ thể hoặc khoảng ngày       |
| Nhân viên     | Lọc theo nhân viên phụ trách giao hàng           |
| Trạng thái    | Lọc theo trạng thái đơn hàng                      |
| Khu vực       | Lọc theo khu vực / tuyến giao hàng                |

**Thông tin lịch giao hàng:**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|---------------------|--------------|----------|----------------------------------------|
| Mã đơn hàng         | Text         | Tự động  | Mã đơn hàng                            |
| Khách hàng          | Relation     | Có       | Liên kết đến bảng khách hàng          |
| Địa chỉ giao        | Text         | Có       | Địa chỉ giao hàng                     |
| SĐT khách hàng      | Text         | Có       | SĐT liên hệ giao hàng                 |
| Ngày giao           | Date         | Có       | Ngày dự kiến giao hàng                |
| Giờ giao            | Time         | Không    | Giờ giao dự kiến                      |
| Buổi                | Enum         | Có       | Buổi sáng / Buổi chiều / Buổi tối    |
| Nhân viên giao      | Relation     | Có       | Nhân viên phụ trách giao hàng        |
| Số kiện hàng        | Number       | Không    | Số kiện / bao bì                      |
| Tổng tiền           | Number       | Tự động  | Tổng tiền đơn hàng                    |
| Trạng thái giao     | Enum         | Có       | Đã giao / Chưa giao / Thất bại       |
| Ngày giờ giao thực tế | DateTime   | Không    | Ngày giờ giao hàng thực tế           |
| Ghi chú giao hàng   | Text         | Không    | Ghi chú khi giao hàng                 |

---

### 4.6. Tổng hợp nhu cầu nhập hàng

**Mục đích:** Tự động cộng toàn bộ đơn hàng để xác định số lượng sản phẩm cần nhập từ nhà cung cấp.

**Nguyên tắc hoạt động:**

- Hệ thống tự động tổng hợp số lượng từng sản phẩm trên tất cả đơn hàng chưa nhập đầy đủ.
- Nhân viên dùng dữ liệu này để lên đơn nhập hàng.

**Ví dụ:**

| Sản phẩm | Khách A | Khách B | Tổng cần nhập |
|----------|---------|---------|---------------|
| Ba chỉ   | 20 kg   | 15 kg   | **35 kg**     |
| Nạc      | 15 kg   | 20 kg   | **35 kg**     |

**Xuất dữ liệu:**

| Định dạng | Mô tả                                      |
|-----------|--------------------------------------------|
| Excel     | Tải file Excel phục vụ soạn đơn nhập hàng |
| PDF       | In bảng tổng hợp để đối soát              |

---

### 4.7. Nhập hàng

**Mục đích:** Ghi nhận thông tin hàng hóa nhập vào kho từ nhà cung cấp.

**Chức năng chính:**

| Tiêu chí          | Mô tả                                      |
|------------------|--------------------------------------------|
| Theo nhà cung cấp| Nhóm phiếu nhập theo từng nhà cung cấp    |
| Theo ngày        | Lọc và xem phiếu nhập theo ngày            |
| Theo phiếu nhập  | Tìm kiếm phiếu nhập cụ thể                |

**Nội dung phiếu nhập:**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|---------------------|--------------|----------|----------------------------------------|
| Số phiếu nhập       | Text         | Tự động  | Mã phiếu nhập (tự động tăng)         |
| Ngày nhập           | Date         | Có       | Ngày nhập hàng                        |
| Nhà cung cấp        | Relation     | Có       | Liên kết đến bảng nhà cung cấp       |
| Người giao          | Text         | Không    | Tên người giao hàng                  |
| SĐT người giao      | Text         | Không    | SĐT người giao                        |
| Số hóa đơn          | Text         | Không    | Số hóa đơn mua hàng (VAT)            |
| Kho nhập            | Enum         | Có       | Kho nhận hàng                         |
| Tổng tiền           | Number       | Tự động  | Tổng tiền phiếu nhập                 |
| Thuế VAT            | Number       | Không    | % thuế VAT                            |
| Chiết khấu           | Number       | Không    | Số tiền chiết khấu                   |
| Ghi chú             | Text         | Không    | Ghi chú phiếu nhập                    |
| Trạng thái          | Enum         | Có       | Đã nhập đủ / Nhận thiếu / Đã trả lại |
| Người tạo           | Text         | Tự động  | Nhân viên tạo phiếu                   |
| Ngày tạo            | DateTime     | Tự động  | Ngày giờ tạo phiếu                   |

**Chi tiết sản phẩm nhập hàng:**

| Trường          | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|-----------------|--------------|----------|----------------------------------------|
| Sản phẩm        | Relation     | Có       | Liên kết đến bảng sản phẩm            |
| Tên sản phẩm    | Text         | Tự động  | Lấy từ bảng sản phẩm                  |
| Đơn vị tính     | Text         | Tự động  | Lấy từ bảng sản phẩm                  |
| Số lượng         | Number       | Có       | Số lượng nhập                         |
| Đơn giá          | Number       | Có       | Giá nhập tại thời điểm mua           |
| Thành tiền       | Number       | Tự động  | Số lượng × Đơn giá                    |
| Số lượng thực nhận | Number     | Không    | Số lượng thực tế nhận được            |
| Hạn sử dụng     | Date         | Không    | Hạn sử dụng sản phẩm                 |

---

### 4.8. Xuất phiếu bán hàng

**Mục đích:** Xuất phiếu giao hàng cho khách kèm theo đơn hàng.

**Quy trình:**

1. Chọn đơn hàng cần xuất phiếu.
2. Điều chỉnh số lượng thực tế giao (nếu có chênh lệch).
3. In phiếu / Xuất PDF.

**Nội dung phiếu bán hàng:**

| Trường                  | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|-------------------------|--------------|----------|----------------------------------------|
| Số phiếu bán           | Text         | Tự động  | Mã phiếu bán (tự động tăng)         |
| Ngày xuất               | DateTime     | Có       | Ngày giờ xuất phiếu                 |
| Mã đơn hàng             | Relation     | Có       | Liên kết đến đơn hàng gốc           |
| Khách hàng              | Relation     | Có       | Liên kết đến bảng khách hàng        |
| Tên cửa hàng / công ty | Text         | Có       | Tên công ty phát hành phiếu         |
| Địa chỉ công ty        | Text         | Có       | Địa chỉ công ty                     |
| MST công ty             | Text         | Không    | Mã số thuế công ty                  |
| SĐT công ty             | Text         | Không    | SĐT liên hệ công ty                 |
| SĐT khách hàng          | Text         | Có       | SĐT khách hàng                      |
| Địa chỉ giao            | Text         | Có       | Địa chỉ giao hàng                   |
| Nhân viên xuất          | Relation     | Có       | Nhân viên thực hiện xuất phiếu     |
| Danh sách sản phẩm      | List         | Có       | Chi tiết sản phẩm                   |
| Tổng tiền hàng          | Number       | Tự động  | Tổng tiền trước chiết khấu / thuế |
| Thuế VAT                | Number       | Không    | % thuế VAT                            |
| Chiết khấu               | Number       | Không    | Số tiền chiết khấu                   |
| Tổng thanh toán         | Number       | Tự động  | Tổng tiền phải thanh toán          |
| Hình thức thanh toán     | Enum         | Có       | Tiền mặt / Chuyển khoản / Công nợ  |
| Ghi chú                 | Text         | Không    | Ghi chú phiếu bán                    |
| Chữ ký người giao       | Image        | Không    | Chữ ký / xác nhận người giao        |
| Chữ ký người nhận       | Image        | Không    | Chữ ký / xác nhận người nhận        |

**Chi tiết sản phẩm trên phiếu bán:**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                  |
|---------------------|--------------|----------|----------------------------------------|
| STT                 | Number       | Tự động  | Số thứ tự                             |
| Mã sản phẩm        | Text         | Tự động  | Mã hàng                               |
| Tên sản phẩm       | Text         | Có       | Tên sản phẩm                         |
| Đơn vị tính        | Text         | Tự động  | Đơn vị tính                          |
| Số lượng đặt       | Number       | Tự động  | Số lượng theo đơn hàng               |
| Số lượng thực giao | Number       | Có       | Số lượng thực tế giao                |
| Đơn giá             | Number       | Có       | Giá bán                               |
| Thành tiền          | Number       | Tự động  | Số lượng × Đơn giá                  |

---

### 4.9. Quản lý kho

**4.9.1. Hàng tươi**

| Chức năng            | Mô tả                                              |
|----------------------|----------------------------------------------------|
| Ghi nhận nhập        | Nhập số lượng hàng tươi mới vào kho               |
| Ghi nhận xuất        | Xuất hàng tươi khi giao cho khách                 |
| Tồn kho tươi         | Theo dõi số lượng tồn hàng tươi theo thời gian    |

**4.9.2. Hàng lưu kho**

| Chức năng              | Mô tả                                              |
|------------------------|----------------------------------------------------|
| Nhập kho               | Nhập hàng lưu kho theo phiếu nhập                 |
| Xuất kho               | Xuất hàng lưu kho theo đơn hàng                   |
| Kiểm kê                | Đối soát số lượng thực tế trong kho              |
| Điều chỉnh tồn         | Điều chỉnh số lượng tồn kho (hư hỏng, thiếu hụt) |

**4.9.3. Thông tin tồn kho chi tiết**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|---------------------|--------------|----------|----------------------------------------------------|
| Mã sản phẩm        | Text         | Có       | Mã hàng                                           |
| Tên sản phẩm       | Text         | Có       | Tên sản phẩm                                     |
| Nhóm hàng          | Enum         | Không    | Nhóm sản phẩm                                    |
| Loại hàng           | Enum         | Có       | Hàng tươi / Hàng lưu kho                         |
| Đơn vị tính        | Text         | Có       | Đơn vị tính                                      |
| Tồn đầu kỳ         | Number       | Tự động  | Số lượng tồn đầu kỳ                             |
| Tổng nhập          | Number       | Tự động  | Tổng số lượng nhập trong kỳ                    |
| Tổng xuất          | Number       | Tự động  | Tổng số lượng xuất trong kỳ                    |
| Tồn cuối kỳ        | Number       | Tự động  | Số lượng tồn hiện tại (= Tồn đầu + Nhập - Xuất) |
| Tồn tối thiểu      | Number       | Không    | Mức tồn kho tối thiểu để cảnh báo               |
| Cảnh báo            | Enum         | Tự động  | Bình thường / Sắp hết / Hết hàng / Quá tồn     |
| Giá vốn trung bình  | Number       | Tự động  | Giá vốn trung bình gia quyền                   |
| Vị trí kho          | Text         | Không    | Vị trí sản phẩm trong kho (A1, B2...)          |
| Ngày cập nhật       | DateTime     | Tự động  | Ngày cập nhật tồn kho gần nhất                  |

**4.9.4. Lịch sử tồn kho**

| Trường            | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|-------------------|--------------|----------|----------------------------------------------------|
| Ngày              | DateTime     | Có       | Ngày giờ phát sinh                               |
| Sản phẩm         | Relation     | Có       | Liên kết sản phẩm                                |
| Loại phiếu       | Enum         | Có       | Nhập kho / Xuất kho / Điều chỉnh / Kiểm kê     |
| Số phiếu liên quan | Text       | Không    | Mã phiếu nhập / phiếu xuất / phiếu điều chỉnh  |
| Số lượng nhập    | Number       | Không    | Số lượng nhập (nếu có)                          |
| Số lượng xuất    | Number       | Không    | Số lượng xuất (nếu có)                          |
| Tồn trước        | Number       | Tự động  | Tồn kho trước khi thực hiện thao tác            |
| Tồn sau           | Number       | Tự động  | Tồn kho sau khi thực hiện thao tác              |
| Ghi chú           | Text         | Không    | Lý do điều chỉnh / kiểm kê                      |
| Người thực hiện  | Text         | Tự động  | Nhân viên thực hiện                             |

---

### 4.10. Công nợ

**Mục đích:** Theo dõi và quản lý công nợ của từng khách hàng.

**Chức năng chính:**

| Chức năng              | Mô tả                                      |
|------------------------|--------------------------------------------|
| Theo dõi phát sinh     | Ghi nhận công nợ phát sinh theo từng đơn hàng |
| Thu tiền               | Ghi nhận khoản thanh toán từ khách         |
| Lịch sử thanh toán    | Xem toàn bộ lịch sử thu tiền của khách     |
| In phiếu thu           | In phiếu thu tiền khi khách thanh toán     |

**Nội dung công nợ:**

| Trường                  | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|-------------------------|--------------|----------|----------------------------------------------------|
| Mã khách hàng           | Text         | Tự động  | Mã khách hàng                                     |
| Tên khách hàng          | Text         | Có       | Tên khách hàng                                   |
| SĐT                    | Text         | Có       | Số điện thoại                                    |
| Địa chỉ                 | Text         | Không    | Địa chỉ                                          |
| Hạn mức công nợ        | Number       | Không    | Hạn mức nợ tối đa (VNĐ)                         |
| Tổng phát sinh         | Number       | Tự động  | Tổng tiền phát sinh (theo đơn hàng chưa thanh toán) |
| Đã thanh toán          | Number       | Tự động  | Tổng tiền đã thanh toán                         |
| Còn nợ                  | Number       | Tự động  | Số tiền còn nợ (= Phát sinh - Đã thanh toán)   |
| Số lần thanh toán      | Number       | Tự động  | Số lần khách đã thanh toán                      |
| Ngày thanh toán gần nhất | DateTime   | Tự động  | Ngày thanh toán gần nhất                         |
| Ngày đơn nợ gần nhất    | DateTime     | Tự động  | Ngày đơn hàng nợ gần nhất                       |
| Trạng thái công nợ     | Enum         | Tự động  | Bình thường / Gần hạn / Quá hạn / Khóa nợ    |
| Số ngày quá hạn        | Number       | Tự động  | Số ngày quá hạn thanh toán                     |

**Nội dung phiếu thu tiền:**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|---------------------|--------------|----------|----------------------------------------------------|
| Số phiếu thu        | Text         | Tự động  | Mã phiếu thu (tự động tăng)                      |
| Ngày thu            | DateTime     | Có       | Ngày giờ thu tiền                                 |
| Khách hàng          | Relation     | Có       | Liên kết đến bảng khách hàng                    |
| Số tiền thu         | Number       | Có       | Số tiền khách thanh toán (VNĐ)                  |
| Hình thức thanh toán | Enum         | Có       | Tiền mặt / Chuyển khoản / UNC / Secs trả trước |
| Người thu           | Relation     | Có       | Nhân viên thu tiền                               |
| Ghi chú             | Text         | Không    | Ghi chú phiếu thu                                |
| Đính kèm            | File         | Không    | Hình ảnh phiếu nộp tiền / UNC                   |

---

### 4.11. Báo cáo

**4.11.1. Báo cáo doanh thu**

| Loại báo cáo       | Mô tả                                              |
|--------------------|----------------------------------------------------|
| Theo ngày          | Doanh thu chi tiết từng ngày                     |
| Theo tháng         | Tổng doanh thu theo tháng, có biểu đồ            |
| Theo quý           | Doanh thu theo quý (Q1, Q2, Q3, Q4)            |
| Theo năm           | Tổng doanh thu cả năm                            |
| Biểu đồ xu hướng  | So sánh doanh thu giữa các kỳ                    |

**4.11.2. Báo cáo bán hàng**

| Loại báo cáo         | Mô tả                                              |
|----------------------|----------------------------------------------------|
| Theo khách hàng      | Doanh thu phân theo từng khách hàng              |
| Theo sản phẩm       | Số lượng bán và doanh thu theo sản phẩm         |
| Theo nhóm hàng       | Tổng doanh thu theo nhóm hàng                   |
| Top sản phẩm bán chạy | 10 sản phẩm bán nhiều nhất                     |
| Theo nhân viên bán  | Doanh thu theo từng nhân viên phụ trách          |
| Đơn hàng bị hủy     | Danh sách đơn hàng bị hủy và lý do              |

**4.11.3. Báo cáo nhập hàng**

| Loại báo cáo       | Mô tả                                              |
|--------------------|----------------------------------------------------|
| Theo ngày          | Chi tiết hàng nhập theo ngày                      |
| Theo tuần          | Tổng hợp hàng nhập theo tuần                     |
| Theo nhà cung cấp  | Chi tiết nhập hàng theo từng nhà cung cấp       |
| Theo sản phẩm     | Tổng nhập theo từng sản phẩm                    |
| Tổng chi phí nhập  | Tổng số tiền nhập hàng theo kỳ                  |

**4.11.4. Báo cáo kho**

| Loại báo cáo       | Mô tả                                              |
|--------------------|----------------------------------------------------|
| Nhập               | Tổng hợp hàng nhập kho theo ngày / tuần / tháng |
| Xuất               | Tổng hợp hàng xuất kho theo ngày / tuần / tháng |
| Tồn                | Số lượng tồn kho hiện tại của từng sản phẩm     |
| Vòng quay tồn kho  | Số ngày tồn kho trung bình của từng sản phẩm   |
| Hàng sắp hết       | Danh sách sản phẩm dưới tồn tối thiểu           |
| Kiểm kê            | Kết quả kiểm kê, chênh lệch thực tế và sổ sách |

**4.11.5. Báo cáo công nợ**

| Loại báo cáo       | Mô tả                                              |
|--------------------|----------------------------------------------------|
| Phải thu           | Tổng công nợ phải thu từ khách hàng             |
| Đã thu             | Tổng tiền đã thu trong kỳ                        |
| Công nợ quá hạn    | Danh sách công nợ quá hạn thanh toán            |
| Theo khách hàng    | Chi tiết công nợ từng khách                      |
| Biến động công nợ  | Lịch sử tăng / giảm công nợ theo thời gian       |

---

### 4.12. Quản lý nhân viên

**Thông tin nhân viên:**

| Trường         | Kiểu dữ liệu | Bắt buộc | Mô tả                                      |
|----------------|--------------|----------|--------------------------------------------|
| Mã nhân viên  | Text         | Tự động  | Mã định danh nhân viên                    |
| Họ tên         | Text         | Có       | Họ và tên đầy đủ                         |
| Ngày sinh      | Date         | Không    | Ngày tháng năm sinh                      |
| Giới tính      | Enum         | Không    | Nam / Nữ / Khác                          |
| Địa chỉ        | Text         | Không    | Địa chỉ thường trú                      |
| SĐT            | Text         | Có       | Số điện thoại liên hệ                    |
| Email          | Text         | Không    | Địa chỉ email                           |
| Tài khoản      | Text         | Có       | Tên đăng nhập hệ thống                   |
| Mật khẩu       | Text         | Có       | Mật khẩu (đã mã hóa)                    |
| Vai trò         | Enum         | Có       | Admin / Bán hàng / Kế toán / Kho         |
| Ảnh đại diện   | Image        | Không    | Ảnh nhân viên                           |
| Trạng thái      | Enum         | Có       | Hoạt động / Khóa / Nghỉ việc            |
| Ngày vào làm   | Date         | Không    | Ngày bắt đầu làm việc                   |
| Ghi chú         | Text         | Không    | Ghi chú nhân viên                        |
| Ngày tạo        | DateTime     | Tự động  | Ngày tạo tài khoản                      |

### 4.14. Quản lý nhà cung cấp

**Mục đích:** Quản lý thông tin các nhà cung cấp hàng hóa cho hệ thống nhập hàng.

**Chức năng chính:**

| Thao tác     | Mô tả                                              |
|--------------|----------------------------------------------------|
| Thêm         | Tạo mới thông tin nhà cung cấp                   |
| Sửa          | Chỉnh sửa thông tin nhà cung cấp                |
| Xóa          | Xóa nhà cung cấp (có xác nhận)                   |
| Tìm kiếm     | Tìm theo tên, mã, số điện thoại                  |
| Import Excel | Nhập danh sách từ file Excel                     |
| Export Excel | Xuất danh sách ra file Excel                      |

**Thông tin nhà cung cấp:**

| Trường         | Kiểu dữ liệu | Bắt buộc | Mô tả                                      |
|----------------|--------------|----------|--------------------------------------------|
| Mã NCC          | Text         | Tự động  | Mã định danh nhà cung cấp                 |
| Tên NCC         | Text         | Có       | Tên công ty / cá nhân cung cấp            |
| Địa chỉ        | Text         | Có       | Địa chỉ giao hàng / trụ sở              |
| SĐT            | Text         | Có       | Số điện thoại liên hệ                    |
| SĐT dự phòng   | Text         | Không    | SĐT dự phòng                              |
| Email          | Text         | Không    | Email liên hệ                            |
| Người liên hệ | Text         | Không    | Người đại diện giao dịch                |
| MST            | Text         | Không    | Mã số thuế                               |
| Ngành hàng     | Text         | Không    | Ngành hàng cung cấp                      |
| Ghi chú         | Text         | Không    | Ghi chú về nhà cung cấp                  |
| Trạng thái      | Enum         | Có       | Hoạt động / Ngừng giao dịch             |
| Nợ phải trả   | Number       | Tự động  | Số tiền còn nợ nhà cung cấp (VNĐ)       |
| Tổng mua       | Number       | Tự động  | Tổng số tiền đã mua từ NCC             |

### 4.15. Cài đặt

**Mục đích:** Quản lý các thông số cấu hình hệ thống.

**4.15.1. Cài đặt chung**

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|---------------------|--------------|----------|----------------------------------------------------|
| Tên công ty        | Text         | Có       | Tên công ty hiển thị trên phiếu bán / hóa đơn |
| Địa chỉ công ty   | Text         | Có       | Địa chỉ công ty                                  |
| MST công ty         | Text         | Không    | Mã số thuế                                        |
| SĐT công ty         | Text         | Có       | SĐT công ty                                      |
| Email công ty       | Text         | Không    | Email công ty                                     |
| Logo                | Image        | Không    | Logo công ty                                      |
| Tỉnh / Thành phố  | Text         | Không    | Tỉnh / TP công ty                                |
| Website             | URL          | Không    | Website công ty                                   |

**4.15.2. Cài đặt hóa đơn / phiếu**

| Trường               | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|----------------------|--------------|----------|----------------------------------------------------|
| Số hóa đơn bắt đầu  | Number       | Có       | Số bắt đầu cho phiếu bán / hóa đơn              |
| Mẫu phiếu bán        | Enum         | Có       | Mẫu A5 / A4 / Một nửa trang / Khổ nhỏ        |
| In tự động           | Boolean      | Có       | Tự động mở hộp thoại in khi xuất phiếu          |
| Hiển thị logo        | Boolean      | Có       | Hiển thị logo trên phiếu in                      |
| Thuế VAT mặc định    | Number       | Không    | % VAT mặc định khi tạo đơn hàng                 |

**4.15.3. Cài đặt kho**

| Trường               | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|----------------------|--------------|----------|----------------------------------------------------|
| Tên kho              | Text         | Có       | Tên / mã kho hàng                                 |
| Địa chỉ kho          | Text         | Có       | Địa chỉ kho                                       |
| Tồn tối thiểu mặc định | Number     | Không    | Mức tồn tối thiểu mặc định cho sản phẩm mới     |
| Cảnh báo hết hàng     | Boolean      | Có       | Bật / tắt cảnh báo khi hết hàng                  |
| Cảnh báo sắp hết      | Boolean      | Có       | Bật / tắt cảnh báo sắp hết (< tồn tối thiểu)  |

---

### 4.13. Phân quyền

Hệ thống sử dụng mô hình **RBAC** (Role-Based Access Control) với 3 vai trò chính.

**4.13.1. Admin**

| Quyền hạn                          | Trạng thái    |
|------------------------------------|---------------|
| Toàn quyền trên hệ thống           | Được phép     |
| Quản lý nhân viên                  | Được phép     |
| Phân quyền                         | Được phép     |
| Cài đặt hệ thống                  | Được phép     |

**4.13.2. Nhân viên bán hàng**

| Quyền hạn                    | Trạng thái    |
|------------------------------|---------------|
| Quản lý đơn hàng             | Được phép     |
| Xuất phiếu bán hàng          | Được phép     |
| Xem nhu cầu nhập hàng        | Được phép     |
| Quản lý khách hàng           | Được phép     |
| Quản lý sản phẩm            | Chỉ xem       |
| Kế hoạch giao hàng           | Được phép     |
| Nhập hàng                    | Không được    |
| Quản lý kho                  | Không được    |
| Công nợ                     | Không được    |
| Báo cáo                      | Chỉ xem       |

**4.13.3. Kế toán**

| Quyền hạn                    | Trạng thái    |
|------------------------------|---------------|
| Công nợ                     | Được phép     |
| Báo cáo                     | Được phép     |
| Thu tiền                     | Được phép     |
| Quản lý đơn hàng            | Chỉ xem       |
| Quản lý kho                  | Chỉ xem       |
| Nhập hàng                    | Không được    |
| Xuất phiếu bán               | Không được    |

**4.13.4. Nhân viên kho**

| Quyền hạn                    | Trạng thái    |
|------------------------------|---------------|
| Quản lý kho                  | Được phép     |
| Nhập hàng                    | Được phép     |
| Kiểm kê                      | Được phép     |
| Điều chỉnh tồn              | Được phép     |
| Quản lý đơn hàng            | Chỉ xem       |
| Công nợ                     | Không được    |

### 4.16. Thông báo

**Mục đích:** Gửi và nhận thông báo trong hệ thống.

**Loại thông báo:**

| Loại thông báo            | Kích hoạt khi                                    | Gửi đến              |
|--------------------------|---------------------------------------------------|----------------------|
| Đơn hàng mới             | Khách hàng đặt đơn mới                          | Nhân viên bán hàng   |
| Đơn được xác nhận        | Nhân viên xác nhận đơn hàng                    | Khách hàng (nếu có)  |
| Giao hàng thành công    | Nhân viên giao xác nhận đã giao                  | Nhân viên bán hàng   |
| Công nợ quá hạn          | Công nợ vượt quá hạn thanh toán               | Kế toán              |
| Hàng sắp hết             | Tồn kho dưới mức tối thiểu                     | Nhân viên kho        |
| Thanh toán thành công    | Khách hàng thanh toán công nợ                  | Kế toán              |
| Phiếu nhập mới           | Tạo phiếu nhập hàng                            | Nhân viên kho        |

**Kênh thông báo:**

| Kênh                | Mô tả                                              |
|---------------------|----------------------------------------------------|
| Trong hệ thống      | Thông báo hiển thị trên header / thanh sidebar   |
| Email               | Gửi email cho người nhận khi có thông báo mới    |
| SMS (tùy chọn)      | Gửi SMS cảnh báo (cần tích hợp SMS gateway)     |

### 4.17. Lịch sử thao tác (Audit Log)

**Mục đích:** Ghi nhận toàn bộ hành động thay đổi dữ liệu trên hệ thống.

| Trường              | Kiểu dữ liệu | Bắt buộc | Mô tả                                              |
|---------------------|--------------|----------|----------------------------------------------------|
| Ngày giờ            | DateTime     | Tự động  | Thời điểm thực hiện thao tác                    |
| Người thực hiện    | Relation     | Tự động  | Nhân viên thực hiện                              |
| Tài khoản           | Text         | Tự động  | Tên tài khoản nhân viên                          |
| Hành động           | Enum         | Tự động  | Tạo / Sửa / Xóa / Đăng nhập / Đăng xuất / Xuất  |
| Mô-đun             | Text         | Tự động  | Phần hệ thống bị tác động (Đơn hàng, Kho...)   |
| Đối tượng           | Text         | Tự động  | Mã đối tượng bị thay đổi (VD: mã đơn hàng)     |
| Dữ liệu cũ          | JSON         | Không    | Dữ liệu trước khi thay đổi                     |
| Dữ liệu mới         | JSON         | Không    | Dữ liệu sau khi thay đổi                       |
| Địa chỉ IP          | Text         | Tự động  | Địa chỉ IP người dùng                           |
| Thiết bị            | Text         | Tự động  | Trình duyệt / thiết bị sử dụng                 |

### 4.18. Bảo mật & Xác thực

**4.18.1. Xác thực (Authentication)**

| Trường / Chức năng            | Mô tả                                              |
|--------------------------------|----------------------------------------------------|
| Đăng nhập                     | Tài khoản + Mật khẩu                             |
| Đăng xuất                      | Kết thúc phiên làm việc                          |
| Quên mật khẩu                 | Gửi email đặt lại mật khẩu                       |
| Đổi mật khẩu                  | Thay đổi mật khẩu khi đã đăng nhập              |
| Xác thực hai yếu tố (2FA)     | Tùy chọn bật 2FA bằng ứng dụng Authenticator     |
| JWT Token                      | Token truy cập, hết hạn sau 8 giờ                |
| Refresh Token                  | Token làm mới, hết hạn sau 7 ngày                |

**4.18.2. Ủy quyền (Authorization)**

| Trường / Chức năng            | Mô tả                                              |
|--------------------------------|----------------------------------------------------|
| RBAC                           | Phân quyền dựa trên vai trò                        |
| Kiểm soát truy cập API        | Mỗi API endpoint yêu cầu quyền cụ thể           |
| Khóa tài khoản                | Tự động khóa sau 5 lần đăng nhập thất bại       |
| Hạn chế IP                    | Giới hạn IP truy cập (tùy chọn)                  |

**4.18.3. Mã hóa & Bảo mật dữ liệu**

| Trường / Chức năng            | Mô tả                                              |
|--------------------------------|----------------------------------------------------|
| Mật khẩu                      | Mã hóa bcrypt (cost factor 12)                   |
| Dữ liệu truyền                | HTTPS (TLS 1.2+)                                  |
| Dữ liệu nghỉ                  | Mã hóa trường nhạy cảm (số TK, MST)            |
| Backup                        | Mã hóa file backup bằng GPG                      |
| Session                        | HttpOnly Cookie, Secure + SameSite=Strict        |

---

## 5. Danh sách màn hình

| STT | Màn hình                 | Route                  | Ghi chú                              |
|-----|--------------------------|------------------------|--------------------------------------|
| 1   | Đăng nhập               | `/login`               |                                      |
| 2   | Dashboard                | `/dashboard`           |                                      |
| 3   | Khách hàng               | `/customers`           |                                      |
| 4   | Sản phẩm                | `/products`           |                                      |
| 5   | Nhà cung cấp            | `/suppliers`          |                                      |
| 6   | Đơn hàng                 | `/orders`             |                                      |
| 7   | Kế hoạch giao hàng       | `/delivery-plan`       |                                      |
| 8   | Tổng hợp nhập hàng       | `/purchase-summary`    |                                      |
| 9   | Phiếu nhập               | `/purchase-orders`     |                                      |
| 10  | Phiếu bán                | `/invoices`           |                                      |
| 11  | Kho                       | `/inventory`          |                                      |
| 12  | Công nợ                  | `/receivables`        |                                      |
| 13  | Báo cáo                   | `/reports`            |                                      |
| 14  | Nhân viên                 | `/employees`          |                                      |
| 15  | Phân quyền               | `/roles`              |                                      |
| 16  | Thông báo                 | `/notifications`      |                                      |
| 17  | Lịch sử thao tác         | `/audit-log`          | Chỉ Admin                           |
| 18  | Cài đặt                  | `/settings`           |                                      |

---

## 6. Công nghệ

### 6.1. Frontend

| Công nghệ          | Phiên bản    | Vai trò                                              |
|--------------------|-------------|-------------------------------------------------------|
| Next.js             | >= 14.x     | Framework React, hỗ trợ SSR/SSG/App Router          |
| Tailwind CSS        | >= 3.x      | Utility-first CSS framework                         |
| TypeScript          | >= 5.x      | Ngôn ngữ lập trình chính                            |
| React Query         | >= 5.x      | Quản lý trạng thái server, caching                 |
| Zustand / Redux Toolkit | >= 5.x  | Quản lý trạng thái client-side                     |
| React Hook Form      | >= 7.x      | Quản lý form & validation                          |
| Zod                 | >= 3.x      | Schema validation                                   |
| Recharts            | >= 2.x      | Vẽ biểu đồ báo cáo                                 |
| Radix UI            | >= 1.x      | UI primitives (dialog, dropdown, table...)        |
| Lucide React        | >= 0.4.x    | Thư viện icon                                      |

### 6.2. Backend

| Công nghệ           | Phiên bản    | Vai trò                                              |
|--------------------|-------------|-------------------------------------------------------|
| NestJS              | >= 10.x     | Framework Node.js, TypeScript, module-based          |
| TypeScript          | >= 5.x      | Ngôn ngữ lập trình chính                            |
| Prisma ORM          | >= 5.x      | ORM, migration, type-safe queries                   |
| PostgreSQL          | >= 15.x     | Hệ quản trị cơ sở dữ liệu quan hệ                 |
| Passport.js         | >= 0.7.x    | Xác thực (JWT, Local, OAuth...)                    |
| Class Validator     | >= 0.14.x   | Validation DTOs                                      |
| BullMQ             | >= 5.x      | Queue (email, notification, backup...)             |
| Socket.io          | >= 4.x      | Real-time notification                               |
| PDFKit             | >= 0.15.x   | Xuất file PDF                                       |
| ExcelJS            | >= 4.x      | Đọc / ghi file Excel                               |

### 6.3. Database

| Công nghệ           | Phiên bản    | Vai trò                                              |
|--------------------|-------------|-------------------------------------------------------|
| PostgreSQL          | >= 15.x     | Hệ quản trị cơ sở dữ liệu quan hệ                 |
| Redis               | >= 7.x      | Cache, session, queue broker                        |

### 6.4. Triển khai

| Phương thức   | Mô tả                                              |
|--------------|----------------------------------------------------|
| Docker        | Container hóa ứng dụng (Frontend + Backend + DB + Redis) |
| Docker Compose | Quản lý multi-container                          |
| VPS Linux     | Máy chủ ảo Ubuntu 20.04+                         |
| Nginx         | Reverse proxy, SSL termination                    |
| PM2           | Process manager cho Node.js                       |
| pgBackRest    | Backup & restore PostgreSQL                        |
| Let’s Encrypt | Chứng chỉ SSL tự động                            |

---

## Phụ lục

### A. Bảng thuật ngữ

| Thuật ngữ        | Giải thích                                   |
|------------------|----------------------------------------------|
| Hàng tươi        | Sản phẩm bảo quản lạnh, hạn ngắn            |
| Hàng lưu kho     | Sản phẩm dự trữ được lâu trong kho          |
| Công nợ          | Số tiền khách hàng còn nợ chưa thanh toán   |
| RBAC             | Phân quyền dựa trên vai trò (Role-Based Access Control) |
| Đơn theo tuần     | Đơn hàng được đặt cho cả tuần               |

### B. Yêu cầu phi chức năng

| Tiêu chí              | Yêu cầu                                              |
|-----------------------|------------------------------------------------------|
| Hiệu năng             | Thời gian phản hồi < 2 giây cho mọi thao tác      |
| Bảo mật               | Mã hóa mật khẩu, JWT authentication, HTTPS        |
| Dự phòng             | Backup database hàng ngày (pgBackRest)            |
| Responsive            | Hỗ trợ màn hình desktop và tablet                 |
| Logging               | Ghi log hệ thống, audit log mọi thao tác         |
| Availability          | Uptime 99.5% trong giờ hành chính                  |
| Concurrent users      | Hỗ trợ tối thiểu 50 người dùng đồng thời       |
| Data integrity        | Ràng buộc khóa ngoại, kiểm tra toàn vẹn dữ liệu |

### C. Thiết kế API (RESTful)

Hệ thống sử dụng kiến trúc **RESTful API** với NestJS. Mỗi module có cấu trúc CRUD chuẩn.

**Quy ước đặt tên endpoint:**

| Phương thức | Endpoint                     | Mô tả                   |
|-------------|------------------------------|-------------------------|
| GET         | `/api/v1/{resource}`         | Lấy danh sách          |
| GET         | `/api/v1/{resource}/:id`     | Lấy chi tiết một bản ghi |
| POST        | `/api/v1/{resource}`         | Tạo mới                |
| PUT         | `/api/v1/{resource}/:id`     | Cập nhật toàn bộ       |
| PATCH       | `/api/v1/{resource}/:id`     | Cập nhật từng trường  |
| DELETE      | `/api/v1/{resource}/:id`     | Xóa                    |
| GET         | `/api/v1/{resource}/export`  | Xuất file (Excel/PDF)  |
| POST        | `/api/v1/{resource}/import`  | Nhập file (Excel)      |

**Ví dụ — Module Đơn hàng:**

| Phương thức | Endpoint                              | Mô tả                            |
|-------------|---------------------------------------|----------------------------------|
| GET         | `/api/v1/orders`                      | Danh sách đơn hàng (phân trang) |
| GET         | `/api/v1/orders/:id`                  | Chi tiết đơn hàng               |
| POST        | `/api/v1/orders`                      | Tạo đơn hàng mới                |
| PATCH       | `/api/v1/orders/:id`                  | Cập nhật đơn hàng              |
| PATCH       | `/api/v1/orders/:id/status`           | Cập nhật trạng thái đơn hàng   |
| DELETE      | `/api/v1/orders/:id`                  | Hủy đơn hàng                    |
| POST        | `/api/v1/orders/:id/copy`             | Copy đơn hàng                  |
| GET         | `/api/v1/orders/:id/invoice`         | Xuất phiếu bán cho đơn hàng   |
| GET         | `/api/v1/orders/export/excel`         | Xuất danh sách đơn ra Excel    |

**Định dạng response chuẩn:**

```json
{
  "success": true,
  "data": { ... },
  "meta": {
    "page": 1,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  },
  "message": "Thao tác thành công"
}
```

**Mã lỗi chuẩn:**

| HTTP Status | Mã lỗi          | Mô tả                                  |
|------------|------------------|----------------------------------------|
| 200        | SUCCESS          | Thao tác thành công                   |
| 201        | CREATED          | Tạo mới thành công                    |
| 400        | BAD_REQUEST      | Dữ liệu không hợp lệ                  |
| 401        | UNAUTHORIZED     | Chưa đăng nhập / Token hết hạn      |
| 403        | FORBIDDEN        | Không có quyền thực hiện              |
| 404        | NOT_FOUND        | Không tìm thấy tài nguyên           |
| 409        | CONFLICT         | Xung đột dữ liệu                       |
| 422        | VALIDATION_ERROR | Lỗi validation                        |
| 500        | INTERNAL_ERROR   | Lỗi server                            |

### D. Cấu trúc Database (ERD tóm tắt)

**Các bảng chính:**

| Bảng                | Mô tả                                              | Bảng liên quan          |
|---------------------|----------------------------------------------------|--------------------------|
| `users`             | Tài khoản nhân viên                               | `roles`                  |
| `roles`             | Vai trò và phân quyền                             | `users`, `permissions`   |
| `permissions`       | Chi tiết quyền hạn                               | `roles`                  |
| `customers`         | Thông tin khách hàng                              | `orders`, `receivables`  |
| `suppliers`         | Thông tin nhà cung cấp                           | `purchase_orders`        |
| `products`          | Danh sách sản phẩm                               | `product_groups`          |
| `product_groups`    | Nhóm hàng                                         | `products`               |
| `orders`            | Đơn hàng                                         | `customers`, `users`    |
| `order_items`        | Chi tiết sản phẩm trong đơn hàng                | `orders`, `products`    |
| `delivery_schedules` | Lịch giao hàng                                   | `orders`, `users`        |
| `purchase_orders`   | Phiếu nhập hàng                                  | `suppliers`, `users`     |
| `purchase_order_items`| Chi tiết sản phẩm nhập hàng                     | `purchase_orders`, `products` |
| `invoices`          | Phiếu bán hàng                                   | `orders`, `customers`   |
| `invoice_items`     | Chi tiết sản phẩm trên phiếu bán               | `invoices`, `products`  |
| `inventory`         | Tồn kho                                          | `products`                |
| `inventory_logs`     | Lịch sử biến động tồn kho                      | `inventory`, `products`  |
| `receivables`        | Công nợ phải thu                                | `customers`              |
| `payment_vouchers`  | Phiếu thu tiền                                  | `customers`, `users`     |
| `reports`            | Lưu báo cáo đã tạo (tùy chọn)                  | `users`                  |
| `notifications`      | Thông báo hệ thống                              | `users`                  |
| `audit_logs`         | Lịch sử thao tác                                | `users`                  |
| `settings`           | Cấu hình hệ thống                               | —                        |

**Quan hệ chính:**

```
users ──belongsTo── roles ──hasMany── permissions
customers ──hasMany── orders
orders ──hasMany── order_items ──belongsTo── products
orders ──hasOne── delivery_schedules
orders ──hasOne── invoices
suppliers ──hasMany── purchase_orders
purchase_orders ──hasMany── purchase_order_items
products ──hasMany── order_items
products ──hasOne── inventory ──hasMany── inventory_logs
customers ──hasMany── receivables ──hasMany── payment_vouchers
```

### E. Cấu trúc thư mục dự án

**Frontend (Next.js):**

```
frontend/
├── app/                    # App Router (Next.js 14)
│   ├── (auth)/             # Nhóm route không cần đăng nhập
│   │   ├── login/
│   │   └── forgot-password/
│   ├── (dashboard)/        # Nhóm route dashboard
│   │   ├── customers/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── inventory/
│   │   ├── reports/
│   │   └── settings/
│   ├── api/                 # API routes (proxy nếu cần)
│   └── layout.tsx
├── components/             # Shared UI components
│   ├── ui/                 # Radix UI components
│   ├── forms/              # Form components
│   ├── tables/             # Data tables
│   └── charts/             # Biểu đồ
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities, API client
├── types/                  # TypeScript types
├── store/                  # Zustand stores
└── constants/              # Constants, enums
```

**Backend (NestJS):**

```
backend/
├── src/
│   ├── auth/               # Module xác thực
│   │   ├── guards/        # JWT, Roles guards
│   │   ├── strategies/    # Passport strategies
│   │   └── decorators/    # @Roles, @CurrentUser
│   ├── users/             # Module quản lý nhân viên
│   ├── customers/         # Module khách hàng
│   ├── products/          # Module sản phẩm
│   ├── suppliers/         # Module nhà cung cấp
│   ├── orders/            # Module đơn hàng
│   ├── delivery/          # Module giao hàng
│   ├── purchase-orders/   # Module phiếu nhập
│   ├── invoices/          # Module phiếu bán
│   ├── inventory/         # Module kho
│   ├── receivables/       # Module công nợ
│   ├── reports/           # Module báo cáo
│   ├── notifications/     # Module thông báo
│   ├── audit-log/         # Module lịch sử thao tác
│   ├── settings/          # Module cài đặt
│   ├── common/            # Shared: filters, interceptors, pipes
│   └── config/            # Cấu hình app, database
├── prisma/
│   └── schema.prisma      # Database schema
└── uploads/               # File tạm upload
```
