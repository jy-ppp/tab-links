## Tiêu đề trên cửa hàng
Liên kết thẻ – Sao chép URL của thẻ và mở nhiều liên kết

## Mô tả ngắn
Một tiện ích mã nguồn mở để sao chép URL của thẻ và mở nhiều liên kết, không đọc bộ nhớ tạm hay gửi yêu cầu mạng.

## Mô tả chi tiết

Tiện ích Chrome này sao chép URL của các thẻ đã chọn, cửa sổ hiện tại hoặc mọi cửa sổ, đồng thời mở nhiều địa chỉ cùng lúc từ danh sách bạn dán vào. Mọi thao tác diễn ra trên thiết bị, không đọc bộ nhớ tạm và không gửi yêu cầu mạng. Tiện ích dùng Manifest V3, có mã nguồn mở theo giấy phép MIT và hỗ trợ giao diện bằng hơn mười ngôn ngữ.

### Dùng như thế nào?

Bấm biểu tượng trên thanh công cụ rồi chọn phạm vi. Kết quả hiển thị một địa chỉ mỗi dòng. Menu chuột phải trên trang web hoặc trên biểu tượng có đủ ba phạm vi. Nếu Chrome hỗ trợ, bạn có thể lấy ngay liên kết của các thẻ đã chọn từ menu trên thanh thẻ. Để mở cả danh sách, dán vào bảng rồi bấm **Mở tất cả**. Chọn cửa sổ hiện tại hoặc cửa sổ mới. Tự đặt phím tắt tại `chrome://extensions/shortcuts`. Các địa chỉ được mở theo thứ tự trong danh sách, kể cả những địa chỉ lặp lại.

### Bốn quyền dùng để làm gì?

`tabs` lấy địa chỉ, `contextMenus` thêm menu, `clipboardWrite` ghi kết quả vào bộ nhớ tạm, còn `offscreen` giúp ghi trong nền khi dùng menu hoặc phím tắt. Tiện ích không yêu cầu quyền truy cập trang web và không thu thập dữ liệu.

### Tôi có thể dán văn bản thường không?

Có. Ô nhập nhận diện liên kết HTTP và HTTPS trong văn bản.

[Quyền](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Quyền riêng tư](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Kiểm thử xử lý liên kết](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Mã nguồn có trên GitHub, bạn có thể tặng một sao nếu thấy tiện ích hữu ích. https://github.com/jy-ppp/tab-links-copy-open-urls
