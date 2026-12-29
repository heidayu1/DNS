# 🛡️ DNS Blocklist

[![License: GPL v3](https://img.shields.io/badge/License-GPLv3-blue.svg)](https://www.gnu.org/licenses/gpl-3.0)
[![Made for AdGuard](https://img.shields.io/badge/Made%20for-AdGuard%20Home-68a4ff.svg)](https://adguard.com/)

Bộ blocklist DNS dành cho **AdGuard Home**, DNS filtering và các ứng dụng tương thích định dạng AdBlock.

Các danh sách được tổng hợp từ nhiều nguồn uy tín, tự động loại bỏ trùng lặp và được nhóm theo mục đích sử dụng. Đơn giản là: ít quảng cáo, ít tracker và ít nhiễu DNS hơn. 😄

## 📋 Danh sách blocklist

| Danh sách | Tên file | Quy mô | Mô tả |
|---|---|---:|---|
| Fusion | [`fusion.txt`](https://raw.githubusercontent.com/heidayu1/DNS/main/blocklist/fusion.txt) | 37,782 rules | Danh sách tổng hợp quảng cáo và DNS tracking phổ biến |
| HostVN | [`HostVN.txt`](https://raw.githubusercontent.com/heidayu1/DNS/main/blocklist/HostVN.txt) | 6,209 rules | Nội dung và quảng cáo có nguồn gốc Việt Nam |
| Privacy | [`privacy.txt`](https://raw.githubusercontent.com/heidayu1/DNS/main/blocklist/privacy.txt) | 3,884 rules | Chặn tracker, analytics và dịch vụ theo dõi |
| Most BigTech | [`mostbigtech.txt`](https://raw.githubusercontent.com/heidayu1/DNS/main/blocklist/mostbigtech.txt) | 2,493 rules | Tracker của các nền tảng và nhà sản xuất công nghệ lớn |
| iblockads | [`iblockads.txt`](https://raw.githubusercontent.com/heidayu1/DNS/main/blocklist/iblockads.txt) | 234 rules | Danh sách nhỏ gọn với các dịch vụ quảng cáo và analytics phổ biến |

> Số lượng rule là giá trị gần đúng và được cập nhật khi danh sách thay đổi.

## 🚀 Cách sử dụng

### AdGuard Home

1. Mở **Filters → DNS blocklists**.
2. Chọn **Add blocklist → Add a custom list**.
3. Dán URL từ bảng bên trên.
4. Nhập tiêu đề dễ nhận biết, ví dụ: `DNS Fusion`.
5. Lưu lại và chạy kiểm tra/cập nhật danh sách.

Ví dụ URL:

```text
https://raw.githubusercontent.com/heidayu1/DNS/main/blocklist/fusion.txt
```

Bạn có thể kết hợp nhiều danh sách, nhưng nên bắt đầu với một danh sách và theo dõi vài ngày để phát hiện trang web bị chặn nhầm.

### AdGuard hoặc ứng dụng tương thích

Thêm URL của blocklist vào mục **Custom filters / custom DNS filters**. Không sử dụng cùng một danh sách nhiều lần nếu ứng dụng đã hỗ trợ deduplicate.

## 🧰 Cấu trúc dự án

```text
config-json/       Cấu hình nguồn cho hostlist-compiler
blocklist/         Blocklist đã biên dịch và file hỗ trợ
diff/              Công cụ so sánh và loại trùng
.vscode/tasks.json Task build trong VS Code
*.js               Script kiểm tra và xử lý danh sách
```

## 🔨 Build blocklist

Dự án sử dụng [`@adguard/hostlist-compiler`](https://github.com/AdguardTeam/HostlistCompiler).

```bash
npm install -g @adguard/hostlist-compiler
```

Trong VS Code, mở file JSON trong thư mục `config-json/` rồi chạy task **Build Adblock List**.

Task sẽ đọc cấu hình hiện tại và ghi kết quả vào:

```text
./blocklist/<tên-file-json>.txt
```

Ví dụ:

```text
config-json/fusion.json  -> blocklist/fusion.txt
config-json/HostVN.json  -> blocklist/HostVN.txt
```

## 🔧 Script tiện ích

Chạy các script bằng Node.js tại thư mục gốc của repo:

```bash
node update-rule-count.js
node diff-blocklist-hostvn.js
node diff-blocklist-privacy.js
```

Các script trong thư mục `diff/` hỗ trợ so sánh nguồn, tách rule trùng hoặc tạo danh sách đã lọc.

## ⚠️ Lưu ý

- Blocklist có thể chặn nhầm một số tên miền hợp lệ.
- Không nên thêm quá nhiều danh sách chồng chéo nếu đang chạy trên router hoặc thiết bị cấu hình thấp.
- Nên kiểm tra AdGuard query log và xem xét lại luật chặn khi một trang web hoạt động không bình thường.
- Nếu một luật làm hỏng một dịch vụ, hãy thêm tên miền đó vào whitelist thay vì xóa nguyên danh sách.

## 🤝 Đóng góp

Mọi đóng góp đều rất được hoan nghênh:

1. Tạo issue để báo lỗi hoặc đề xuất nguồn mới.
2. Fork repo và tạo branch cho thay đổi.
3. Kiểm tra kỹ blocklist sau khi build.
4. Gửi pull request kèm mô tả rõ ràng về mục đích thay đổi.

## 📄 Giấy phép

Dự án được phát hành theo giấy phép **GPL-3.0**. Một số blocklist đầu ra có thể kế thừa điều kiện của nguồn upstream; vui lòng kiểm tra từng nguồn trước khi phân phối lại.

---

> ✍️ **File README này được viết và cập nhật với sự hỗ trợ của Copilot — GitHub Copilot AI Assistant trong VS Code.**
