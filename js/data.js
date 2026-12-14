/**
 * ============================================================================
 * NGUYỄN DUY KHÁNH — CINEMATIC INTERACTIVE PORTFOLIO (2026)
 * MODULE 01: DATA & TRILINGUAL CONTENT ENGINE (VI [Default] / EN / ZH)
 * Domain: https://duykhanh.cv/
 * ============================================================================
 */
window.TPL = window.TPL || {};

window.TPL.DATA = {
    meta: {
        ownerVi: "Nguyễn Duy Khánh",
        ownerEn: "Nguyen Duy Khanh",
        ownerZh: "阮维庆 (Khánh Nguyễn)",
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

    heroRoles: {
        vi: [
            "Full-Stack Software Engineer",
            "AI & Workflow Automation Architect",
            "Tác giả chính CV-S3 2026 (Springer)",
            "Tech Leader · Mở rộng đội ngũ 4 → 12"
        ],
        en: [
            "Full-Stack Software Engineer",
            "AI & Workflow Automation Architect",
            "CV-S3 2026 First Author (Springer)",
            "Tech Leader · Scaled Team 4 → 12"
        ],
        zh: [
            "全栈软件工程师 @ Endava",
            "AI 与流程自动化架构师",
            "CV-S3 2026 国际会议第一作者 (Springer)",
            "技术团队管理者 · 团队规模 4 → 12"
        ]
    },

    chapters: [
        { id: "home", code: "CH.00", labelVi: "Giới thiệu", labelEn: "Home", labelZh: "首页" },
        { id: "about", code: "CH.01", labelVi: "Năng lực", labelEn: "Capabilities", labelZh: "核心能力" },
        { id: "publications", code: "CH.02", labelVi: "Nghiên cứu", labelEn: "Research", labelZh: "学术研究" },
        { id: "projects", code: "CH.03", labelVi: "Dự án", labelEn: "Projects", labelZh: "精选项目" },
        { id: "activities", code: "CH.04", labelVi: "Hành trình", labelEn: "Career", labelZh: "职业历程" },
        { id: "awards", code: "CH.05", labelVi: "Chứng chỉ & Báo chí", labelEn: "Credentials & Press", labelZh: "资质与媒体" },
        { id: "services", code: "CH.06", labelVi: "Dịch vụ", labelEn: "Services", labelZh: "合作服务" },
        { id: "contact", code: "CH.07", labelVi: "Kết nối", labelEn: "Connect", labelZh: "联系合作" }
    ],

    systemPipeline: [
        {
            step: "01",
            titleVi: "Dữ liệu thực tế",
            titleEn: "Real-World Data",
            titleZh: "真实场景数据",
            descVi: "Kết nối dữ liệu vận hành doanh nghiệp, y tế, nông nghiệp và giáo dục địa phương.",
            descEn: "Connecting enterprise operations, healthcare, agriculture, and local education data.",
            descZh: "整合企业运营、基层医疗、智慧农业及本地教育领域的真实数据。"
        },
        {
            step: "02",
            titleVi: "Kiến trúc & API",
            titleEn: "Architecture & APIs",
            titleZh: "系统架构与 API",
            descVi: "Thiết kế Full-Stack, REST APIs, PostgreSQL/PostGIS, SharePoint và luồng dữ liệu có cấu trúc.",
            descEn: "Designing full-stack services, REST APIs, PostgreSQL/PostGIS, SharePoint, and structured pipelines.",
            descZh: "构建全栈服务、REST APIs、PostgreSQL/PostGIS、SharePoint 及结构化数据管道。"
        },
        {
            step: "03",
            titleVi: "AI & Suy luận",
            titleEn: "AI & Inference",
            titleZh: "AI 与边缘推理",
            descVi: "Ứng dụng Edge-AI, Hybrid GraphRAG, Computer Vision (YOLO11n) và mô hình ngôn ngữ có kiểm soát.",
            descEn: "Applying Edge-AI, Hybrid GraphRAG, Computer Vision (YOLO11n), and safety-constrained LLMs.",
            descZh: "应用边缘 AI、混合 GraphRAG、计算机视觉（YOLO11n）与安全受控大语言模型。"
        },
        {
            step: "04",
            titleVi: "Tự động hóa quy trình",
            titleEn: "Workflow Automation",
            titleZh: "流程自动化",
            descVi: "Triển khai Power Platform, AI-assisted pipelines, kiểm thử tự động và CI/CD ổn định.",
            descEn: "Delivering Power Platform flows, AI-assisted pipelines, test automation, and reliable CI/CD.",
            descZh: "落地 Power Platform、AI 辅助自动化流水线、自动化测试与高可靠 CI/CD。"
        },
        {
            step: "05",
            titleVi: "Triển khai & Mở rộng",
            titleEn: "Delivery & Scale",
            titleZh: "落地与规模化",
            descVi: "Đồng hành cùng đội ngũ đa chức năng, đưa sản phẩm vào vận hành thực tế tại TP.HCM và ĐBSCL.",
            descEn: "Partnering with cross-functional teams to launch production systems across HCMC and the Mekong Delta.",
            descZh: "携手跨职能团队，将系统真正交付并运行于胡志明市及湄公河三角洲。"
        }
    ],

    projects: [
        {
            id: "project-01",
            index: "01",
            category: "ai",
            type: "AI · EDTECH",
            typeEn: "AI · EDTECH",
            typeZh: "AI · 教育科技",
            title: "MEKONG English AI",
            image: "images/projects/mekong-english-ai.jpg",
            description: "Nền tảng học tiếng Anh ứng dụng AI được thiết kế riêng theo chương trình và ngữ liệu giáo dục địa phương tại An Giang.",
            descriptionEn: "AI-powered English learning web platform tailored to local An Giang educational curricula and materials.",
            descriptionZh: "基于 AI 的英语学习 Web 平台，专为安江省本地教学大纲与语料定制。",
            tags: ["TypeScript", "AI", "EdTech", "Full-Stack"],
            url: "https://github.com/ndkhanhit/mekong-english-ai",
            demoUrl: "https://mekong-english-aii.vercel.app/",
            summaryVi: "Nền tảng EdTech tích hợp AI hỗ trợ học sinh thực hành tiếng Anh gắn với bối cảnh văn hóa và tài liệu giảng dạy tại An Giang, tối ưu trải nghiệm web hiện đại và phản hồi thông minh.",
            summaryEn: "An AI-assisted EdTech web platform helping learners practice English with locally grounded An Giang curricula and responsive interactive workflows.",
            summaryZh: "融合 AI 智能反馈的教育科技平台，结合安江本地文化语境与课程资料，帮助学习者高效练习英语。"
        },
        {
            id: "project-02",
            index: "02",
            category: "web",
            type: "AI · DU LỊCH THÔNG MINH",
            typeEn: "AI · SMART TOURISM",
            typeZh: "AI · 智慧旅游",
            title: "Kien Hai SmartTour",
            image: "images/projects/kien-hai-smarttour.jpg",
            description: "Cổng thông tin du lịch thông minh và trải nghiệm tương tác trực tuyến cho đảo Hòn Sơn (Kiên Hải) tích hợp gợi ý hành trình bằng AI.",
            descriptionEn: "Smart tourism web portal and interactive travel preview for Hon Son Island (Kien Hai) with AI-assisted itinerary guidance.",
            descriptionZh: "坚海县 Hon Son 岛智慧旅游门户与交互预览平台，集成 AI 行程推荐。",
            tags: ["Smart Tourism", "AI", "Web Portal", "UI/UX"],
            url: "https://github.com/ndkhanhit/kien-hai-smarttour-hyper",
            demoUrl: "https://ndkhanhit.github.io/kien-hai-smarttour-hyper/",
            summaryVi: "Cổng du lịch số cho đảo Hòn Sơn (Kiên Hải) kết hợp bản đồ trải nghiệm, thông tin điểm đến, đặt dịch vụ và trợ lý gợi ý lịch trình thông minh.",
            summaryEn: "Interactive digital tourism portal for Hon Son Island (Kien Hai), combining destination discovery, booking flows, and AI travel assistance.",
            summaryZh: "面向 Hon Son 岛的数字旅游门户，整合景点探索、服务预订与 AI 智能行程规划。"
        },
        {
            id: "project-03",
            index: "03",
            category: "ai",
            type: "AGRITECH · AI",
            typeEn: "AGRITECH · AI",
            typeZh: "农业科技 · AI",
            title: "Mekong Rice AI",
            image: "images/projects/mekong-rice-ai.jpg",
            description: "Cổng thông tin Agricultural AI và thẩm định đề xuất tài trợ cho các sáng kiến canh tác lúa thông minh vùng Đồng bằng sông Cửu Long.",
            descriptionEn: "Agricultural AI & grant proposal review portal supporting smart rice cultivation initiatives across the Mekong Delta.",
            descriptionZh: "服务湄公河三角洲智慧水稻种植的农业 AI 展示与项目资助评审门户。",
            tags: ["AgriTech", "AI", "Web Portal", "Mekong Delta"],
            url: "https://github.com/ndkhanhit/mekong-rice-ai-fund",
            demoUrl: "https://ndkhanhit.github.io/mekong-rice-ai-fund/",
            summaryVi: "Nền tảng trực quan hóa giải pháp AI nông nghiệp cho ngành lúa gạo ĐBSCL, hỗ trợ trình bày lộ trình kỹ thuật và đánh giá hồ sơ đề xuất tài trợ.",
            summaryEn: "Web portal presenting agricultural AI solutions for Mekong Delta rice farming alongside structured grant proposal evaluation workflows.",
            summaryZh: "可视化展示湄公河三角洲智慧水稻 AI 解决方案，并支持结构化资助方案评估流程。"
        },
        {
            id: "project-04",
            index: "04",
            category: "ai",
            type: "AGRITECH · CHUYỂN ĐỔI SỐ",
            typeEn: "AGRITECH · DIGITAL PLATFORM",
            typeZh: "农业科技 · 数字化平台",
            title: "MEGA CROP-COOP",
            image: "images/projects/mega-crop-coop.jpg",
            description: "Nền tảng số hóa nông nghiệp, dữ liệu không gian PostgreSQL/PostGIS và trợ lý ảo AI hỗ trợ vận hành hợp tác xã tại Tây Ninh.",
            descriptionEn: "Agricultural digital transformation platform combining PostgreSQL/PostGIS spatial data and an AI assistant for cooperatives in Tay Ninh.",
            descriptionZh: "结合 PostgreSQL/PostGIS 空间数据与 AI 助手的智慧农业数字化平台，助力西宁省农业合作社运营升级。",
            tags: ["AgriTech", "PostGIS", "AI Assistant", "Full-Stack"],
            url: "https://github.com/ndkhanhit/khanhnguyen-portfolio",
            linkLabelVi: "Hồ sơ dự án",
            linkLabelEn: "Case Study",
            linkLabelZh: "项目详情",
            localSummaryVi: `
                <h4>Tổng quan dự án MEGA CROP-COOP</h4>
                <p><strong>Phạm vi:</strong> Khảo sát, tư vấn kỹ thuật và triển khai nền tảng số hóa nông nghiệp cùng trợ lý AI phục vụ cộng đồng hợp tác xã tại Tây Ninh.</p>
                <h4>Kiến trúc hệ thống</h4>
                <p><code>Dữ liệu hợp tác xã &amp; vùng trồng → PostgreSQL / PostGIS → Trợ lý ảo AI → Dashboard vận hành &amp; Báo cáo thực địa</code></p>
                <h4>Điểm nổi bật</h4>
                <ul>
                    <li>Quản lý dữ liệu vùng trồng theo không gian địa lý kết hợp báo cáo vận hành trực quan.</li>
                    <li>Tích hợp trợ lý AI hỗ trợ tra cứu quy trình kỹ thuật và tư vấn canh tác nhanh tại thực địa.</li>
                </ul>
            `,
            localSummaryEn: `
                <h4>MEGA CROP-COOP Overview</h4>
                <p><strong>Scope:</strong> Field discovery, technical consulting, and deployment of a digital agriculture platform and AI assistant for cooperatives in Tay Ninh.</p>
                <h4>System Pipeline</h4>
                <p><code>Cooperative &amp; Crop Data → PostgreSQL / PostGIS → AI Assistant → Operations Dashboard &amp; Field Reporting</code></p>
                <h4>Highlights</h4>
                <ul>
                    <li>Spatial crop &amp; cooperative data management paired with actionable operations dashboards.</li>
                    <li>AI assistant for rapid agronomic knowledge lookup and cooperative workflow support.</li>
                </ul>
            `,
            localSummaryZh: `
                <h4>MEGA CROP-COOP 项目概述</h4>
                <p><strong>范围：</strong>面向越南西宁省农业合作社开展实地调研、技术咨询，并落地智慧农业数字化平台与 AI 助手。</p>
                <h4>系统架构</h4>
                <p><code>合作社与种植区数据 → PostgreSQL / PostGIS → AI 助手 → 运营仪表盘与实地报表</code></p>
                <h4>核心亮点</h4>
                <ul>
                    <li>融合空间地理数据管理与可视化运营看板，提升合作社协同效率。</li>
                    <li>内置 AI 助手，支持田间农技知识快速检索与决策辅助。</li>
                </ul>
            `
        },
        {
            id: "project-05",
            index: "05",
            category: "ai",
            type: "EDGE-AI · Y TẾ",
            typeEn: "EDGE-AI · HEALTHCARE",
            typeZh: "边缘 AI · 智慧医疗",
            title: "AI-BMT / ChronicCare AI",
            image: "images/projects/chroniccare-ai.jpg",
            description: "Hệ thống Chatbot Edge-AI kiểm soát an toàn hỗ trợ quản lý bệnh mạn tính tại Cà Mau (Đề tài cấp Tỉnh · Báo cáo quốc tế CV-S3 2026).",
            descriptionEn: "Safety-constrained Edge-AI chatbot & Hybrid GraphRAG framework for chronic care management in Ca Mau (Provincial R&D · CV-S3 2026).",
            descriptionZh: "面向金瓯省慢性病管理的安全受控边缘 AI 与混合 GraphRAG 问诊框架（省级科研课题 · CV-S3 2026 国际会议）。",
            tags: ["Edge AI", "Hybrid GraphRAG", "Local LLM", "CV-S3 2026"],
            url: "docs/Hai_chung_nhan_CV_S3_2026_A4.pdf",
            linkLabelVi: "Chứng nhận CV-S3",
            linkLabelEn: "CV-S3 Cert",
            linkLabelZh: "CV-S3 证书",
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
            `,
            localSummaryZh: `
                <h4>科研课题与 CV-S3 2026 论文概述</h4>
                <p><strong>角色：</strong>金瓯省省级科研项目 AI 聊天机器人子系统技术负责人（2026），以及 <strong>CV-S3 2026（Springer）</strong>国际会议论文第一作者。</p>
                <h4>系统架构</h4>
                <p><code>标准化医学知识库 → 混合 GraphRAG（PostgreSQL / pgvector / Neo4j）→ 本地边缘 AI 推理 → 安全护栏控制 → 基于循证医学的基层健康沟通</code></p>
                <h4>核心价值</h4>
                <ul>
                    <li>通过本地优先的边缘 AI 架构保护患者隐私数据安全。</li>
                    <li>基于循证医学知识约束生成内容，显著降低基层医疗场景中的模型幻觉风险。</li>
                </ul>
            `
        },
        {
            id: "project-06",
            index: "06",
            category: "web",
            type: "FULL-STACK · DOANH NGHIỆP",
            typeEn: "FULL-STACK · CORPORATE",
            typeZh: "全栈 · 企业门户",
            title: "An Tin Packaging & Corporate Web",
            image: "images/projects/antin-packaging.jpg",
            description: "Cổng thông tin giới thiệu sản phẩm & thương hiệu chuẩn SEO cho Bao bì Giấy An Tín, cùng chuỗi web doanh nghiệp LPK Group và Tran Gia.",
            descriptionEn: "Corporate product showcase & SEO web portal for An Tin Paper Packaging, alongside web portals delivered for LPK Group and Tran Gia Workshop.",
            descriptionZh: "为安信纸包装（An Tin Packaging）打造的 SEO 企业产品展示门户，及 LPK Group、Tran Gia 企业官网系列。",
            tags: ["HTML5", "CSS3", "Responsive", "SEO"],
            url: "https://github.com/ndkhanhit/antin-packaging-corporate-web",
            demoUrl: "https://ndkhanhit.github.io/antin-packaging-corporate-web/",
            summaryVi: "Thiết kế và triển khai trọn gói website doanh nghiệp, danh mục sản phẩm bao bì và trang sự kiện với tốc độ tải nhanh, tương thích di động và cấu trúc SEO chuẩn.",
            summaryEn: "End-to-end corporate web portals, product showcases, and event landing pages engineered for fast load speed, mobile responsiveness, and SEO.",
            summaryZh: "端到端打造企业官网、产品展示与活动页面，兼顾极速加载、移动端流畅体验与 SEO 规范。"
        }
    ],

    awards: [
        {
            index: "01",
            medal: "7+",
            tone: "gold",
            title: "Năm kinh nghiệm tại Endava Vietnam",
            titleEn: "Years of Engineering at Endava",
            titleZh: "Endava 越南 7+ 年工程经验",
            note: "03/2019 — Hiện tại · Full-Stack & AI Automation",
            noteEn: "Mar 2019 — Present · Full-Stack & AI Automation",
            noteZh: "2019年3月 — 至今 · 全栈开发与 AI 流程自动化"
        },
        {
            index: "02",
            medal: "AI",
            tone: "gold",
            title: "Gemini Certification",
            titleEn: "Gemini Certification",
            titleZh: "Google Gemini 官方认证",
            note: "Google · Cấp tháng 01/2025",
            noteEn: "Google · Issued Jan 2025",
            noteZh: "Google · 2025年1月获证"
        },
        {
            index: "03",
            medal: "PSM",
            tone: "silver",
            title: "Professional Scrum Master",
            titleEn: "Professional Scrum Master",
            titleZh: "Professional Scrum Master (PSM)",
            note: "Scrum.org · Cấp tháng 01/2022",
            noteEn: "Scrum.org · Issued Jan 2022",
            noteZh: "Scrum.org · 2022年1月获证"
        },
        {
            index: "04",
            medal: "ALC",
            tone: "silver",
            title: "Action Learning Coach Certification",
            titleEn: "Action Learning Coach Certification",
            titleZh: "行动学习教练认证 (WIAL)",
            note: "World Institute for Action Learning (WIAL) · 01/2024",
            noteEn: "World Institute for Action Learning (WIAL) · Jan 2024",
            noteZh: "国际行动学习协会 (WIAL) · 2024年1月"
        },
        {
            index: "05",
            medal: "GC",
            tone: "silver",
            title: "GiANT Champion Program",
            titleEn: "GiANT Champion Program",
            titleZh: "GiANT 领导力冠军项目认证",
            note: "GiANT Worldwide · Cấp tháng 01/2025",
            noteEn: "GiANT Worldwide · Issued Jan 2025",
            noteZh: "GiANT Worldwide · 2025年1月获证"
        }
    ],

    translations: {
        'brand.name': { vi: 'Nguyễn Duy Khánh', en: 'Nguyen Duy Khanh', zh: '阮维庆 · Khánh' },
        'nav.home': { vi: '00. Giới thiệu', en: '00. About', zh: '00. 简介' },
        'nav.pubs': { vi: '01. Nghiên cứu', en: '01. Research', zh: '01. 研究' },
        'nav.projects': { vi: '02. Dự án', en: '02. Projects', zh: '02. 项目' },
        'nav.activities': { vi: '03. Hành trình', en: '03. Career', zh: '03. 历程' },
        'nav.awards': { vi: '04. Chứng chỉ', en: '04. Credentials', zh: '04. 资质' },
        'nav.contact': { vi: '05. Liên hệ', en: '05. Connect', zh: '05. 联系' },
        'nav.tools': { vi: '🎓 Góc Sinh viên', en: '🎓 Student Hub', zh: '🎓 学生工具' },
        'nav.services': { vi: 'Dịch vụ', en: 'Services', zh: '合作服务' },

        'bento.eyebrow': { vi: '01 · Năng lực & Quy trình kỹ thuật', en: '01 · Capabilities & Engineering Pipeline', zh: '01 · 核心能力与工程体系' },
        'bento.title': { vi: 'Tư duy hệ thống. Triển khai thực chiến.', en: 'Systems Thinking. Production Delivery.', zh: '系统思维，实战落地。' },
        'bento.pipeKicker': { vi: 'QUY TRÌNH XÂY DỰNG HỆ THỐNG (5 BƯỚC)', en: 'END-TO-END SYSTEM PIPELINE (5 STAGES)', zh: '端到端系统工程流程（5阶段）' },

        'projects.fAll': { vi: 'Tất cả (6)', en: 'All (6)', zh: '全部 (6)' },
        'projects.fAi': { vi: 'AI & Nghiên cứu', en: 'AI & Research', zh: 'AI 与科研' },
        'projects.fWeb': { vi: 'Web & Doanh nghiệp', en: 'Web & Portals', zh: '企业与门户' },

        'srv.eyebrow': { vi: '05 · Dịch vụ & Hợp tác', en: '05 · Services & Collaboration', zh: '05 · 专业服务与合作' },
        'srv.title': { vi: 'Tôi có thể giúp gì cho doanh nghiệp & dự án của bạn?', en: 'How Can I Help Your Business & Team?', zh: '我能为您的企业与项目带来什么价值？' },
        'srv.subtitle': {
            vi: 'Kết hợp kỷ luật phần mềm doanh nghiệp từ Endava với tốc độ ứng dụng AI thực tế — tập trung vào kết quả đo lường được.',
            en: 'Combining enterprise engineering rigor from Endava with agile AI execution — focused on measurable operational outcomes.',
            zh: '融合 Endava 企业级工程规范与高效 AI 落地能力，专注可衡量的业务成果。'
        },
        'srv.s1.tag': { vi: '01 · AI AUTOMATION', en: '01 · AI AUTOMATION', zh: '01 · AI 流程自动化' },
        'srv.s1.title': { vi: 'Tự động hóa quy trình & AI Workflow', en: 'AI Workflow & Enterprise Automation', zh: 'AI 工作流与企业自动化' },
        'srv.s1.desc': {
            vi: 'Xây dựng pipeline tự động hóa tích hợp AI, Microsoft PowerApps, Power Automate, SharePoint & REST APIs giúp giảm thiểu thao tác thủ công và đồng bộ báo cáo thời gian thực.',
            en: 'Design AI-assisted automation pipelines with PowerApps, Power Automate, SharePoint & REST APIs to eliminate manual bottlenecks and streamline real-time reporting.',
            zh: '基于 PowerApps、Power Automate、SharePoint 与 REST APIs 打造 AI 自动化流程，消除人工瓶颈并实现实时数据协同。'
        },
        'srv.s2.tag': { vi: '02 · FULL-STACK WEB', en: '02 · FULL-STACK WEB', zh: '02 · 全栈网站与门户' },
        'srv.s2.title': { vi: 'Website Thương hiệu, EdTech & Smart Portal', en: 'Corporate Web, EdTech & Smart Portals', zh: '企业官网、教育科技与智慧门户' },
        'srv.s2.desc': {
            vi: 'Phát triển website doanh nghiệp, cổng du lịch thông minh, nền tảng học tập AI chuẩn SEO, đa ngôn ngữ, tối ưu mượt 60fps trên mọi thiết bị di động.',
            en: 'Build high-converting corporate websites, smart tourism portals, and AI learning platforms engineered for SEO, multilingual reach, and smooth 60fps mobile UX.',
            zh: '定制高转化企业官网、智慧旅游门户与 AI 学习平台，全面兼顾 SEO、多语言拓展与 60fps 移动端流畅体验。'
        },
        'srv.s3.tag': { vi: '03 · APPLIED AI R&D', en: '03 · APPLIED AI R&D', zh: '03 · 应用 AI 研发与咨询' },
        'srv.s3.title': { vi: 'Tư vấn & Nghiên cứu AI Ứng dụng', en: 'Applied AI Consulting & R&D', zh: '应用 AI 架构咨询与科研合作' },
        'srv.s3.desc': {
            vi: 'Tư vấn kiến trúc Edge-AI an toàn, Hybrid GraphRAG, Thị giác máy tính (YOLO11n), Web-GIS cho các dự án chuyển đổi số Y tế, Nông nghiệp và hợp tác nghiên cứu khoa học.',
            en: 'Architect safety-constrained Edge-AI, Hybrid GraphRAG, Computer Vision (YOLO11n), and Web-GIS solutions for healthcare, agriculture, and joint research.',
            zh: '提供安全受控边缘 AI、混合 GraphRAG、计算机视觉（YOLO11n）与 Web-GIS 架构咨询，赋能医疗与农业数字化转型。'
        },
        'srv.cta': { vi: 'Trao đổi qua Zalo ↗', en: 'Discuss via Zalo ↗', zh: '通过 Zalo 沟通 ↗' },
        'float.zalo': { vi: 'Nhắn Zalo', en: 'Chat Zalo', zh: 'Zalo 联系' },
        'float.email': { vi: 'Gửi Email', en: 'Send Email', zh: '发送邮件' },
        'float.top': { vi: 'Lên đầu trang', en: 'Back to top', zh: '返回顶部' },
        'hubBanner.badge': { vi: '🎓 DÀNH CHO SINH VIÊN · MIỄN PHÍ 100%', en: '🎓 FOR STUDENTS · 100% FREE', zh: '🎓 面向大学生 · 100% 免费' },
        'hubBanner.title': { vi: 'Góc Sinh viên & Bộ công cụ Học tập Thực chiến', en: 'Free Student Hub & Practical Career Toolkit', zh: '大学生实用学习与职业工具箱' },
        'hubBanner.desc': {
            vi: 'Tính điểm thi cuối kỳ & dự báo GPA ra trường, kiểm tra học bổng, checklist tốt nghiệp, trắc nghiệm định hướng nghề nghiệp, luyện tiếng Anh công sở có phát âm và chat trực tiếp với Google Gemini AI.',
            en: 'Calculate final exam targets & graduation GPA, check merit scholarships, track graduation requirements, take the 60s career quiz, practice workplace English with audio, and chat live with Google Gemini AI.',
            zh: '计算期末目标分与毕业 GPA、奖学金自测、自定义毕业清单、60秒职业测评、带语音职场英语及实时 Google Gemini AI 导师答疑。'
        },
        'hubBanner.cta': { vi: 'Mở Góc Sinh viên Ngay', en: 'Open Free Student Hub', zh: '立即打开学生工具箱' },

        'dock.home': { vi: 'Giới thiệu', en: 'About', zh: '简介' },
        'dock.pubs': { vi: 'Nghiên cứu', en: 'Research', zh: '研究' },
        'dock.projects': { vi: 'Dự án', en: 'Projects', zh: '项目' },
        'dock.activities': { vi: 'Hành trình', en: 'Career', zh: '历程' },
        'dock.student': { vi: 'Sinh viên', en: 'Students', zh: '学生工具' },
        'dock.contact': { vi: 'Liên hệ', en: 'Contact', zh: '联系' },

        'loader.status': {
            vi: 'NGUYỄN DUY KHÁNH · DUYKHANH.CV',
            en: 'NGUYEN DUY KHANH · DUYKHANH.CV',
            zh: '阮维庆 · DUYKHANH.CV'
        },
        'loader.sub': {
            vi: 'SOFTWARE ENGINEER @ ENDAVA · FULL-STACK · AI WORKFLOW AUTOMATION',
            en: 'SOFTWARE ENGINEER @ ENDAVA · FULL-STACK · AI WORKFLOW AUTOMATION',
            zh: 'ENDAVA 软件工程师 · 全栈开发 · AI 流程自动化'
        },

        // PROLOGUE — 3D ROAD INTRO
        'intro.title': {
            vi: 'Từ dữ liệu đời thực,<br>đến những <em>hệ thống AI hữu ích.</em>',
            en: 'From real-world data,<br>to useful <em>AI systems.</em>',
            zh: '源于真实世界数据，<br>成就<em>有价值的 AI 系统。</em>'
        },
        'hero.badge': {
            vi: 'Nguyễn Duy Khánh · Software Engineer @ Endava · 7+ năm',
            en: 'Nguyen Duy Khanh · Software Engineer @ Endava · 7+ yrs',
            zh: '阮维庆 · Endava 软件工程师 · 7+ 年经验'
        },
        'hero.status': {
            vi: 'Software Engineer @ Endava Vietnam · TP.HCM & ĐBSCL',
            en: 'Software Engineer @ Endava Vietnam · HCMC & Mekong Delta',
            zh: 'Endava 越南软件工程师 · 胡志明市 & 湄公河三角洲'
        },
        'hero.displayName': {
            vi: 'Nguyễn Duy Khánh',
            en: 'Nguyen Duy Khanh',
            zh: '阮维庆 · Khánh Nguyễn'
        },
        'hero.summary': {
            vi: 'Hơn 7 năm phát triển phần mềm doanh nghiệp tại Endava, chuyên sâu Full-Stack, AI Workflow Automation & Edge-AI ứng dụng cho y tế và nông nghiệp ĐBSCL.',
            en: '7+ years of enterprise software engineering at Endava — specializing in Full-Stack development, AI Workflow Automation, and applied Edge-AI for healthcare & agriculture.',
            zh: '深耕 Endava 企业级软件工程 7+ 年，专注全栈开发、AI 流程自动化，以及面向智慧医疗与农业的边缘 AI 应用研究。'
        },
        'hero.ctaProjects': {
            vi: 'Khám phá 6 Dự án Live',
            en: 'Explore 6 Live Projects',
            zh: '探索 6 个线上项目'
        },
        'hero.ctaStudent': {
            vi: 'Góc Sinh viên (GPA · Lộ trình · AI)',
            en: 'Student Hub (GPA · Roadmap · AI)',
            zh: '学生工具箱 (GPA · 路线 · AI)'
        },
        'hero.ctaContact': {
            vi: 'Liên hệ & Hợp tác',
            en: 'Connect & Collaborate',
            zh: '联系与合作'
        },
        'hero.loc': {
            vi: 'TP. Hồ Chí Minh · Việt Nam',
            en: 'Ho Chi Minh City · Vietnam',
            zh: '越南 · 胡志明市'
        },
        'hero.badge1': {
            vi: '7+ năm kỹ thuật phần mềm',
            en: '7+ yrs software engineering',
            zh: '7+ 年软件工程经验'
        },
        'hero.badge2': {
            vi: '2 công bố khoa học quốc tế',
            en: '2 international publications',
            zh: '2 篇国际会议论文'
        },
        'hero.badge3': {
            vi: 'AI & Scrum Certified',
            en: 'AI & Scrum Certified',
            zh: 'AI 与敏捷 Scrum 认证'
        },
        'metric.m1': { vi: 'Năm tại Endava', en: 'Years @ Endava', zh: 'Endava 年资' },
        'metric.m2': { vi: 'Mở rộng đội ngũ', en: 'Team Scaled', zh: '团队规模扩张' },
        'metric.m3': { vi: 'Bài báo CV-S3 2026', en: 'CV-S3 2026 Papers', zh: 'CV-S3 2026 论文' },
        'metric.m4': { vi: 'Dự án & Live Demo', en: 'Live Projects', zh: '线上项目演示' },
        'gallery.kicker': {
            vi: 'KHOẢNH KHẮC & HOẠT ĐỘNG THỰC TẾ · PERSONAL GALLERY',
            en: 'MOMENTS & FIELD HIGHLIGHTS · PERSONAL GALLERY',
            zh: '个人风采与实践瞬间 · PERSONAL GALLERY'
        },
        'gallery.g1.tag': { vi: 'Chân dung', en: 'Executive Portrait', zh: '职业形象' },
        'gallery.g1.title': { vi: 'Nguyễn Duy Khánh · #DK', en: 'Nguyen Duy Khanh · #DK', zh: '阮维庆 · #DK' },
        'gallery.g2.tag': { vi: 'Toàn cầu', en: 'Global Perspective', zh: '国际视野' },
        'gallery.g2.title': { vi: 'Kuala Lumpur, Malaysia', en: 'Kuala Lumpur, Malaysia', zh: '马来西亚 · 吉隆坡' },
        'gallery.g3.tag': { vi: 'Hội nghị Tech', en: 'Tech Summit', zh: '科技峰会' },
        'gallery.g3.title': { vi: 'Facebook Digital Youth Summit · Hà Nội', en: 'Facebook Digital Youth Summit · Hanoi', zh: 'Facebook 数字青年峰会 · 河内' },
        'gallery.g4.tag': { vi: 'Cộng đồng', en: 'Community Impact', zh: '社会公益' },
        'gallery.g4.title': { vi: 'Thiện nguyện cùng DEK / Endava', en: 'Volunteering with DEK / Endava', zh: 'DEK / Endava 公益志愿行动' },
        'gallery.g5.tag': { vi: 'Lãnh đạo trẻ', en: 'Youth Leadership', zh: '青年领袖' },
        'gallery.g5.title': { vi: 'Thủ lĩnh Thanh niên · ĐH An Giang', en: 'Youth Leadership · An Giang Univ.', zh: '安江大学 · 青年领袖团队' },
        'intro.scroll': { vi: 'CUỘN ĐỂ BẮT ĐẦU', en: 'SCROLL TO BEGIN', zh: '向下滑动探索' },
        'intro.skip': { vi: 'BỎ QUA ↓', en: 'SKIP ↓', zh: '跳过 ↓' },
        'intro.about.kicker': {
            vi: 'GIỚI THIỆU · ENDAVA VIETNAM',
            en: 'INTRODUCTION · ENDAVA VIETNAM',
            zh: '个人简介 · ENDAVA 越南'
        },
        'intro.s1.kicker': {
            vi: '7+ NĂM KỸ THUẬT PHẦN MỀM',
            en: '7+ YEARS IN SOFTWARE ENGINEERING',
            zh: '7+ 年企业级软件工程经验'
        },
        'intro.s1.title': {
            vi: 'Mỗi hệ thống triển khai<br>mở ra một <em>hướng đi rõ hơn.</em>',
            en: 'Every deployment reveals<br>a clearer <em>path forward.</em>',
            zh: '每一次系统落地，<br>都照亮更清晰的<em>前行方向。</em>'
        },
        'intro.s1.desc': {
            vi: 'Kết hợp nền tảng Full-Stack, tự động hóa quy trình bằng AI, kiểm thử tự động và dẫn dắt đội ngũ đa chức năng thành giá trị đo lường được.',
            en: 'Combining Full-Stack fundamentals, AI-assisted workflow automation, quality engineering, and cross-functional leadership into measurable impact.',
            zh: '融合全栈开发功底、AI 辅助流程自动化、质量工程与跨职能团队领导力，创造可衡量的业务与社会价值。'
        },
        'intro.s2.title': {
            vi: 'Kết nối nghiên cứu với thực tiễn.<br><em>Xây dựng hệ thống vì con người.</em>',
            en: 'Bridge research with practice.<br><em>Build systems that serve people.</em>',
            zh: '连接学术研究与工程实践，<br><em>构建以人为本的智能系统。</em>'
        },
        'intro.s5.title': {
            vi: 'Hệ thống tiếp theo bắt đầu<br>từ một <em>cuộc trò chuyện mới.</em>',
            en: 'The next system starts<br>with a <em>new conversation.</em>',
            zh: '下一个卓越系统，<br>始于一次<em>真诚对话。</em>'
        },
        'intro.s6.kicker': {
            vi: '01 · NGHIÊN CỨU & CÔNG BỐ',
            en: '01 · RESEARCH & PUBLICATIONS',
            zh: '01 · 学术研究与论文发表'
        },
        'intro.s6.title': {
            vi: 'AI có cơ sở.<br><em>Hệ thống lấy con người làm trung tâm.</em>',
            en: 'Grounded AI.<br><em>Human-centered systems.</em>',
            zh: '可信循证 AI，<br><em>以人为核心的系统架构。</em>'
        },
        'intro.chart.title': {
            vi: 'HỒI QUY TUYẾN TÍNH · BÌNH PHƯƠNG TỐI THIỂU',
            en: 'LINEAR REGRESSION · LEAST SQUARES',
            zh: '线性回归 · 最小二乘法'
        },
        'intro.chart.x': { vi: 'NỖ LỰC · x', en: 'EFFORT · x', zh: '持续投入 · x' },
        'intro.chart.y': { vi: 'y · TIẾN BỘ', en: 'y · GROWTH', zh: 'y · 复利成长' },
        'intro.chart.forecast': { vi: 'DỰ BÁO →', en: 'FORECAST →', zh: '趋势预测 →' },

        // CHAPTER 00 — HERO / ABOUT
        'hero.name': { vi: 'NGUYỄN DUY KHÁNH', en: 'NGUYEN DUY KHANH', zh: '阮维庆 · NGUYỄN DUY KHÁNH' },
        'hero.title': {
            vi: 'Software Engineer @ Endava | Full-Stack & AI Workflow Automation | Học viên ThS CNTT',
            en: 'Software Engineer @ Endava | Full-Stack & AI Workflow Automation | MSc IT Candidate',
            zh: 'Endava 软件工程师 | 全栈开发与 AI 流程自动化 | 信息技术硕士在读'
        },
        'hero.desc': {
            vi: 'Làm việc tại TP. Hồ Chí Minh & Đồng bằng sông Cửu Long — kết nối kinh nghiệm kỹ thuật doanh nghiệp tại Endava với nghiên cứu AI ứng dụng tại Đại học An Giang (ĐHQG-HCM).',
            en: 'Based in Ho Chi Minh City & the Mekong Delta — bridging enterprise engineering at Endava with applied AI research at An Giang University (VNU-HCM).',
            zh: '立足胡志明市与湄公河三角洲——将 Endava 企业级软件工程经验与安江大学（胡志明市国家大学）应用 AI 研究深度结合。'
        },
        'hero.btnProjects': { vi: 'Khám phá dự án', en: 'Explore Projects', zh: '探索精选项目' },
        'hero.btnContact': { vi: 'Liên hệ hợp tác', en: 'Connect With Me', zh: '联系与合作' },

        'about.title': { vi: 'Full-Stack & AI Automation', en: 'Full-Stack & AI Automation', zh: '全栈工程与 AI 自动化' },
        'about.lead': {
            vi: 'Công nghệ tạo ra giá trị bền vững khi phần mềm, quy trình AI, dữ liệu và con người vận hành như một <span class="editorial-serif">hệ thống liền mạch</span>.',
            en: 'Technology creates lasting impact when software, AI workflows, data, and people operate as one <span class="editorial-serif">cohesive system</span>.',
            zh: '当软件工程、AI 流程、数据与团队协作融为一体时，技术才能释放持久的<span class="editorial-serif">系统级价值</span>。'
        },
        'about.bio': {
            vi: 'Với hơn 7 năm kinh nghiệm tại Endava Việt Nam, tôi phát triển các pipeline tự động hóa tích hợp AI, giải pháp Microsoft Power Platform và ứng dụng Full-Stack (Python, TypeScript, Java, C#), đồng thời có kinh nghiệm mở rộng đội ngũ từ 4 lên 12 thành viên.',
            en: 'With 7+ years at Endava Vietnam, I build AI-assisted automation pipelines, Power Platform integrations, and Full-Stack web applications across Python, TypeScript, Java, and C# — while scaling teams from 4 to 12 engineers.',
            zh: '拥有 Endava 越南 7 年以上软件工程经验，专注于 AI 辅助自动化流水线、Microsoft Power Platform 集成以及 Python、TypeScript、Java、C# 全栈开发，并曾成功主导跨职能工程团队从 4 人扩展至 12 人。'
        },
        'about.edu.label': { vi: 'HÀNH TRÌNH HỌC TẬP', en: 'EDUCATION JOURNEY', zh: '教育背景' },
        'about.edu.title': { vi: 'Đào tạo & Nền tảng', en: 'Education & Foundations', zh: '学术基础与进修' },
        'about.edu2.time': { vi: '2015 — 2019', en: '2015 — 2019', zh: '2015 — 2019' },
        'about.edu2.title': {
            vi: 'Trường Đại học An Giang — ĐHQG-HCM',
            en: 'An Giang University — VNU-HCM',
            zh: '安江大学 — 胡志明市国家大学 (VNU-HCM)'
        },
        'about.edu2.desc': {
            vi: 'Cử nhân Công nghệ Thông tin (Chính quy)<br>Tốt nghiệp năm 2019',
            en: 'Bachelor of Information Technology (Full-time)<br>Graduated 2019',
            zh: '信息技术学士（全日制）<br>2019 年毕业'
        },
        'about.edu1.time': { vi: '2025 — 2027', en: '2025 — 2027', zh: '2025 — 2027' },
        'about.edu1.title': {
            vi: 'Trường Đại học An Giang — ĐHQG-HCM',
            en: 'An Giang University — VNU-HCM',
            zh: '安江大学 — 胡志明市国家大学 (VNU-HCM)'
        },
        'about.edu1.desc': {
            vi: 'Thạc sĩ Công nghệ Thông tin (Đang theo học)<br><strong class="accent-highlight">Hướng nghiên cứu: Edge-AI, Thị giác máy tính &amp; Web-GIS</strong>',
            en: 'Master of Information Technology (In Progress)<br><strong class="accent-highlight">Focus: Edge-AI, Computer Vision &amp; Web-GIS</strong>',
            zh: '信息技术硕士（在读）<br><strong class="accent-highlight">研究方向：边缘 AI、计算机视觉与 Web-GIS</strong>'
        },

        'skills.title': { vi: 'Năng lực kỹ thuật', en: 'Technical Capabilities', zh: '核心技术能力' },
        'skills.g1.title': { vi: 'Lập trình Full-Stack', en: 'Full-Stack Engineering', zh: '全栈软件工程' },
        'skills.g1.sub': { vi: 'Ngôn ngữ & Kiến trúc', en: 'Languages & Architecture', zh: '编程语言与架构' },
        'skills.g1.desc': {
            vi: 'Phát triển hệ thống Backend, Frontend và REST API ổn định với Python, TypeScript, Java, C#, C++ trên môi trường Linux, Git và CI/CD.',
            en: 'Building maintainable backend, frontend, and REST API systems with Python, TypeScript, Java, C#, C++, and Linux/Git/CI-CD.',
            zh: '熟练运用 Python、TypeScript、Java、C#、C++ 及 Linux/Git/CI-CD 构建高可维护性的前后端与 REST API 系统。'
        },
        'skills.g2.title': { vi: 'AI & Tự động hóa quy trình', en: 'AI & Workflow Automation', zh: 'AI 与流程自动化' },
        'skills.g2.sub': { vi: 'Pipeline AI & Power Platform', en: 'AI Pipelines & Power Platform', zh: 'AI 流水线与 Power Platform' },
        'skills.g2.desc': {
            vi: 'Xây dựng pipeline tự động hóa tích hợp AI, Edge-AI, Hybrid GraphRAG, YOLO11n cùng hệ sinh thái PowerApps, Power Automate và Microsoft 365.',
            en: 'Designing AI-assisted pipelines, Edge-AI, Hybrid GraphRAG, YOLO11n, PowerApps, Power Automate, and Microsoft 365/SharePoint integrations.',
            zh: '设计并部署 AI 自动化流水线、边缘 AI、混合 GraphRAG、YOLO11n，以及 PowerApps、Power Automate 与 Microsoft 365 集成方案。'
        },
        'skills.g3.title': { vi: 'Kiểm thử, Vận hành & Lãnh đạo', en: 'Quality, Delivery & Leadership', zh: '质量工程、交付与领导力' },
        'skills.g3.sub': { vi: 'QA · Scrum · Mở rộng đội ngũ', en: 'QA · Scrum · Team Scaling', zh: '自动化测试 · 敏捷 · 团队管理' },
        'skills.g3.desc': {
            vi: 'Kiểm thử tự động (JCAT/E2E), Argo Workflow, Jira, thực hành Scrum Master chuyên nghiệp, xây dựng onboarding và điều phối liên chức năng.',
            en: 'Test automation (JCAT/E2E), Argo Workflow, Jira, Professional Scrum Master practices, structured onboarding, and stakeholder alignment.',
            zh: '擅长自动化测试（JCAT/E2E）、Argo Workflow、Jira、Scrum Master 敏捷实践、体系化入职培养及跨部门协作。'
        },

        // CHAPTER 01 — RESEARCH / PUBLICATIONS
        'pub.eyebrow': { vi: '01 · Nghiên cứu & Công bố', en: '01 · Research & Publications', zh: '01 · 学术研究与论文' },
        'pub.title': { vi: 'Công Bố Khoa Học & Nghiên Cứu Ứng Dụng', en: 'Scientific Publications & Applied R&D', zh: '国际论文发表与应用科研' },
        'pub.subtitle': {
            vi: 'Edge-AI kiểm soát an toàn cho chăm sóc sức khỏe ban đầu và hệ thống Web-GIS kết hợp YOLO11n có chuyên gia thẩm định cho nông nghiệp bền vững.',
            en: 'Safety-constrained Edge-AI for smart primary care and expert-validated Web-GIS + YOLO11n intelligence for sustainable agriculture.',
            zh: '聚焦基层智慧医疗中的安全受控边缘 AI，以及面向可持续农业的专家验证 Web-GIS + YOLO11n 病虫害监测框架。'
        },
        'pub.p1.role': { vi: 'Tác giả chính (First Author)', en: 'First Author & Presenter', zh: '第一作者兼报告人' },
        'pub.p1.status': { vi: 'Đã báo cáo · 09/2026', en: 'Presented · Sep 2026', zh: '已发表报告 · 2026年9月' },
        'pub.p1.venue': {
            vi: 'CV-S3 2026 · Hội nghị Quốc tế Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24/09/2026)',
            en: 'CV-S3 2026 · International Conference on Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24 Sep 2026)',
            zh: 'CV-S3 2026 · 智慧可持续系统计算机视觉国际会议（MAHE 迪拜 & 越南同奈科技大学 · Springer · 2026年9月23-24日）'
        },
        'pub.p2.role': { vi: 'Đồng tác giả · Web-GIS & YOLO11n', en: 'Co-Author · Web-GIS & YOLO11n', zh: '共同作者 · Web-GIS 与 YOLO11n' },
        'pub.p2.status': { vi: 'Đã báo cáo · 09/2026', en: 'Presented · Sep 2026', zh: '已发表报告 · 2026年9月' },
        'pub.p2.venue': {
            vi: 'CV-S3 2026 · Hội nghị Quốc tế Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24/09/2026)',
            en: 'CV-S3 2026 · International Conference on Computer Vision for Smart Sustainable Systems (MAHE Dubai & DNTU · Springer · 23–24 Sep 2026)',
            zh: 'CV-S3 2026 · 智慧可持续系统计算机视觉国际会议（MAHE 迪拜 & 越南同奈科技大学 · Springer · 2026年9月23-24日）'
        },
        'pub.authorsLabel': { vi: 'Tác giả:', en: 'Authors:', zh: '作者：' },
        'pub.certBtn': { vi: 'Xem chứng nhận CV-S3 2026 (PDF) ↗', en: 'View CV-S3 2026 Certificate (PDF) ↗', zh: '查看 CV-S3 2026 证书 (PDF) ↗' },
        'pub.wip.status': { vi: 'Đề tài cấp Tỉnh · Đang thực hiện (2026)', en: 'Provincial R&D · In Progress (2026)', zh: '省级科研项目 · 进行中 (2026)' },
        'pub.wip.title': {
            vi: 'Đề tài cấp Tỉnh Cà Mau — Hệ thống Chatbot AI hỗ trợ quản lý bệnh mạn tính',
            en: 'Ca Mau Provincial AI Project — Chronic Disease Management Chatbot',
            zh: '金瓯省省级 AI 科研项目 — 慢性病管理智能问诊系统'
        },
        'pub.wip.progress': {
            vi: 'Vai trò: Trưởng nhóm / Điều phối kỹ thuật phân hệ Chatbot AI',
            en: 'Role: Technical Lead & Coordinator (AI Chatbot Subsystem)',
            zh: '角色：AI 聊天机器人子系统技术负责人 / 协调人'
        },
        'pub.wip.desc': {
            vi: 'Trực tiếp điều phối kiến trúc kỹ thuật và thử nghiệm thực địa phân hệ Chatbot Edge-AI hỗ trợ chăm sóc sức khỏe ban đầu tại Cà Mau, đồng thời hoàn thiện các bản thảo tạp chí quốc tế và luận văn Thạc sĩ CNTT.',
            en: 'Leading technical architecture and field evaluation of a safety-constrained Edge-AI chatbot for primary healthcare in Ca Mau, while finalizing follow-up journal manuscripts and MSc IT thesis research at An Giang University.',
            zh: '负责金瓯省基层慢性病边缘 AI 聊天机器人的系统架构与实地验证，并同步推进后续国际期刊论文与安江大学硕士学位论文研究。'
        },
        'pub.wip.jour': { vi: 'Đề tài cấp Tỉnh: AI Y tế Cà Mau (2026)', en: 'Provincial R&D: Ca Mau Healthcare AI (2026)', zh: '省级课题：金瓯智慧医疗 AI (2026)' },
        'pub.wip.conf': { vi: 'Luận văn ThS: ĐH An Giang (2025–2027)', en: 'MSc Thesis: An Giang University (2025–2027)', zh: '硕士论文：安江大学 (2025–2027)' },

        // CHAPTER 02 — PROJECTS
        'projects.eyebrow': { vi: '02 · Dự án', en: '02 · Projects', zh: '02 · 精选项目' },
        'projects.title': { vi: 'Dự án tiêu biểu & Demo trực tuyến', en: 'Featured Systems & Live Demos', zh: '代表项目与在线演示' },
        'projects.moreLabel': { vi: 'Thêm Demo & Kho mã nguồn:', en: 'More Live Demos & Archives:', zh: '更多在线演示与开源仓库：' },

        // CHAPTER 03 — CAREER MILESTONES
        'act.eyebrow': { vi: '03 · Hành trình nghề nghiệp & Học thuật', en: '03 · Career & Academic Journey', zh: '03 · 职业与学术历程' },
        'act.title': { vi: 'Các cột mốc trọng tâm', en: 'Milestones Over Time', zh: '关键成长里程碑' },
        'act.subtitle': {
            vi: 'Gần 8 năm kỹ thuật phần mềm doanh nghiệp tại Endava, dẫn dắt đội ngũ và nghiên cứu AI ứng dụng.',
            en: 'Nearly 8 years of enterprise software engineering at Endava, team leadership, and applied AI research.',
            zh: '在 Endava 深耕近 8 年企业级软件工程，兼具团队扩张管理与前沿应用 AI 研究经历。'
        },

        'act.endava.time': { vi: '01/2024 — Hiện tại · 3 năm', en: 'Jan 2024 — Present · 3 yrs', zh: '2024年1月 — 至今 · 3年' },
        'act.endava.status': { vi: 'Đang đảm nhiệm', en: 'Current Role', zh: '当前职位' },
        'act.endava.title': { vi: 'Endava Việt Nam', en: 'Endava Vietnam', zh: 'Endava 越南' },
        'act.endava.role': {
            vi: '<strong>Software Engineer</strong> &middot; AI &amp; Automation Workflow Developer',
            en: '<strong>Software Engineer</strong> &middot; AI &amp; Automation Workflow Developer',
            zh: '<strong>软件工程师</strong> &middot; AI 与自动化工作流开发工程师'
        },
        'act.endava.desc': {
            vi: 'Thiết kế, xây dựng và vận hành các quy trình tự động hóa tích hợp AI đầu-cuối cho quản lý thông báo, theo dõi năng suất và phân phối thông tin thời gian thực bằng PowerApps, Power Automate, REST APIs, Microsoft 365, SharePoint, Python và TypeScript.',
            en: 'Design, build, and maintain end-to-end AI-assisted automation workflows for notification management, productivity tracking, and real-time operational visibility using PowerApps, Power Automate, REST APIs, Microsoft 365, SharePoint, Python, and TypeScript.',
            zh: '使用 PowerApps、Power Automate、REST APIs、Microsoft 365、SharePoint、Python 和 TypeScript 设计并维护端到端 AI 辅助自动化工作流，显著提升通知管理、效能追踪与实时协同效率。'
        },
        'act.endava.spotlightTitle': { vi: 'Hơn 7 năm gắn bó tại Endava (Từ 03/2019)', en: '7+ Years at Endava (Since Mar 2019)', zh: '深耕 Endava 7+ 年（自 2019年3月起）' },
        'act.endava.spotlightDesc': {
            vi: 'Khởi đầu từ vị trí Software Developer & Automation Test Engineer cho các dự án Radio Software (2019–2022) — tham gia SST Refactor và TX Modularization với Java, JCAT, C++, Linux, Git, Gerrit và CI/CD.',
            en: 'Started as Software Developer & Automation Test Engineer on Radio Software Projects (2019–2022) — contributing to SST Refactor and TX Modularization with Java, JCAT, C++, Linux, Git, Gerrit, and CI/CD.',
            zh: '2019–2022 年担任无线电软件项目开发与自动化测试工程师，核心参与 SST 重构与 TX 模块化，技术栈覆盖 Java、JCAT、C++、Linux、Git、Gerrit 及 CI/CD。'
        },

        'act.lma.time': { vi: '12/2022 — 01/2024 · 1 năm 2 tháng', en: 'Dec 2022 — Jan 2024 · 1 yr 2 mos', zh: '2022年12月 — 2024年1月 · 1年2个月' },
        'act.lma.status': { vi: 'Cột mốc lãnh đạo', en: 'Leadership Milestone', zh: '团队管理里程碑' },
        'act.lma.title': { vi: 'Line Manager Apprentice', en: 'Line Manager Apprentice', zh: '见习直线经理 (Line Manager Apprentice)' },
        'act.lma.role': {
            vi: '<strong>Dự án Seeing Machines</strong> &middot; Endava Việt Nam',
            en: '<strong>Seeing Machines Project</strong> &middot; Endava Vietnam',
            zh: '<strong>Seeing Machines 项目</strong> &middot; Endava 越南'
        },
        'act.lma.spotlightTitle': { vi: 'Mở rộng đội ngũ liên chức năng từ 4 → 12 kỹ sư', en: 'Scaled cross-functional teams from 4 → 12 engineers', zh: '主导跨职能工程团队从 4 人扩展至 12 人' },
        'act.lma.lead': { vi: 'Nhóm Gen3 & Data Annotation', en: 'Gen3 & Data Annotation', zh: 'Gen3 与数据标注团队' },
        'act.lma.noteKicker': { vi: 'Dấu ấn điều phối chính:', en: 'Key Leadership Highlights:', zh: '核心管理成果：' },
        'act.lma.b1': {
            vi: 'Xây dựng và triển khai quy trình onboarding bài bản khi mở rộng từ <strong>4 lên 12 thành viên</strong>, đảm bảo tiến độ bàn giao xuyên suốt các chu kỳ release.',
            en: 'Planned and executed structured onboarding while scaling from <strong>4 to 12 members</strong> with minimal delivery disruption across release cycles.',
            zh: '在团队规模从 <strong>4 人增长至 12 人</strong>期间建立体系化入职培养流程，确保各版本周期平稳高质量交付。'
        },
        'act.lma.b2': {
            vi: 'Tổng hợp số liệu hiệu suất đa nguồn thành báo cáo quản trị và làm đầu mối trao đổi trực tiếp giữa nhóm kỹ thuật với ban lãnh đạo qua <strong>Jira, Slack, Teams, Planner</strong>.',
            en: 'Consolidated multi-source delivery metrics into executive reports and served as the primary communication bridge using <strong>Jira, Slack, Teams, Planner, and Excel</strong>.',
            zh: '整合多源交付数据形成管理决策报表，并依托 <strong>Jira、Slack、Teams、Planner</strong> 担任工程团队与管理层的核心沟通桥梁。'
        },

        'act.msc.time': { vi: '2025 — 2027', en: '2025 — 2027', zh: '2025 — 2027' },
        'act.msc.title': { vi: 'Thạc sĩ Công nghệ Thông tin', en: 'Master of Information Technology', zh: '信息技术硕士 (MSc IT)' },
        'act.msc.badge': { vi: 'Đang theo học', en: 'In Progress', zh: '在读' },
        'act.msc.role': {
            vi: 'Trường Đại học An Giang — ĐHQG-HCM (Cử nhân CNTT 2019)',
            en: 'An Giang University — VNU-HCM (BSc IT, Class of 2019)',
            zh: '安江大学 — 胡志明市国家大学（2019届信息技术学士）'
        },
        'act.msc.content': {
            vi: 'Nghiên cứu sau đại học về Edge-AI, Thị giác máy tính và Web-GIS, kết nối trực tiếp phương pháp học thuật với các bài toán y tế và nông nghiệp thực tế tại Đồng bằng sông Cửu Long.',
            en: 'Pursuing graduate research in Edge-AI, Computer Vision, and Web-GIS while actively bridging academic methods with local healthcare and agricultural deployments in the Mekong Delta.',
            zh: '攻读边缘 AI、计算机视觉与 Web-GIS 方向研究生，致力于将前沿学术方法落地于湄公河三角洲基层医疗与智慧农业场景。'
        },
        'act.msc.note': {
            vi: '<strong class="note-kicker">Hợp tác nghiên cứu:</strong> Đồng hành cùng <strong>PGS.TS Đoàn Thanh Nghị &amp; Tôn Thiện Tâm</strong>, báo cáo 2 công trình khoa học tại hội nghị quốc tế <strong>CV-S3 2026 (Springer)</strong>.',
            en: '<strong class="note-kicker">Academic Collaboration:</strong> Co-authoring international research with <strong>Assoc. Prof. Dr. Doan Thanh Nghi &amp; Ton Thien Tam</strong>, presenting two papers at <strong>CV-S3 2026 (Springer)</strong>.',
            zh: '<strong class="note-kicker">学术合作：</strong>与 <strong>Đoàn Thanh Nghị 副教授及 Tôn Thiện Tâm</strong> 合作研究，在 <strong>CV-S3 2026（Springer）</strong>国际会议发表并报告 2 篇论文。'
        },

        // CHAPTER 04 — CERTIFICATIONS, ACHIEVEMENTS & PRESS
        'awards.eyebrow': { vi: '04 · Chứng chỉ & Báo chí', en: '04 · Credentials & Media', zh: '04 · 专业认证与媒体报道' },
        'awards.title': { vi: 'Chứng chỉ chuyên môn & Dấu ấn báo chí', en: 'Certifications & Recognition', zh: '专业资质与媒体认可' },
        'awards.subtitle': {
            vi: 'Các chứng chỉ quốc tế về AI, quản trị Agile/Scrum và huấn luyện lãnh đạo, cùng những câu chuyện cộng đồng được ghi nhận trên báo chí.',
            en: 'Verified industry certifications in AI, Scrum delivery, and leadership coaching — alongside community stories featured in national and local press.',
            zh: '涵盖 AI、敏捷 Scrum 与行动学习教练的国际专业认证，以及获越南主流与地方媒体报道的公益故事。'
        },
        'press.kicker': { vi: 'BÁO CHÍ, TRUYỀN THÔNG & HỒ SƠ CÁ NHÂN', en: 'PRESS, MEDIA & PROFILE DOSSIER', zh: '媒体报道与个人档案' },
        'press.p1.source': { vi: 'Báo Thanh Niên · Trong mắt tôi', en: 'Thanh Nien Newspaper', zh: '越南《青年报》专题报道' },
        'press.p1.title': { vi: '"Cõng bạn đến trường"', en: '"Carrying a Classmate to School"', zh: '《背着同学去上学》' },
        'press.p1.desc': {
            vi: 'Câu chuyện đồng hành, cõng người bạn khuyết tật đến giảng đường mỗi ngày tại Đại học An Giang.',
            en: 'Featured for carrying a classmate with a disability to lecture halls at An Giang University.',
            zh: '记录在安江大学求学期间坚持背负残障同学前往教室上课的温暖公益故事。'
        },
        'press.p2.source': { vi: 'Báo An Giang', en: 'An Giang Newspaper', zh: '《安江报》' },
        'press.p2.title': { vi: 'Thanh niên tình nguyện thời kỹ thuật số', en: 'Digital-Era Youth Volunteering', zh: '数字时代的青年志愿者' },
        'press.p2.desc': {
            vi: 'Ghi nhận hoạt động thanh niên tình nguyện và ứng dụng công nghệ số vì cộng đồng.',
            en: 'Highlighting digital-era youth volunteering and community technology initiatives.',
            zh: '报道数字时代青年志愿服务与科技赋能社区的实践行动。'
        },
        'press.p3.source': { vi: 'Báo An Giang', en: 'An Giang Newspaper', zh: '《安江报》' },
        'press.p3.title': { vi: 'Sinh viên làm thêm', en: 'Balancing University & Early Work', zh: '大学生兼职与成长' },
        'press.p3.desc': {
            vi: 'Chia sẻ trải nghiệm cân bằng giữa học tập đại học và rèn luyện kỹ năng nghề nghiệp sớm.',
            en: 'Sharing practical perspectives on balancing university study and early tech career experience.',
            zh: '分享兼顾大学学业与早期职业技能历练的真实心得。'
        },
        'press.p4.source': { vi: 'Google Drive · Hồ sơ', en: 'Google Drive · Dossier', zh: 'Google Drive · 个人档案' },
        'press.p4.title': { vi: 'Hồ sơ giới thiệu & Câu chuyện cá nhân', en: 'Personal Profile & Introduction Dossier', zh: '个人简介与履历档案' },
        'press.p4.desc': {
            vi: 'Tài liệu giới thiệu tổng quan về hành trình nghề nghiệp, dự án và hoạt động xã hội.',
            en: 'Comprehensive profile document covering career milestones, projects, and community stories.',
            zh: '全面汇总职业里程碑、核心项目成果与社会公益经历的正式文档。'
        },

        // CHAPTER 05 — CONTACT
        'contact.eyebrow': { vi: '05 · Kết nối', en: '05 · Connect', zh: '05 · 联系合作' },
        'contact.statement': {
            vi: 'LET\'S BUILD <span class="editorial-serif">Something</span> MEANINGFUL.',
            en: 'LET\'S BUILD <span class="editorial-serif">Something</span> MEANINGFUL.',
            zh: '携手共创 <span class="editorial-serif">有意义的</span> 科技价值。'
        },
        'contact.title': {
            vi: 'Cùng xây những <em class="accent-highlight not-italic">hệ thống thực sự có ích.</em>',
            en: 'Let\'s build <em class="accent-highlight not-italic">useful systems together.</em>',
            zh: '一起打造<em class="accent-highlight not-italic">真正实用的智能系统。</em>'
        },
        'contact.desc': {
            vi: 'Luôn sẵn sàng kết nối và trao đổi về Full-Stack, AI Workflow Automation, nghiên cứu ứng dụng và cơ hội hợp tác công nghệ.',
            en: 'Always open to connecting with fellow engineers, AI builders, researchers, and technology leaders.',
            zh: '欢迎随时就全栈开发、AI 流程自动化、应用科研与技术合作展开交流。'
        },
        'contact.facebookName': { vi: 'Nguyễn Duy Khánh', en: 'Nguyễn Duy Khánh', zh: '阮维庆 · Nguyễn Duy Khánh' },
        'contact.copyEmail': { vi: 'Sao chép Email', en: 'Copy Email', zh: '复制邮箱' },
        'contact.copied': { vi: 'Đã sao chép!', en: 'Copied!', zh: '已复制！' },

        // FOOTER
        'footer.tagline': {
            vi: 'Full-Stack & AI Workflow Automation · duykhanh.cv',
            en: 'Full-Stack & AI Workflow Automation · duykhanh.cv',
            zh: '全栈开发与 AI 流程自动化 · duykhanh.cv'
        },
        'footer.desc': {
            vi: 'TP. Hồ Chí Minh & Đồng bằng sông Cửu Long.',
            en: 'Ho Chi Minh City & Mekong Delta, Vietnam.',
            zh: '越南胡志明市 & 湄公河三角洲。'
        },
        'footer.backTop': { vi: 'VỀ ĐẦU TRANG ↑', en: 'RETURN TO ORIGIN ↑', zh: '返回顶部 ↑' }
    }
};
