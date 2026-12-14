# Bài tập Session 06 — Đặt phòng họp (`app-b`)

Repository nộp bài tập Session 06: so sánh kết quả cùng một lời giao trước (Lượt A — không có quy ước) và sau khi có [AGENTS.md](./AGENTS.md) cùng ảnh thiết kế trong [docs/design/](./docs/design/).

## Tài liệu nộp bài

- **Quy ước dự án:** [AGENTS.md](./AGENTS.md) (11 quyết định cụ thể, kiểm chứng được trên web)
- **Ảnh thiết kế tham khảo:** [docs/design/rooms.png](./docs/design/rooms.png), [docs/design/my-bookings.png](./docs/design/my-bookings.png)
- **Bảng so sánh Lượt A vs Lượt B:** [comparison.md](./comparison.md) (Lượt A: **5/11**, Lượt B: **11/11**)

## Ảnh so sánh Lượt A và Lượt B (đặt cạnh nhau)

### Màn "Phòng họp"
![So sánh màn Phòng họp giữa Lượt A và Lượt B](./docs/screenshots/compare-rooms.png)

### Màn "Lịch của tôi" (sau khi hủy lịch)
![So sánh màn Lịch của tôi sau khi hủy giữa Lượt A và Lượt B](./docs/screenshots/compare-my-bookings.png)

## Chạy ứng dụng

```bash
npm install
npm run server   # API: http://localhost:5191
npm run dev      # Web: http://localhost:5190
```
