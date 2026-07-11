# Hồ Sơ Cá Nhân (Personal Portfolio) - Dự Án Đại Học

Đây là dự án mã nguồn cho trang web Hồ Sơ Cá Nhân (Portfolio), được thiết kế chuyên nghiệp, hiện đại, lấy cảm hứng từ phong cách UI/UX của Apple, Vercel, và Framer. Dự án đáp ứng các tiêu chuẩn cao nhất về phát triển Front-end sử dụng công nghệ cốt lõi (Vanilla).

## Công Nghệ Sử Dụng

- **HTML5**: Cấu trúc ngữ nghĩa (Semantic HTML), hỗ trợ SEO và Accessibility (ARIA Labels).
- **CSS3**: Bố cục Flexbox/Grid, CSS Variables, Glassmorphism, Animations, Mobile First, Media Queries.
- **Vanilla JavaScript**: Thao tác DOM, Intersection Observer (Scroll Animations), Xử lý Modal động, Typing Effect.
- **Không sử dụng bất kỳ Framework hay Thư viện nào** (No Bootstrap, No Tailwind, No jQuery).

## Cấu Trúc Thư Mục

```text
Portfolio/
│
├── index.html            # Tệp HTML chính chứa cấu trúc toàn bộ trang web
├── css/
│   ├── style.css         # Chứa biến, thiết lập cơ bản, UI components và animation
│   └── responsive.css    # Chứa Media Queries xử lý responsive (Mobile First)
│
├── js/
│   └── script.js         # Xử lý logic, hiệu ứng, dữ liệu dự án (JSON object) và Modal
│
├── assets/
│   ├── images/           # Chứa ảnh đại diện, ảnh dự án
│   ├── icons/            # Chứa các file icon nội bộ (nếu có)
│   ├── pdf/              # Chứa CV và tài liệu dự án (.pdf)
│   └── videos/           # Chứa video dự án (.mp4)
│
└── README.md             # Tệp hướng dẫn sử dụng và cấu trúc