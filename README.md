# Gloop Study — Cửa Hàng Dụng Cụ Học Tập & Trợ Lý AI

Trang web bán dụng cụ học tập tương tác toàn màn hình tích hợp **Trợ lý Gloop AI** chạy **Gemma 4 / Gemma 3** trực tiếp trên **Cloudflare Workers AI** (không cần API key ngoài).

## Tính năng chính
- **Sân khấu Hero toàn màn hình**: chuyển cảnh 3 bộ dụng cụ nổi bật, hiệu ứng rơi có motion blur dọc, bay vào giỏ hàng theo đường cong Bézier khi bấm **Mua Ngay**.
- **Kho hàng & Giỏ hàng**: lọc danh mục, tìm kiếm tức thì, mã giảm giá `GLOOP15` (giảm 15%), miễn phí vận chuyển từ `250.000₫`.
- **Trợ lý Gloop AI (Cloudflare Workers AI)**:
  - Model mặc định: `@cf/google/gemma-4-26b-a4b-it` (có thể đổi sang `@cf/google/gemma-3-12b-it`).
  - Phạm vi chuyên biệt: **So sánh & tư vấn lựa chọn dụng cụ học tập** + **Kiến thức pháp luật Việt Nam**.
  - Cơ chế chặn 2 lớp (client + server) từ chối viết code, giải toán/bài tập và chủ đề ngoài lề.

## Cấu trúc thư mục
- `wrangler.jsonc` — Cấu hình Cloudflare Worker, Static Assets (`./public`) và Workers AI binding (`AI`).
- `worker.js` — Endpoint `POST /api/chat` chạy `env.AI.run(...)` và phục vụ static assets.
- `public/` — Giao diện tĩnh (`index.html`, `styles.css`, `app.js`).

## Triển khai lên Cloudflare Workers
1. Đưa thư mục này lên GitHub.
2. Vào **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**.
3. Chọn repo GitHub này và bấm **Deploy** (Cloudflare tự động nhận diện `wrangler.jsonc` và kích hoạt binding `AI` + `ASSETS`).
