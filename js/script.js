/**
 * Dữ liệu Dự án (Project Data)
 */
const projectsData = [
    {
        id: 1,
        title: "Quản lý Tệp & Thư mục cơ bản",
        image: "https://placehold.co/600x400/1a1f2e/0070f3?text=Project+1",
        shortDesc: "Tổ chức và quản lý không gian lưu trữ số hiệu quả, khoa học.",
        objective: "Nắm vững cách cấu trúc thư mục, đặt tên tệp chuẩn SEO và quản lý phiên bản tài liệu cá nhân.",
        description: "Dự án yêu cầu xây dựng một hệ thống phân cấp thư mục logic trên máy tính và Google Drive, đảm bảo việc tìm kiếm và truy xuất thông tin nhanh chóng.",
        learningProcess: "Học cách phân loại dữ liệu theo mức độ ưu tiên, sử dụng các quy tắc đặt tên tệp.",
        result: "Hệ thống lưu trữ gọn gàng, giảm 50% thời gian tìm kiếm tài liệu học tập.",
        reflection: "Kỹ năng cơ bản nhưng cực kỳ quan trọng, là nền tảng để làm việc chuyên nghiệp sau này.",
        driveLink: "#",
        pdfLink: "assets/pdf/project1.pdf"
    },
    {
        id: 2,
        title: "Tìm kiếm Thông tin Học thuật",
        image: "https://placehold.co/600x400/1a1f2e/00c6ff?text=Project+2",
        shortDesc: "Kỹ năng tra cứu, đánh giá và tổng hợp tài liệu từ các cơ sở dữ liệu học thuật.",
        objective: "Sử dụng thành thạo Google Scholar, các toán tử tìm kiếm nâng cao (Boolean) và đánh giá độ tin cậy của nguồn tin.",
        description: "Thực hiện nghiên cứu tài liệu về chủ đề ứng dụng AI trong giáo dục, yêu cầu trích dẫn chuẩn APA.",
        learningProcess: "Thực hành lọc kết quả tìm kiếm, đọc hiểu abstract và quản lý tài liệu tham khảo bằng Mendeley/Zotero.",
        result: "Hoàn thành bài tiểu luận với 15+ nguồn tài liệu uy tín được trích dẫn chính xác.",
        reflection: "Giúp tôi tránh được bẫy thông tin giả (fake news) và tư duy phản biện tốt hơn khi tiếp nhận thông tin.",
        driveLink: "#",
        pdfLink: "assets/pdf/project2.pdf"
    },
    {
        id: 3,
        title: "Kỹ thuật Prompt",
        image: "https://placehold.co/600x400/1a1f2e/0070f3?text=Project+3",
        shortDesc: "Giao tiếp hiệu quả với Trí tuệ nhân tạo (ChatGPT, Claude).",
        objective: "Viết prompt (câu lệnh) rõ ràng, cụ thể để nhận được câu trả lời chất lượng cao từ AI.",
        description: "Dự án thử nghiệm các cấu trúc prompt khác nhau (Role-Task-Format) để tạo ra các bài viết blog, lập trình mã cơ bản và tóm tắt sách.",
        learningProcess: "Tìm hiểu về giới hạn của AI (hallucination) và cách tinh chỉnh (refine) prompt qua từng vòng lặp.",
        result: "Tạo ra một bộ thư viện 50+ prompt mẫu cho các tác vụ học tập và công việc hàng ngày.",
        reflection: "AI là một người trợ lý đắc lực, nhưng người dùng phải là người điều khiển thông minh.",
        driveLink: "#",
        pdfLink: "assets/pdf/project3.pdf"
    },
    {
        id: 4,
        title: "Cộng tác Trực tuyến",
        image: "https://placehold.co/600x400/1a1f2e/00c6ff?text=Project+4",
        shortDesc: "Làm việc nhóm từ xa hiệu quả qua các nền tảng kỹ thuật số.",
        objective: "Sử dụng các công cụ như Notion, Trello, Google Workspace để quản lý tiến độ dự án nhóm.",
        description: "Tham gia nhóm 5 người để lên kế hoạch và thực hiện một chiến dịch truyền thông giả định trong vòng 2 tuần.",
        learningProcess: "Học cách phân chia công việc (Kanban board), thiết lập deadline và giao tiếp không đồng bộ.",
        result: "Dự án hoàn thành đúng hạn, mọi thành viên đều nắm rõ khối lượng công việc thông qua dashboard chung.",
        reflection: "Kỹ năng mềm kết hợp với công cụ tốt sẽ tạo ra hiệu suất vượt trội.",
        driveLink: "#",
        pdfLink: "assets/pdf/project4.pdf"
    },
    {
        id: 5,
        title: "Nội dung do AI tạo ra",
        image: "https://placehold.co/600x400/1a1f2e/0070f3?text=Project+5",
        shortDesc: "Ứng dụng AI tạo hình ảnh, âm thanh và video (Generative AI).",
        objective: "Sử dụng Midjourney, DALL-E, và các công cụ AI khác để sản xuất nội dung đa phương tiện.",
        description: "Thiết kế một bộ nhận diện thương hiệu giả định bao gồm logo, hình ảnh minh họa bài viết và video giới thiệu ngắn sinh bằng AI.",
        learningProcess: "Khám phá các tham số kỹ thuật trong việc tạo ảnh AI, kết hợp các công cụ AI khác nhau.",
        result: "Một portfolio hình ảnh và video độc đáo, tiết kiệm 80% thời gian so với thiết kế truyền thống.",
        reflection: "Sự sáng tạo của con người nằm ở ý tưởng, AI chỉ là công cụ thực thi.",
        driveLink: "#",
        pdfLink: "assets/pdf/project5.pdf"
    },
    {
        id: 6,
        title: "AI Có Trách Nhiệm",
        image: "https://placehold.co/600x400/1a1f2e/00c6ff?text=Project+6",
        shortDesc: "Nghiên cứu về đạo đức, bản quyền và tính công bằng của AI.",
        objective: "Nhận thức được các rủi ro và tác động xã hội của việc sử dụng AI tràn lan.",
        description: "Thực hiện bài thuyết trình đánh giá các trường hợp thiên vị (bias) của AI trong tuyển dụng và các vấn đề về bản quyền nghệ thuật.",
        learningProcess: "Nghiên cứu các nguyên tắc đạo đức AI do các tập đoàn công nghệ lớn đề xuất.",
        result: "Xây dựng một 'Bộ quy tắc sử dụng AI cá nhân' đảm bảo tính trung thực trong học tập.",
        reflection: "Không được đánh mất bản sắc cá nhân và tính liêm chính học thuật khi sử dụng công cụ tự động.",
        driveLink: "#",
        pdfLink: "assets/pdf/project6.pdf"
    }
];

