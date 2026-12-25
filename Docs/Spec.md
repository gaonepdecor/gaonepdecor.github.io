# Đặc tả website Gạo Nếp Decor

**Quy ước tiến độ:** `✅ Đã làm` | `🔄 Đang làm` | `⬜ Chưa làm` | `⏭️ Bỏ qua`

## 1. Các trang chính

| STT | Trang | Mô tả | Tiến độ | Ghi chú |
| :---: | :--- | :--- | :---: | :--- |
| 1 | `index.html` | Trang chủ hiển thị danh sách sản phẩm | ✅ Đã làm | Load 7 sản phẩm động từ `data/products.json` qua `script/index.js`, có header/footer chung |
| 2 | `contact.html` | Trang thông tin liên hệ (SĐT, email, địa chỉ, giờ làm việc) | ✅ Đã làm | Đã có header/footer chung |
| 3 | `detail.html` | Trang chi tiết gồm 2 phần: trình bày sản phẩm & thông số kỹ thuật | ✅ Đã làm | Đọc dữ liệu từ `data/products.json` qua `script/detail.js`, có header/footer chung |

## 2. Phần nên có (dễ làm, hiệu quả cao)

| STT | Hạng mục | Mô tả | Tiến độ | Ghi chú |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Menu điều hướng chung | Menu (`Trang chủ` / `Liên hệ`) ở đầu mọi trang, kèm logo/tên shop | ✅ Đã làm | Đã có icon logo (`android-chrome-192x192.png`), tên shop + menu ở cả 4 trang |
| 2 | Dữ liệu `products.json` | Lưu toàn bộ sản phẩm trong 1 file `products.json`; `index` và `detail` đều đọc từ đây (`detail.html?id=yeti`). Thêm sản phẩm chỉ cần sửa JSON, khỏi viết thêm HTML | ✅ Đã làm | Dữ liệu ở `data/products.json` (có sẵn `category`, `price`); `script/index.js` và `script/detail.js` đọc bằng `fetch()` |
| 3 | Nút Zalo / Messenger / Gọi điện | Đặt ở trang `detail` và `contact` để khách xem xong liên hệ ngay | ⬜ Chưa làm | Hiện SĐT mới là text thuần |
| 4 | Hiển thị giá | Hiển thị giá (hoặc "Liên hệ để báo giá") trên thẻ sản phẩm và trang `detail` | ⬜ Chưa làm | Đã có sẵn trường `price` trong `data/products.json`; chưa hiển thị lên giao diện |
| 5 | Responsive cho điện thoại | Tối ưu giao diện trên màn hình nhỏ | ✅ Đã làm | Đã có breakpoint `900px` và `650px` trong `style/styles.css` |
| 6 | Thư viện ảnh ở `detail` | Ảnh lớn + các ảnh nhỏ bấm để đổi | ✅ Đã làm | Hoạt động tốt; 6 sản phẩm mẫu vẫn dùng ảnh Unsplash |
| 7 | Tối ưu ảnh | Ảnh nén nhẹ + thuộc tính `loading="lazy"` để trang tải nhanh | ✅ Đã làm | Ảnh Yeti dùng `.webp`; đã gắn `loading="lazy"` cho ảnh thẻ ở `index` và ảnh nhỏ ở `detail` |

## 3. Phần nên có thêm (làm nhanh)

| STT | Hạng mục | Mô tả | Tiến độ | Ghi chú |
| :---: | :--- | :--- | :---: | :--- |
| 1 | Lọc theo danh mục | Thêm vài nút lọc sản phẩm bằng JS ở trang `index` | ⬜ Chưa làm | Đã có sẵn trường `category` trong `data/products.json`; chưa làm nút lọc |
| 2 | Tìm kiếm sản phẩm | Ô tìm kiếm theo tên sản phẩm ở trang `index` | ⬜ Chưa làm | |
| 3 | Thẻ SEO & ảnh chia sẻ | Bổ sung `title`, `description`, Open Graph để dán link lên Facebook hiện đẹp | 🔄 Đang làm | Đã có `<title>`; chưa có `description` và `og:*` |
| 4 | Nút Facebook Page | Đặt ở footer, dẫn tới fanpage shop | ✅ Đã làm | Đã gắn link fanpage thật ở footer cả 4 trang (`index`, `detail`, `contact`, `404`) |
| 5 | Trang `404.html` | Trang báo lỗi đơn giản để GitHub Pages tự sử dụng | ✅ Đã làm | Đã tạo `404.html` đồng bộ giao diện |

## 4. Cần làm tiếp

| Ưu tiên | Hạng mục | Việc cần làm cụ thể | Tiến độ |
| :---: | :--- | :--- | :---: |
| 1 | Hiển thị giá (`price`) | Hiển thị `product.price` trên thẻ sản phẩm ở `index.html` (`script/index.js`) và thêm dòng giá ở `detail.html` (`script/detail.js`) | ⬜ Chưa làm |
| 2 | Nút Zalo / Messenger / Gọi điện | Thêm nút liên hệ nhanh (`tel:0974654412`, Zalo, Messenger) ở `detail.html` và `contact.html` | ⬜ Chưa làm |
| 3 | Lọc theo danh mục (`category`) | Thêm dãy nút lọc danh mục trên `index.html` đọc từ trường `category` trong `data/products.json` | ⬜ Chưa làm |
| 4 | Tìm kiếm sản phẩm | Thêm ô tìm kiếm theo tên sản phẩm trên `index.html`, kết hợp được với bộ lọc danh mục | ⬜ Chưa làm |
| 5 | Thẻ SEO & Open Graph | Bổ sung `meta description`, `og:title`, `og:description`, `og:image`, `og:type` cho các trang chính | 🔄 Đang làm |
| 6 | Ảnh sản phẩm thật | Thay ảnh Unsplash của 6 sản phẩm mẫu bằng ảnh thật định dạng `.webp` trong `Images/` và cập nhật `data/products.json` | ⬜ Chưa làm |
| 7 | Tối ưu bảo trì (tùy chọn) | Tách header/footer dùng chung sang `script/layout.js` nếu sau này thêm trang hoặc thường xuyên sửa thông tin footer; xóa comment `<!-- TODO -->` cũ cạnh nút Facebook ở 4 file HTML | ⬜ Chưa làm |
