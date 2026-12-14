/**
 * ============================================================================
 * NGUYỄN DUY KHÁNH — CINEMATIC INTERACTIVE PORTFOLIO (2026)
 * MODULE 01: DATA & BILINGUAL CONTENT ENGINE (VI / EN)
 * Domain: https://duykhanh.cv/
 * ============================================================================
 */
window.TPL = window.TPL || {};

window.TPL.DATA = {
    meta: {
        ownerVi: "Nguyễn Duy Khánh",
        ownerEn: "Nguyen Duy Khanh",
        year: 2026,
        domain: "https://duykhanh.cv/",
        email: "ndkhanh484886@gmail.com",
        phone: "0857 484 886",
        zalo: "https://zalo.me/0857484886",
        github: "https://github.com/ndkhanhit",
        githubHandle: "@ndkhanhit",
        linkedin: "https://www.linkedin.com/in/khanhnguyen-it/",
        facebook: "https://www.facebook.com/duykhanhit15/",
        dossier: "https://drive.google.com/file/d/1a6HCR1lWnjlL4K9vbHwbgXV5tXIhXwOa/view"
    },

    chapters: [
        { id: "home", code: "CH.00", labelVi: "Giới thiệu", labelEn: "Introduction" },
        { id: "publications", code: "CH.01", labelVi: "Nghiên cứu", labelEn: "Research" },
        { id: "projects", code: "CH.02", labelVi: "Dự án", labelEn: "Projects" },
        { id: "activities", code: "CH.03", labelVi: "Hành trình", labelEn: "Career" },
        { id: "awards", code: "CH.04", labelVi: "Chứng chỉ & Báo chí", labelEn: "Credentials & Press" },
        { id: "contact", code: "CH.05", labelVi: "Kết nối", labelEn: "Connect" }
    ],

    systemPipeline: [
        {
            step: "01",
            titleVi: "Dữ liệu thực tế",
            titleEn: "Real-World Data",
            descVi: "Kết nối dữ liệu vận hành doanh nghiệp, y tế, nông nghiệp và giáo dục địa phương.",
            descEn: "Connecting enterprise operations, healthcare, agriculture, and local education data."
        },
        {
            step: "02",
            titleVi: "Kiến trúc & API",
            titleEn: "Architecture & APIs",
            descVi: "Thiết kế Full-Stack, REST APIs, PostgreSQL/PostGIS, SharePoint và luồng dữ liệu có cấu trúc.",
            descEn: "Designing full-stack services, REST APIs, PostgreSQL/PostGIS, SharePoint, and structured pipelines."
        },
        {
            step: "03",
            titleVi: "AI & Suy luận",
            titleEn: "AI & Inference",
            descVi: "Ứng dụng Edge-AI, Hybrid GraphRAG, Computer Vision (YOLO11n) và mô hình ngôn ngữ có kiểm soát.",
            descEn: "Applying Edge-AI, Hybrid GraphRAG, Computer Vision (YOLO11n), and safety-constrained LLMs."
        },
        {
            step: "04",
            titleVi: "Tự động hóa quy trình",
            titleEn: "Workflow Automation",
            descVi: "Triển khai Power Platform, AI-assisted pipelines, kiểm thử tự động và CI/CD ổn định.",
            descEn: "Delivering Power Platform flows, AI-assisted pipelines, test automation, and reliable CI/CD."
        },
        {
            step: "05",
            titleVi: "Triển khai & Mở rộng",
            titleEn: "Delivery & Scale",
            descVi: "Đồng hành cùng đội ngũ đa chức năng, đưa sản phẩm vào vận hành thực tế tại TP.HCM và ĐBSCL.",
            descEn: "Partnering with cross-functional teams to launch production systems across HCMC and the Mekong Delta."
        }
    ],

    projects: [
        {
            id: "project-01",
            index: "01",
            type: "AI · EDTECH",
            typeEn: "AI · EDTECH",
            title: "MEKONG English AI",
            description: "Nền tảng học tiếng Anh ứng dụng AI được thiết kế riêng theo chương trình và ngữ liệu giáo dục địa phương tại An Giang.",
            descriptionEn: "AI-powered English learning web platform tailored to local An Giang educational curricula and materials.",
            tags: ["TypeScript", "AI", "EdTech", "Full-Stack"],
            url: "https://github.com/ndkhanhit/mekong-english-ai",
            demoUrl: "https://mekong-english-aii.vercel.app/",
            summaryVi: "Nền tảng EdTech tích hợp AI hỗ trợ học sinh thực hành tiếng Anh gắn với bối cảnh văn hóa và tài liệu giảng dạy tại An Giang, tối ưu trải nghiệm web hiện đại và phản hồi thông minh.",
            summaryEn: "An AI-assisted EdTech web platform helping learners practice English with locally grounded An Giang curricula and responsive interactive workflows."
        },
        {
            id: "project-02",
            index: "02",
            type: "AI · DU LỊCH THÔNG MINH",
            typeEn: "AI · SMART TOURISM",
            title: "Kien Hai SmartTour",
            description: "Cổng thông tin du lịch thông minh và trải nghiệm tương tác trực tuyến cho đảo Hòn Sơn (Kiên Hải) tích hợp gợi ý hành trình bằng AI.",
            descriptionEn: "Smart tourism web portal and interactive travel preview for Hon Son Island (Kien Hai) with AI-assisted itinerary guidance.",
            tags: ["Smart Tourism", "AI", "Web Portal", "UI/UX"],
            url: "https://github.com/ndkhanhit/kien-hai-smarttour-hyper",
            demoUrl: "https://ndkhanhit.github.io/kien-hai-smarttour-hyper/",
            summaryVi: "Cổng du lịch số cho đảo Hòn Sơn (Kiên Hải) kết hợp bản đồ trải nghiệm, thông tin điểm đến, đặt dịch vụ và trợ lý gợi ý lịch trình thông minh.",
            summaryEn: "Interactive digital tourism portal for Hon Son Island (Kien Hai), combining destination discovery, booking flows, and AI travel assistance."
        },
        {
            id: "project-03",
            index: "03",
            type: "AGRITECH · AI",
            typeEn: "AGRITECH · AI",
            title: "Mekong Rice AI",
            description: "Cổng thông tin Agricultural AI và thẩm định đề xuất tài trợ cho các sáng kiến canh tác lúa thông minh vùng Đồng bằng sông Cửu Long.",
            descriptionEn: "Agricultural AI & grant proposal review portal supporting smart rice cultivation initiatives across the Mekong Delta.",
            tags: ["AgriTech", "AI", "Web Portal", "Mekong Delta"],
            url: "https://github.com/ndkhanhit/mekong-rice-ai-fund",
            demoUrl: "https://ndkhanhit.github.io/mekong-rice-ai-fund/",
            summaryVi: "Nền tảng trực quan hóa giải pháp AI nông nghiệp cho ngành lúa gạo ĐBSCL, hỗ trợ trình bày lộ trình kỹ thuật và đánh giá hồ sơ đề xuất tài trợ.",
            summaryEn: "Web portal presenting agricultural AI solutions for Mekong Delta rice farming alongside structured grant proposal evaluation workflows."
        },
        {
            id: "project-04",
            index: "04",
            type: "TELEMETRY · DASHBOARD",
            typeEn: "TELEMETRY · DASHBOARD",
            title: "Pulse Board",
            description: "Bảng điều khiển theo dõi chỉ số thời gian thực, telemetry và trạng thái vận hành hệ thống được xây dựng bằng JavaScript thuần.",
            descriptionEn: "Personal real-time metrics, telemetry, and operational status dashboard engineered with vanilla JavaScript.",
            tags: ["JavaScript", "Dashboard", "Telemetry", "Metrics"],
            url: "https://github.com/ndkhanhit/pulse-board",
            demoUrl: "https://ndkhanhit.github.io/pulse-board/",
            summaryVi: "Dashboard gọn nhẹ theo dõi chỉ số vận hành, trạng thái dịch vụ và hiệu năng theo thời gian thực với giao diện rõ ràng, tốc độ phản hồi cao.",
            summaryEn: "Lightweight real-time metrics and telemetry dashboard designed for crisp visibility into operational status and personal KPIs."
        },
        {
            id: "project-05",
            index: "05",
            type: "EDGE-AI · Y TẾ",
            typeEn: "EDGE-AI · HEALTHCARE",
            title: "AI-BMT / ChronicCare AI",
            description: "Hệ thống Chatbot Edge-AI kiểm soát an toàn hỗ trợ quản lý bệnh mạn tính tại Cà Mau (Đề tài cấp Tỉnh · Báo cáo quốc tế CV-S3 2026).",
            descriptionEn: "Safety-constrained Edge-AI chatbot & Hybrid GraphRAG framework for chronic care management in Ca Mau (Provincial R&D · CV-S3 2026).",
            tags: ["Edge AI", "Hybrid GraphRAG", "Local LLM", "CV-S3 2026"],
            url: "docs/Hai_chung_nhan_CV_S3_2026_A4.pdf",
            linkLabelVi: "Chứng nhận CV-S3",
            linkLabelEn: "CV-S3 Cert",
            localSummaryVi: `
                <h4>Tổng quan Đề tài & Công bố CV-S3 2026</h4>
                <p><strong>Vai trò:</strong> Trưởng nhóm / Điều phối kỹ thuật phân hệ Chatbot AI (Đề tài khoa học công nghệ cấp Tỉnh Cà Mau, 2026) &amp; Tác giả chính bài báo quốc tế tại <strong>CV-S3 2026 (Springer)</strong>.</p>
                <h4>Kiến trúc hệ thống</h4>
                <p><code>Dữ liệu y khoa chuẩn hóa → Hybrid GraphRAG (PostgreSQL / pgvector / Neo4j) → Suy luận Edge-AI cục bộ → Bộ kiểm soát an toàn (Safety Guardrails) → Giao tiếp dựa trên bằng chứng</code></p>
                <h4>Giá trị cốt lõi</h4>
                <ul>
                    <li>Đảm bảo quyền riêng tư dữ liệu sức khỏe thông qua kiến trúc suy luận tại biên (Edge-AI).</li>
                    <li>Giới hạn phản hồi dựa trên bằng chứng y khoa đã thẩm định, giảm thiểu rủi ro ảo giác mô hình trong chăm sóc sức khỏe ban đầu.</li>
                </ul>
            `,
            localSummaryEn: `
                <h4>Research Overview & CV-S3 2026 Publication</h4>
                <p><strong>Role:</strong> Technical Lead for the AI Chatbot subsystem (Ca Mau Provincial R&amp;D Project, 2026) &amp; First Author of the peer-reviewed paper presented at <strong>CV-S3 2026 (Springer)</strong>.</p>
                <h4>System Pipeline</h4>
                <p><code>Curated Clinical Knowledge → Hybrid GraphRAG (PostgreSQL / pgvector / Neo4j) → Local Edge-AI Inference → Safety Guardrails → Evidence-Grounded Primary Care Communication</code></p>
                <h4>Key Outcomes</h4>
                <ul>
                    <li>Preserves patient data privacy through local-first Edge-AI inference.</li>
                    <li>Constrains model outputs to verified clinical evidence to improve safety in smart primary care.</li>
                </ul>
            `
        },
        {
            id: "project-06",
            index: "06",
            type: "FULL-STACK · DOANH NGHIỆP",
            typeEn: "FULL-STACK · CORPORATE",
            title: "LPK Group & Corporate Web",
            description: "Chuỗi cổng thông tin doanh nghiệp và trang sự kiện chuẩn SEO cho LPK Group, An Tin Packaging và Tran Gia Workshop.",
            descriptionEn: "Production corporate web portals and event landing pages delivered for LPK Group, An Tin Packaging, and Tran Gia Workshop.",
            tags: ["HTML5", "CSS3", "Responsive", "SEO"],
            url: "https://github.com/ndkhanhit/lpk-group-corporate-web",
            demoUrl: "https://ndkhanhit.github.io/lpk-group-corporate-web/",
            summaryVi: "Thiết kế và triển khai trọn gói website doanh nghiệp, danh mục sản phẩm và trang sự kiện với tốc độ tải nhanh, tương thích di động và cấu trúc SEO chuẩn.",
            summaryEn: "End-to-end corporate web portals, product showcases, and event landing pages engineered for fast load speed, mobile responsiveness, and SEO."
        }
    ],

    awards: [
        {
            index: "01",
            medal: "7+",
            tone: "gold",
            title: "Năm kinh nghiệm tại Endava Vietnam",
            titleEn: "Years of Engineering at Endava",
            note: "03/2019 — Hiện tại · Full-Stack & AI Automation",
            noteEn: "Mar 2019 — Present · Full-Stack & AI Automation"
        },
        {
            index: "02",
            medal: "AI",
            tone: "gold",
            title: "Gemini Certification",
            titleEn: "Gemini Certification",
            note: "Google · Cấp tháng 01/2025",
            noteEn: "Google · Issued Jan 2025"
        },
        {
            index: "03",
            medal: "PSM",
            tone: "silver",
            title: "Professional Scrum Master",
            titleEn: "Professional Scrum Master",
            note: "Scrum.org · Cấp tháng 01/2022",
            noteEn: "Scrum.org · Issued Jan 2022"
        },
        {
            index: "04",
            medal: "ALC",
            tone: "silver",
            title: "Action Learning Coach Certification",
            titleEn: "Action Learning Coach Certification",
            note: "World Institute for Action Learning (WIAL) · 01/2024",
            noteEn: "World Institute for Action Learning (WIAL) · Jan 2024"
        },
        {
            index: "05",
            medal: "GC",
            tone: "silver",
            title: "GiANT Champion Program",
            titleEn: "GiANT Champion Program",
            note: "GiANT Worldwide · Cấp tháng 01/2025",
            noteEn: "GiANT Worldwide · Issued Jan 2025"
        }
    ],

    translations: {
        'brand.name': { en: 'Nguyen Duy Khanh', vi: 'Nguyễn Duy Khánh' },
        'nav.home': { en: '00. About', vi: '00. Giới thiệu' },
        'nav.pubs': { en: '01. Research', vi: '01. Nghiên cứu' },
        'nav.projects': { en: '02. Projects', vi: '02. Dự án' },
        'nav.activities': { en: '03. Career', vi: '03. Hành trình' },
        'nav.awards': { en: '04. Credentials', vi: '04. Chứng chỉ' },
        'nav.contact': { en: '05. Connect', vi: '05. Liên hệ' },

        'loader.status': { en: 'NGUYEN DUY KHANH · DUYKHANH.CV', vi: 'NGUYỄN DUY KHÁNH · DUYKHANH.CV' },
        'loader.sub': {
            en: 'SOFTWARE ENGINEER @ ENDAVA · FULL-STACK · AI WORKFLOW AUTOMATION',
            vi: 'SOFTWARE ENGINEER @ ENDAVA · FULL-STACK · AI WORKFLOW AUTOMATION'
        },

        // PROLOGUE — 3D ROAD INTRO
        'intro.title': {
            en: 'From real-world data,<br>to useful <em>AI systems.</em>',
            vi: 'Từ dữ liệu đời thực,<br>đến những <em>hệ thống AI hữu ích.</em>'
        },
        'intro.scroll': { en: 'SCROLL TO BEGIN', vi: 'CUỘN ĐỂ BẮT ĐẦU' },
        'intro.skip': { en: 'SKIP ↓', vi: 'BỎ QUA ↓' },
        'intro.about.kicker': { en: 'INTRODUCTION · ENDAVA VIETNAM', vi: 'GIỚI THIỆU · ENDAVA VIETNAM' },
        'intro.s1.kicker': { en: '7+ YEARS IN SOFTWARE ENGINEERING', vi: '7+ NĂM KỸ THUẬT PHẦN MỀM' },
        'intro.s1.title': {
            en: 'Every deployment reveals<br>a clearer <em>path forward.</em>',
            vi: 'Mỗi hệ thống triển khai<br>mở ra một <em>hướng đi rõ hơn.</em>'
        },
        'intro.s1.desc': {
            en: 'Combining Full-Stack fundamentals, AI-assisted workflow automation, quality engineering, and cross-functional leadership into measurable impact.',
            vi: 'Kết hợp nền tảng Full-Stack, tự động hóa quy trình bằng AI, kiểm thử tự động và dẫn dắt đội ngũ đa chức năng thành giá trị đo lường được.'
        },
        'intro.s2.title': {
            en: 'Bridge research with practice.<br><em>Build systems that serve people.</em>',
            vi: 'Kết nối nghiên cứu với thực tiễn.<br><em>Xây dựng hệ thống vì con người.</em>'
        },
        'intro.s5.title': {
            en: 'The next system starts<br>with a <em>new conversation.</em>',
            vi: 'Hệ thống tiếp theo bắt đầu<br>từ một <em>cuộc trò chuyện mới.</em>'
        },
        'intro.s6.kicker': { en: '01 · RESEARCH & PUBLICATIONS', vi: '01 · NGHIÊN CỨU & CÔNG BỐ' },
        'intro.s6.title': {
            en: 'Grounded AI.<br><em>Human-centered systems.</em>',
            vi: 'AI có cơ sở.<br><em>Hệ thống lấy con người làm trung tâm.</em>'
        },

        // CHAPTER 00 — HERO / ABOUT
        'hero.name': { en: 'NGUYEN DUY KHANH', vi: 'NGUYỄN DUY KHÁNH' },
        'hero.title': {
            en: 'Software Engineer @ Endava | Full-Stack & AI Workflow Automation | MSc IT Candidate',
            vi: 'Software Engineer @ Endava | Full-Stack & AI Workflow Automation | Học viên ThS CNTT'
        },
        'hero.desc': {
            en: 'Based in Ho Chi Minh City & the Mekong Delta — bridging enterprise engineering at Endava with applied AI research at An Giang University (VNU-HCM).',
            vi: 'Làm việc tại TP. Hồ Chí Minh & Đồng bằng sông Cửu Long — kết nối kinh nghiệm kỹ thuật doanh nghiệp tại Endava với nghiên cứu AI ứng dụng tại Đại học An Giang (ĐHQG-HCM).'
        },
        'hero.btnProjects': { en: 'Explore Projects', vi: 'Khám phá dự án' },
        'hero.btnContact': { en: 'Connect With Me', vi: 'Liên hệ hợp tác' },

        'about.title': { en: 'Full-Stack & AI Automation', vi: 'Full-Stack & AI Automation' },
        'about.lead': {
            en: 'Technology creates lasting impact when software, AI workflows, data, and people operate as one <span class="editorial-serif">cohesive system</span>.',
            vi: 'Công nghệ tạo ra giá trị bền vững khi phần mềm, quy trình AI, dữ liệu và con người vận hành như một <span class="editorial-serif">hệ thống liền mạch</span>.'
        },
        'about.bio': {
            en: 'With 7+ years at Endava Vietnam, I build AI-assisted automation pipelines, Power Platform integrations, and Full-Stack web applications across Python, TypeScript, Java, and C# — while scaling teams from 4 to 12 engineers.',
            vi: 'Với hơn 7 năm kinh nghiệm tại Endava Việt Nam, tôi phát triển các pipeline tự động hóa tích hợp AI, giải pháp Microsoft Power Platform và ứng dụng Full-Stack (Python, TypeScript, Java, C#), đồng thời có kinh nghiệm mở rộng đội ngũ từ 4 lên 12 thành viên.'
        },
        'about.edu.label': { en: 'EDUCATION JOURNEY', vi: 'HÀNH TRÌNH HỌC TẬP' },
        'about.edu.title': { en: 'Education & Foundations', vi: 'Đào tạo & Nền tảng' },
        'about.edu2.time': { en: '2015 — 2019', vi: '2015 — 2019' },
        'about.edu2.title': {
            en: 'An Giang University — VNU-HCM',
            vi: 'Trường Đại học An Giang — ĐHQG-HCM'
        },
        'about.edu2.desc': {
            en: 'Bachelor of Information Technology (Full-time)<br>Graduated 2019',
            vi: 'Cử nhân Công nghệ Thông tin (Chính quy)<br>Tốt nghiệp năm 2019'
        },
        'about.edu1.time': { en: '2025 — 2027', vi: '2025 — 2027' },
        'about.edu1.title': {
            en: 'An Giang University — VNU-HCM',
            vi: 'Trường Đại học An Giang — ĐHQG-HCM'
        },
        'about.edu1.desc': {
            en: 'Master of Information Technology (In Progress)<br><strong class="accent-highlight">Focus: Edge-AI, Computer Vision &amp; Web-GIS</strong>',
            vi: 'Thạc sĩ Công nghệ Thông tin (Đang theo học)<br><strong class="accent-highlight">Hướng nghiên cứu: Edge-AI, Thị giác máy tính &amp; Web-GIS</strong>'
        },

        'skills.title': { en: 'Technical Capabilities', vi: 'Năng lực kỹ thuật' },
        'skills.g1.title': { en: 'Full-Stack Engineering', vi: 'Lập trình Full-Stack' },
        'skills.g1.sub': { en: 'Languages & Architecture', vi: 'Ngôn ngữ & Kiến trúc' },
        'skills.g1.desc': {
            en: 'Building maintainable backend, frontend, and REST API systems with Python, TypeScript, Java, C#, C++, and Linux/Git/CI-CD.',
            vi: 'Phát triển hệ thống Backend, Frontend và REST API ổn định với Python, TypeScript, Java, C#, C++ trên môi trường Linux, Git và CI/CD.'
        },
        'skills.g2.title': { en: 'AI & Workflow Automation', vi: 'AI & Tự động hóa quy trình' },
        'skills.g2.sub': { en: 'AI Pipelines & Power Platform', vi: 'Pipeline AI & Power Platform' },
        'skills.g2.desc': {
            en: 'Designing AI-assisted pipelines, Edge-AI, Hybrid GraphRAG, YOLO11n, PowerApps, Power Automate, and Microsoft 365/SharePoint integrations.',
            vi: 'Xây dựng pipeline tự động hóa tích hợp AI, Edge-AI, Hybrid GraphRAG, YOLO11n cùng hệ sinh thái PowerApps, Power Automate và Microsoft 365.'
        },
        'skills.g3.title': { en: 'Quality, Delivery & Leadership', vi: 'Kiểm thử, Vận hành & Lãnh đạo' },
        'skills.g3.sub': { en: 'QA · Scrum · Team Scaling', vi: 'QA · Scrum · Mở rộng đội ngũ' },
        'skills.g3.desc': {
            en: 'Test automation (JCAT/E2E), Argo Workflow, Jira, Professional Scrum Master practices, structured onboarding, and stakeholder alignment.',
            vi: 'Kiểm thử tự động (JCAT/E2E), Argo Workflow, Jira, thực hành Scrum Master chuyên nghiệp, xây dựng onboarding và điều phối liên chức năng.'
        },

        // CHAPTER 01 — RESEARCH / PUBLICATIONS
        'pub.eyebrow': { en: '01 · Research & Publications', vi: '01 · Nghiên cứu & Công bố' },
        'pub.title': { en: 'Scientific Publications & Applied R&D', vi: 'Công Bố Khoa Học & Nghiên Cứu Ứng Dụng' },
        'pub.subtitle': {
            en: 'Safety-constrained Edge-AI for smart primary care and expert-validated Web-GIS + YOLO11n intelligence for sustainable agriculture.',
            vi: 'Edge-AI kiểm soát an toàn cho chăm sóc sức khỏe ban đầu và hệ thống Web-GIS kết hợp YOLO11n có chuyên gia thẩm định cho nông nghiệp bền vững.'
        },
        'pub.p1.role': { en: 'First Author & Presenter', vi: 'Tác giả chính (First Author)' },
        'pub.p1.status': { en: 'Presented · Sep 2026', vi: 'Đã báo cáo · 09/2026' },
        'pub.p1.venue': {
            en: 'CV-S3 2026 · International Conference on Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24 Sep 2026)',
            vi: 'CV-S3 2026 · Hội nghị Quốc tế Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24/09/2026)'
        },
        'pub.p2.role': { en: 'Co-Author · Web-GIS & YOLO11n', vi: 'Đồng tác giả · Web-GIS & YOLO11n' },
        'pub.p2.status': { en: 'Presented · Sep 2026', vi: 'Đã báo cáo · 09/2026' },
        'pub.p2.venue': {
            en: 'CV-S3 2026 · International Conference on Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24 Sep 2026)',
            vi: 'CV-S3 2026 · Hội nghị Quốc tế Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24/09/2026)'
        },
        'pub.authorsLabel': { en: 'Authors:', vi: 'Tác giả:' },
        'pub.certBtn': { en: 'View CV-S3 2026 Certificate (PDF) ↗', vi: 'Xem chứng nhận CV-S3 2026 (PDF) ↗' },
        'pub.wip.status': { en: 'Provincial R&D · In Progress (2026)', vi: 'Đề tài cấp Tỉnh · Đang thực hiện (2026)' },
        'pub.wip.title': {
            en: 'Ca Mau Provincial AI Project — Chronic Disease Management Chatbot',
            vi: 'Đề tài cấp Tỉnh Cà Mau — Hệ thống Chatbot AI hỗ trợ quản lý bệnh mạn tính'
        },
        'pub.wip.progress': {
            en: 'Role: Technical Lead & Coordinator (AI Chatbot Subsystem)',
            vi: 'Vai trò: Trưởng nhóm / Điều phối kỹ thuật phân hệ Chatbot AI'
        },
        'pub.wip.desc': {
            en: 'Leading technical architecture and field evaluation of a safety-constrained Edge-AI chatbot for primary healthcare in Ca Mau, while finalizing follow-up journal manuscripts and MSc IT thesis research at An Giang University.',
            vi: 'Trực tiếp điều phối kiến trúc kỹ thuật và thử nghiệm thực địa phân hệ Chatbot Edge-AI hỗ trợ chăm sóc sức khỏe ban đầu tại Cà Mau, đồng thời hoàn thiện các bản thảo tạp chí quốc tế và luận văn Thạc sĩ CNTT.'
        },
        'pub.wip.jour': { en: 'Provincial R&D: Ca Mau Healthcare AI (2026)', vi: 'Đề tài cấp Tỉnh: AI Y tế Cà Mau (2026)' },
        'pub.wip.conf': { en: 'MSc Thesis: An Giang University (2025–2027)', vi: 'Luận văn ThS: ĐH An Giang (2025–2027)' },

        // CHAPTER 02 — PROJECTS
        'projects.eyebrow': { en: '02 · Projects', vi: '02 · Dự án' },
        'projects.title': { en: 'Featured Systems & Live Demos', vi: 'Dự án tiêu biểu & Demo trực tuyến' },
        'projects.moreLabel': { en: 'More Live Demos & Archives:', vi: 'Thêm Demo & Kho mã nguồn:' },

        // CHAPTER 03 — CAREER MILESTONES
        'act.eyebrow': { en: '03 · Career & Academic Journey', vi: '03 · Hành trình nghề nghiệp & Học thuật' },
        'act.title': { en: 'Milestones Over Time', vi: 'Các cột mốc trọng tâm' },
        'act.subtitle': {
            en: 'Nearly 8 years of enterprise software engineering at Endava, team leadership, and applied AI research.',
            vi: 'Gần 8 năm kỹ thuật phần mềm doanh nghiệp tại Endava, dẫn dắt đội ngũ và nghiên cứu AI ứng dụng.'
        },

        'act.endava.time': { en: 'Jan 2024 — Present · 3 yrs', vi: '01/2024 — Hiện tại · 3 năm' },
        'act.endava.status': { en: 'Current Role', vi: 'Đang đảm nhiệm' },
        'act.endava.title': { en: 'Endava Vietnam', vi: 'Endava Việt Nam' },
        'act.endava.role': {
            en: '<strong>Software Engineer</strong> &middot; AI &amp; Automation Workflow Developer',
            vi: '<strong>Software Engineer</strong> &middot; AI &amp; Automation Workflow Developer'
        },
        'act.endava.desc': {
            en: 'Design, build, and maintain end-to-end AI-assisted automation workflows for notification management, productivity tracking, and real-time operational visibility using PowerApps, Power Automate, REST APIs, Microsoft 365, SharePoint, Python, and TypeScript.',
            vi: 'Thiết kế, xây dựng và vận hành các quy trình tự động hóa tích hợp AI đầu-cuối cho quản lý thông báo, theo dõi năng suất và phân phối thông tin thời gian thực bằng PowerApps, Power Automate, REST APIs, Microsoft 365, SharePoint, Python và TypeScript.'
        },
        'act.endava.spotlightTitle': { en: '7+ Years at Endava (Since Mar 2019)', vi: 'Hơn 7 năm gắn bó tại Endava (Từ 03/2019)' },
        'act.endava.spotlightDesc': {
            en: 'Started as Software Developer & Automation Test Engineer on Radio Software Projects (2019–2022) — contributing to SST Refactor and TX Modularization with Java, JCAT, C++, Linux, Git, Gerrit, and CI/CD.',
            vi: 'Khởi đầu từ vị trí Software Developer & Automation Test Engineer cho các dự án Radio Software (2019–2022) — tham gia SST Refactor và TX Modularization với Java, JCAT, C++, Linux, Git, Gerrit và CI/CD.'
        },

        'act.lma.time': { en: 'Dec 2022 — Jan 2024 · 1 yr 2 mos', vi: '12/2022 — 01/2024 · 1 năm 2 tháng' },
        'act.lma.status': { en: 'Leadership Milestone', vi: 'Cột mốc lãnh đạo' },
        'act.lma.title': { en: 'Line Manager Apprentice', vi: 'Line Manager Apprentice' },
        'act.lma.role': {
            en: '<strong>Seeing Machines Project</strong> &middot; Endava Vietnam',
            vi: '<strong>Dự án Seeing Machines</strong> &middot; Endava Việt Nam'
        },
        'act.lma.spotlightTitle': { en: 'Scaled cross-functional teams from 4 → 12 engineers', vi: 'Mở rộng đội ngũ liên chức năng từ 4 → 12 kỹ sư' },
        'act.lma.lead': { en: 'Gen3 & Data Annotation', vi: 'Nhóm Gen3 & Data Annotation' },
        'act.lma.noteKicker': { en: 'Key Leadership Highlights:', vi: 'Dấu ấn điều phối chính:' },
        'act.lma.b1': {
            en: 'Planned and executed structured onboarding while scaling from <strong>4 to 12 members</strong> with minimal delivery disruption across release cycles.',
            vi: 'Xây dựng và triển khai quy trình onboarding bài bản khi mở rộng từ <strong>4 lên 12 thành viên</strong>, đảm bảo tiến độ bàn giao xuyên suốt các chu kỳ release.'
        },
        'act.lma.b2': {
            en: 'Consolidated multi-source delivery metrics into executive reports and served as the primary communication bridge using <strong>Jira, Slack, Teams, Planner, and Excel</strong>.',
            vi: 'Tổng hợp số liệu hiệu suất đa nguồn thành báo cáo quản trị và làm đầu mối trao đổi trực tiếp giữa nhóm kỹ thuật với ban lãnh đạo qua <strong>Jira, Slack, Teams, Planner</strong>.'
        },

        'act.msc.time': { en: '2025 — 2027', vi: '2025 — 2027' },
        'act.msc.title': { en: 'Master of Information Technology', vi: 'Thạc sĩ Công nghệ Thông tin' },
        'act.msc.badge': { en: 'In Progress', vi: 'Đang theo học' },
        'act.msc.role': {
            en: 'An Giang University — VNU-HCM (BSc IT, Class of 2019)',
            vi: 'Trường Đại học An Giang — ĐHQG-HCM (Cử nhân CNTT 2019)'
        },
        'act.msc.content': {
            en: 'Pursuing graduate research in Edge-AI, Computer Vision, and Web-GIS while actively bridging academic methods with local healthcare and agricultural deployments in the Mekong Delta.',
            vi: 'Nghiên cứu sau đại học về Edge-AI, Thị giác máy tính và Web-GIS, kết nối trực tiếp phương pháp học thuật với các bài toán y tế và nông nghiệp thực tế tại Đồng bằng sông Cửu Long.'
        },
        'act.msc.note': {
            en: '<strong class="note-kicker">Academic Collaboration:</strong> Co-authoring international research with <strong>Assoc. Prof. Dr. Doan Thanh Nghi &amp; Ton Thien Tam</strong>, presenting two papers at <strong>CV-S3 2026 (Springer)</strong>.',
            vi: '<strong class="note-kicker">Hợp tác nghiên cứu:</strong> Đồng hành cùng <strong>PGS.TS Đoàn Thanh Nghị &amp; Tôn Thiện Tâm</strong>, báo cáo 2 công trình khoa học tại hội nghị quốc tế <strong>CV-S3 2026 (Springer)</strong>.'
        },

        // CHAPTER 04 — CERTIFICATIONS, ACHIEVEMENTS & PRESS
        'awards.eyebrow': { en: '04 · Credentials & Media', vi: '04 · Chứng chỉ & Báo chí' },
        'awards.title': { en: 'Certifications & Recognition', vi: 'Chứng chỉ chuyên môn & Dấu ấn báo chí' },
        'awards.subtitle': {
            en: 'Verified industry certifications in AI, Scrum delivery, and leadership coaching — alongside community stories featured in national and local press.',
            vi: 'Các chứng chỉ quốc tế về AI, quản trị Agile/Scrum và huấn luyện lãnh đạo, cùng những câu chuyện cộng đồng được ghi nhận trên báo chí.'
        },
        'press.kicker': { en: 'PRESS, MEDIA & PROFILE DOSSIER', vi: 'BÁO CHÍ, TRUYỀN THÔNG & HỒ SƠ CÁ NHÂN' },
        'press.p1.source': { en: 'Báo Thanh Niên · Trong mắt tôi', vi: 'Báo Thanh Niên · Trong mắt tôi' },
        'press.p1.title': { en: '"Cõng bạn đến trường"', vi: '"Cõng bạn đến trường"' },
        'press.p1.desc': {
            en: 'Featured for carrying a classmate with a disability to lecture halls at An Giang University.',
            vi: 'Câu chuyện đồng hành, cõng người bạn khuyết tật đến giảng đường mỗi ngày tại Đại học An Giang.'
        },
        'press.p2.source': { en: 'Báo An Giang', vi: 'Báo An Giang' },
        'press.p2.title': { en: 'Thanh niên tình nguyện thời kỹ thuật số', vi: 'Thanh niên tình nguyện thời kỹ thuật số' },
        'press.p2.desc': {
            en: 'Highlighting digital-era youth volunteering and community technology initiatives.',
            vi: 'Ghi nhận hoạt động thanh niên tình nguyện và ứng dụng công nghệ số vì cộng đồng.'
        },
        'press.p3.source': { en: 'Báo An Giang', vi: 'Báo An Giang' },
        'press.p3.title': { en: 'Sinh viên làm thêm', vi: 'Sinh viên làm thêm' },
        'press.p3.desc': {
            en: 'Sharing practical perspectives on balancing university study and early tech career experience.',
            vi: 'Chia sẻ trải nghiệm cân bằng giữa học tập đại học và rèn luyện kỹ năng nghề nghiệp sớm.'
        },
        'press.p4.source': { en: 'Google Drive · Dossier', vi: 'Google Drive · Hồ sơ' },
        'press.p4.title': { en: 'Personal Profile & Introduction Dossier', vi: 'Hồ sơ giới thiệu & Câu chuyện cá nhân' },
        'press.p4.desc': {
            en: 'Comprehensive profile document covering career milestones, projects, and community stories.',
            vi: 'Tài liệu giới thiệu tổng quan về hành trình nghề nghiệp, dự án và hoạt động xã hội.'
        },

        // CHAPTER 05 — CONTACT
        'contact.eyebrow': { en: '05 · Connect', vi: '05 · Kết nối' },
        'contact.statement': {
            en: 'LET\'S BUILD <span class="editorial-serif">Something</span> MEANINGFUL.',
            vi: 'LET\'S BUILD <span class="editorial-serif">Something</span> MEANINGFUL.'
        },
        'contact.title': {
            en: 'Let\'s build <em class="accent-highlight not-italic">useful systems together.</em>',
            vi: 'Cùng xây những <em class="accent-highlight not-italic">hệ thống thực sự có ích.</em>'
        },
        'contact.desc': {
            en: 'Always open to connecting with fellow engineers, AI builders, researchers, and technology leaders.',
            vi: 'Luôn sẵn sàng kết nối và trao đổi về Full-Stack, AI Workflow Automation, nghiên cứu ứng dụng và cơ hội hợp tác công nghệ.'
        },
        'contact.facebookName': { en: 'Nguyễn Duy Khánh', vi: 'Nguyễn Duy Khánh' },
        'contact.copyEmail': { en: 'Copy Email', vi: 'Sao chép Email' },
        'contact.copied': { en: 'Copied!', vi: 'Đã sao chép!' },

        // FOOTER
        'footer.tagline': { en: 'Full-Stack & AI Workflow Automation · duykhanh.cv', vi: 'Full-Stack & AI Workflow Automation · duykhanh.cv' },
        'footer.desc': {
            en: 'Ho Chi Minh City & Mekong Delta, Vietnam.',
            vi: 'TP. Hồ Chí Minh & Đồng bằng sông Cửu Long.'
        },
        'footer.backTop': { en: 'RETURN TO ORIGIN ↑', vi: 'VỀ ĐẦU TRANG ↑' }
    }
};