document.addEventListener("DOMContentLoaded", () => {
    
    /* 1. Xử lý Loader (Preloader) */
    const loader = document.getElementById("loader");
    if (loader) {
        window.addEventListener("load", () => {
            loader.style.opacity = "0";
            setTimeout(() => { loader.style.display = "none"; }, 500);
        });
    }

    /* 2. Scroll Progress Bar & Sticky Header */
    const progressBar = document.getElementById("scroll-progress");
    const header = document.getElementById("header");
    const backToTop = document.getElementById("back-to-top");
    
    window.addEventListener("scroll", () => {
        let scrollTotal = document.documentElement.scrollTop;
        let heightTotal = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        
        if (progressBar && heightTotal > 0) {
            let scrollVal = (scrollTotal / heightTotal) * 100;
            progressBar.style.width = scrollVal + "%";
        }

        // Sticky Header
        if (header) {
            if (scrollTotal > 50) {
                header.classList.add("scrolled");
                if (backToTop) backToTop.classList.add("show");
            } else {
                header.classList.remove("scrolled");
                if (backToTop) backToTop.classList.remove("show");
            }
        }
    });

    /* 3. Mobile Menu Toggle */
    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }

    /* 4. Typing Effect (Chỉ chạy trên trang Home) */
    const typingText = document.getElementById("typing-text");
    if (typingText) {
        const words = ["nhập môn công nghệ số và trí tuệ nhân tạo"];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function type() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typingText.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingText.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 50 : 100;

            if (!isDeleting && charIndex === currentWord.length) {
                typeSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typeSpeed = 500;
            }

            setTimeout(type, typeSpeed);
        }
        setTimeout(type, 1000);
    }

    /* 5. Intersection Observer cho Animations & Skill Bars */
    const revealElements = document.querySelectorAll(".reveal");
    const progressBars = document.querySelectorAll(".progress-bar");

    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            entry.target.classList.add("active");
            
            if (entry.target.classList.contains("skills-card")) {
                progressBars.forEach(bar => {
                    const targetWidth = bar.getAttribute("data-progress");
                    bar.style.width = targetWidth + "%";
                });
            }
        });
    }, observerOptions);

    revealElements.forEach(el => {
        observer.observe(el);
    });

    /* 6. Render Projects & Modal (Chỉ chạy trên trang Projects) */
    const projectsContainer = document.getElementById("projects-container");
    const modal = document.getElementById("project-modal");
    
    if (projectsContainer) {
        projectsData.forEach((project, index) => {
            const delay = index * 0.1;
            const cardHTML = `
                <div class="project-card glass reveal fade-up" style="transition-delay: ${delay}s" data-id="${project.id}">
                    <div style="position:relative; overflow:hidden;">
                        <img src="${project.image}" alt="${project.title}" class="project-img" loading="lazy">
                        <div class="project-overlay">
                            <span>Xem Chi Tiết</span>
                        </div>
                    </div>
                    <div class="project-info">
                        <h3>${project.title}</h3>
                        <p>${project.shortDesc}</p>
                    </div>
                </div>
            `;
            projectsContainer.insertAdjacentHTML('beforeend', cardHTML);
        });
    }

    if (modal) {
        const modalBody = document.getElementById("modal-body");
        const closeModalBtn = document.querySelector(".close-modal");
        const projectCards = document.querySelectorAll(".project-card");

        projectCards.forEach(card => {
            card.addEventListener("click", function() {
                const projectId = parseInt(this.getAttribute("data-id"));
                const project = projectsData.find(p => p.id === projectId);
                
                if (project) {
                    modalBody.innerHTML = `
                        <h2 class="modal-title">${project.title}</h2>
                        <div class="modal-section"><h4><i class="fa-solid fa-bullseye"></i> Mục Tiêu</h4><p>${project.objective}</p></div>
                        <div class="modal-section"><h4><i class="fa-solid fa-align-left"></i> Mô Tả</h4><p>${project.description}</p></div>
                        <div class="modal-section"><h4><i class="fa-solid fa-person-running"></i> Quá Trình Học Tập</h4><p>${project.learningProcess}</p></div>
                        <div class="modal-section"><h4><i class="fa-solid fa-square-check"></i> Kết Quả Cuối Cùng</h4><p>${project.result}</p></div>
                        <div class="modal-section"><h4><i class="fa-solid fa-brain"></i> Suy Ngẫm</h4><p>${project.reflection}</p></div>
                        <div class="modal-section">
                            <h4><i class="fa-solid fa-images"></i> Thư Viện Ảnh (Placeholder)</h4>
                            <div class="gallery">
                                <img src="https://placehold.co/400x300/1a1f2e/0070f3?text=Anh+1" alt="Screenshot">
                                <img src="https://placehold.co/400x300/1a1f2e/00c6ff?text=Anh+2" alt="Screenshot">
                            </div>
                        </div>
                        <div class="modal-section">
                            <h4><i class="fa-solid fa-file-pdf"></i> Tài Liệu Trình Bày (PDF)</h4>
                            <div class="media-placeholder"><i class="fa-solid fa-file-pdf fa-2x"></i> &nbsp; Không gian hiển thị PDF</div>
                        </div>
                        <div class="modal-section">
                            <h4><i class="fa-solid fa-video"></i> Video Mô Tả (Embed)</h4>
                            <div class="media-placeholder"><i class="fa-solid fa-play fa-2x"></i> &nbsp; Không gian nhúng Video</div>
                        </div>
                        <div class="modal-actions">
                            <a href="${project.pdfLink}" class="btn btn-primary" target="_blank"><i class="fa-solid fa-download"></i> Tải Tài Liệu</a>
                            <a href="${project.driveLink}" class="btn btn-secondary" target="_blank"><i class="fa-brands fa-google-drive"></i> Link Google Drive</a>
                        </div>
                    `;
                    modal.classList.add("active");
                    document.body.style.overflow = "hidden";
                }
            });
        });

        function closeModal() {
            modal.classList.remove("active");
            document.body.style.overflow = "auto";
            setTimeout(() => { modalBody.innerHTML = ''; }, 400);
        }

        closeModalBtn.addEventListener("click", closeModal);
        modal.addEventListener("click", function(e) {
            if (e.target === modal || e.target.classList.contains("modal-overlay")) closeModal();
        });
        document.addEventListener("keydown", function(e) {
            if (e.key === "Escape" && modal.classList.contains("active")) closeModal();
        });
    }

    /* 7. Update Year in Footer */
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    /* 8. Handle Contact Form Submit (Chỉ chạy trên trang Contact) */
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const btn = this.querySelector('button[type="submit"]');
            const originalText = btn.innerHTML;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Đang gửi...';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fa-solid fa-check"></i> Đã gửi thành công!';
                btn.classList.replace("btn-primary", "btn-secondary");
                this.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.replace("btn-secondary", "btn-primary");
                }, 3000);
            }, 1500);
        });
    }
});