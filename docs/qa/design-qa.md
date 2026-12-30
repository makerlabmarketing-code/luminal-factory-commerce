# Commerce Design QA

Bộ công cụ QA nằm ở `tools/design-qa`, dùng Node 22.19 trở lên và lockfile riêng.
CI dùng Node 24. Các gói này phục vụ kiểm tra ở local và CI, tách khỏi dependency
của ứng dụng. Chỉ chạy linter trên `DESIGN.md` của repo. Bản linter hiện tại
đi kèm [Zod có advisory về mức dùng bộ nhớ](https://github.com/advisories/GHSA-mrhx-c7xc-m3w5).

## Dùng với Codex, Claude Code và Gemini CLI

Mở công cụ tại thư mục gốc của repo. Khi cập nhật hướng dẫn, chỉnh
[`AGENTS.md`](../../AGENTS.md) và các `SKILL.md` gốc trong `.agents/skills/`.
Các file dành cho từng công cụ trỏ về những nguồn đó.

| Công cụ | Hướng dẫn khi mở repo | Quy trình UI có thể gọi |
|---|---|---|
| Codex | `AGENTS.md` | `.agents/skills/` |
| Claude Code | `CLAUDE.md` nạp `AGENTS.md` | `/luminal-frontend-structure`, `/motionsites-web-builder` |
| Gemini CLI | `GEMINI.md` nạp `AGENTS.md` | `.agents/skills/` qua `/skills list` |

Nếu công cụ không tự nhận diện, mở [quy trình review UI](../../.agents/skills/luminal-frontend-structure/SKILL.md)
hoặc [quy trình MotionSites](../../.agents/skills/motionsites-web-builder/SKILL.md)
trực tiếp từ repo. Cả ba dùng các lệnh QA bên dưới, độc lập với plugin của từng công cụ. Xem thêm quy ước chọn model và giới hạn phiên tại [Agent and Model Selection](../../.agents/skills/luminal-commerce/references/workflow.md#agent-and-model-selection).

## Công cụ kiểm tra

| Công cụ | Phạm vi |
|---|---|
| [Google DESIGN.md](https://github.com/google-labs-code/design.md) | Kiểm tra cấu trúc, token và tham chiếu trong `DESIGN.md`. |
| [Impeccable](https://github.com/pbakaus/impeccable) | Quét mã nguồn và trang public được chọn để tìm vấn đề thiết kế; xác nhận kết quả trên giao diện trước khi sửa. |
| [Playwright](https://github.com/microsoft/playwright) và [axe](https://github.com/dequelabs/axe-core) | Kiểm tra trạng thái thực tế, thu kết quả accessibility và kiểm tra thao tác bằng bàn phím theo harness. |
| [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Đo hiệu năng các trang public ở cấu hình đã lưu. |

## Chạy từ thư mục gốc của repo

```bash
npm ci --prefix tools/design-qa --ignore-scripts --no-audit --no-fund
npm run lint --prefix tools/design-qa
npm run detect --prefix tools/design-qa -- src/app src/components src/features
npm run lighthouse --prefix tools/design-qa
```

Lighthouse cần Chrome hoặc Chromium cài sẵn. Có thể đặt `CHROME_PATH` trỏ tới
binary trên máy chạy. Bộ đo chạy ba lượt mỗi URL cho Home, Archive và Raffle, chỉ lưu
HTML, JSON và manifest vào `tools/design-qa/reports/lighthouse`. Workflow
**Design QA** tự kiểm tra tài liệu và quét mẫu khi các đường dẫn liên quan thay
đổi. Lượt quét bao phủ thư mục giao diện và in nhóm phát hiện vào Summary.
Phân biệt giá trị chưa được ghi trong tài liệu với sai lệch đã thấy trên trang.
Dùng **Run workflow** để đo Lighthouse và xem điểm giữa ba lượt ở phần
Summary của GitHub Actions. Dùng cùng môi trường chạy để so sánh kết quả.

Smoke Commerce quét axe sau khi gallery ổn định, ở trang khám phá Raffle và trong form preview đã mở. Kết quả nằm trong `artifacts/visual-smoke/report.json`. Lỗi thao tác hoặc bố cục làm workflow thất bại. Nếu ảnh chụp hết thời gian chờ, smoke thử chụp lại một lần. Báo cáo ghi `SCREENSHOT_RECOVERED` nếu lần thử lại thành công hoặc `SCREENSHOT_TIMEOUT` nếu cả hai lần đều hết thời gian chờ, kèm tên ảnh và chi tiết từ trình duyệt.

```bash
tools/design-qa/node_modules/.bin/playwright install chromium
node scripts/qa/site-visual-smoke.mjs
```

Lỗi công cụ và `DESIGN.md` không hợp lệ làm CI thất bại. Kết quả Impeccable, axe
và Lighthouse được dùng làm báo cáo ban đầu. Xác nhận từng lỗi trên cùng màn hình,
trạng thái và kích thước. Kết hợp kiểm tra bằng bàn phím và kiểm tra thủ công khi
axe báo cần xem xét. Khi cần đo hiệu năng trên điện thoại, lưu riêng kết quả từ
thiết bị thật.
