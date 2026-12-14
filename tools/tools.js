/**
 * ============================================================================
 * DUYKHANH.CV/TOOLS — FREE PERSONAL STUDENT HUB (VI [Default] / EN / ZH)
 * - Neutral personal project (no university branding)
 * - Includes "Others" / custom inputs across Career Quiz, Checklist & Feedback
 * - Context-aware Smart Mentor + Optional DeepSeek / OpenRouter Free API
 * ============================================================================
 */
(function () {
    // Cloudflare Worker Proxy (Gemini 2.5 Flash Free Tier — API key securely hidden in Worker Secret)
    const WORKER_PROXY_URL = 'https://duykhanh-student-ai.nthinh1510.workers.dev';

    const I18N = {
        'nav.back': { vi: '← duykhanh.cv', en: '← duykhanh.cv', zh: '← duykhanh.cv' },
        'nav.hub': { vi: 'Góc Sinh viên', en: 'Student Hub', zh: '学生工具箱' },
        'hero.badge': {
            vi: '100% MIỄN PHÍ · DỰ ÁN CỘNG ĐỒNG CÁ NHÂN · KHÔNG CẦN ĐĂNG NHẬP',
            en: '100% FREE · PERSONAL COMMUNITY PROJECT · NO SIGN-UP',
            zh: '100% 免费 · 个人公益工具箱 · 无需登录'
        },
        'hero.title': {
            vi: 'Góc Sinh viên &amp; <em>Bộ công cụ Thực chiến</em>',
            en: 'Student Hub &amp; <em>Practical Study Tools</em>',
            zh: '学生成长中心与 <em>实用工具箱</em>'
        },
        'hero.desc': {
            vi: 'Bộ công cụ miễn phí do Nguyễn Duy Khánh phát triển giúp sinh viên đại học tính điểm thi cuối kỳ, dự báo GPA & học bổng, theo dõi checklist ra trường, định hướng nghề nghiệp và luyện tiếng Anh đi làm thực tế.',
            en: 'Free personal toolkit built by Nguyen Duy Khanh helping university students calculate final exam targets, forecast graduation GPA & scholarships, customize graduation checklists, explore career roadmaps, and practice workplace English.',
            zh: '由阮维庆个人打造的免费工具箱，助力大学生计算期末目标分、预测 GPA 与奖学金、自定义毕业清单、规划职业路线并练习实战职场英语。'
        },
        'tab.gpa': { vi: 'GPA & Điểm thi', en: 'GPA & Exams', zh: 'GPA 与期末分' },
        'tab.agu': { vi: 'Học bổng & Ra trường', en: 'Scholarship & Grad', zh: '奖学金与毕业' },
        'tab.career': { vi: 'Nghề & Lộ trình', en: 'Career Roadmap', zh: '职业方向与路线' },
        'tab.english': { vi: 'Tiếng Anh Đi làm', en: 'Work English', zh: '职场与面试英语' },
        'tab.chat': { vi: 'Trợ lý AI Sinh viên', en: 'AI Student Mentor', zh: 'AI 学生导师' },

        'gpa.kicker': { vi: '01 · DỰ BÁO XẾP LOẠI TỐT NGHIỆP (HỆ 4.0)', en: '01 · GRADUATION GPA FORECAST (4.0 SCALE)', zh: '01 · 毕业绩点与学位等级预测（4.0制）' },
        'gpa.title': { vi: 'Tính GPA & Mục tiêu các kỳ còn lại', en: 'GPA Calculator & Remaining Semesters Target', zh: '计算 GPA 与剩余学期目标' },
        'gpa.currentLabel': { vi: 'GPA tích lũy hiện tại (hệ 4.0)', en: 'Current Cumulative GPA (0–4.0)', zh: '当前累计 GPA（4.0制）' },
        'gpa.doneCreditsLabel': { vi: 'Số tín chỉ đã tích lũy', en: 'Completed Credits', zh: '已修学分' },
        'gpa.totalCreditsLabel': { vi: 'Tổng tín chỉ toàn khóa', en: 'Total Program Credits', zh: '总需修学分' },
        'gpa.targetLabel': { vi: 'Mục tiêu xếp loại tốt nghiệp', en: 'Target Graduation Rank', zh: '目标毕业等级' },
        'gpa.rank.xs': { vi: 'Xuất sắc (≥ 3.60)', en: 'Excellent (≥ 3.60)', zh: '优秀 (≥ 3.60)' },
        'gpa.rank.gioi': { vi: 'Giỏi (≥ 3.20)', en: 'Very Good (≥ 3.20)', zh: '优良 (≥ 3.20)' },
        'gpa.rank.kha': { vi: 'Khá (≥ 2.50)', en: 'Good (≥ 2.50)', zh: '良好 (≥ 2.50)' },
        'gpa.rank.tb': { vi: 'Trung bình (≥ 2.00)', en: 'Average (≥ 2.00)', zh: '及格 (≥ 2.00)' },
        'gpa.simTitle': { vi: 'MÔ PHỎNG THÊM MÔN HỌC KỲ TỚI (TÙY CHỌN)', en: 'SIMULATE UPCOMING COURSES (OPTIONAL)', zh: '模拟下学期课程（可选）' },
        'gpa.addCourse': { vi: '+ Thêm môn', en: '+ Add Course', zh: '+ 添加课程' },
        'gpa.resultKicker': { vi: 'KẾT QUẢ PHÂN TÍCH & DỰ BÁO', en: 'LIVE ANALYSIS & FORECAST', zh: '实时分析与预测结果' },
        'gpa.projectedLabel': { vi: 'GPA dự kiến', en: 'Projected GPA', zh: '预计 GPA' },
        'gpa.copyBtn': { vi: 'Sao chép kết quả & chia sẻ', en: 'Copy & Share Result', zh: '复制结果并分享' },
        'gpa.resetBtn': { vi: 'Đặt lại', en: 'Reset', zh: '重置' },

        'exam.kicker': { vi: 'MÙA THI ĐẠI HỌC · TÍNH ĐIỂM THI CUỐI KỲ CẦN ĐẠT', en: 'EXAM SEASON · FINAL EXAM TARGET CALCULATOR', zh: '期末季 · 期末考试目标分计算器' },
        'exam.title': { vi: 'Cần bao nhiêu điểm cuối kỳ để Qua môn / Đạt B / Đạt A?', en: 'What Final Exam Score Do You Need to Pass / Get B / Get A?', zh: '期末考多少分才能及格 / 拿 B / 拿 A？' },
        'exam.midScore': { vi: 'Điểm quá trình / giữa kỳ (hệ 10)', en: 'Midterm / Process Score (0–10)', zh: '平时 / 期中成绩（10分制）' },
        'exam.weight': { vi: 'Tỷ lệ Quá trình / Cuối kỳ', en: 'Process / Final Weight Split', zh: '平时 / 期末权重比例' },

        'schol.kicker': { vi: 'XÉT HỌC BỔNG KHUYẾN KHÍCH HỌC TẬP (THAM KHẢO CHUẨN ĐH)', en: 'MERIT SCHOLARSHIP QUICK CHECKER', zh: '大学励志奖学金条件自测' },
        'schol.title': { vi: 'Kiểm tra nhanh điều kiện Học bổng học kỳ', en: 'Check Semester Scholarship Eligibility', zh: '快速检测本学期奖学金资格' },
        'schol.credits': { vi: 'Số tín chỉ học kỳ này', en: 'Credits This Semester', zh: '本学期修读学分' },
        'schol.gpa10': { vi: 'ĐTB học kỳ (hệ 10)', en: 'Semester Avg (0–10)', zh: '本学期平均分（10分制）' },
        'schol.drl': { vi: 'Điểm rèn luyện (DRL)', en: 'Training Score (0–100)', zh: '综合素质/德育分（100分制）' },
        'schol.fail': { vi: 'Có môn dưới 5.0 / thi lại / kỷ luật?', en: 'Any Course < 5.0 or Retake?', zh: '是否有课程低于 5.0 或补考？' },
        'schol.no': { vi: 'Không (Tất cả ≥ 5.0 lần đầu)', en: 'No (All ≥ 5.0 first attempt)', zh: '无（全部首次 ≥ 5.0）' },
        'schol.yes': { vi: 'Có môn < 5.0 hoặc kỷ luật', en: 'Yes (Course < 5.0 or disciplinary)', zh: '有低于 5.0 或违纪' },
        'schol.note': {
            vi: '* Tham chiếu khung phổ biến tại các trường ĐH công lập (≥ 15 TC, ĐTB ≥ 7.0, DRL ≥ 70, không môn dưới trung bình). Luôn đối chiếu thêm quy định riêng của trường bạn từng học kỳ.',
            en: '* Based on standard university merit scholarship rules (≥ 15 credits, Avg ≥ 7.0, Training ≥ 70, no failed courses). Always verify with your university each semester.',
            zh: '* 参考高校常规奖学金标准（≥15学分、均分≥7.0、德育分≥70且无挂科），最终以各校当学期通知为准。'
        },
        'check.kicker': { vi: 'CHECKLIST CHUẨN BỊ RA TRƯỜNG (TỰ LƯU & TÙY CHỈNH)', en: 'GRADUATION READINESS CHECKLIST (CUSTOMIZABLE)', zh: '毕业条件自查清单（可自定义保存）' },
        'check.title': { vi: 'Kiểm tra điều kiện xét Tốt nghiệp', en: 'Track Graduation Requirements', zh: '毕业资格进度追踪' },
        'check.progress': { vi: 'Tiến độ sẵn sàng ra trường', en: 'Graduation Readiness', zh: '毕业准备进度' },
        'check.addCustom': { vi: '+ Thêm mục', en: '+ Add Item', zh: '+ 添加项目' },

        'career.kicker': { vi: '03 · TRẮC NGHIỆM 60 GIÂY · ĐỊNH HƯỚNG SAU RA TRƯỜNG', en: '03 · 60-SECOND CAREER QUIZ & ROADMAP', zh: '03 · 60秒职业测评与毕业路线' },
        'career.title': { vi: 'Khám phá ngành nghề phù hợp & Lộ trình 12 tháng', en: 'Find Your Best-Fit Role & 12-Month Roadmap', zh: '探索最适合你的岗位与 12 个月路线图' },
        'career.sub': {
            vi: 'Chọn phương án gần với bạn nhất (hoặc chọn "Khác" và nhập thêm sở thích/chuyên ngành riêng của bạn) để nhận lộ trình sát thực tế nhất.',
            en: 'Pick the option closest to you (or select "Other" and share your own major/goal) to get a realistic, tailored roadmap.',
            zh: '选择最符合你的选项（或选择“其他”并补充你的专业与目标），获取贴合实际的成长路线。'
        },
        'career.otherLabel': { vi: 'Khác — Ngành học / sở thích / mục tiêu riêng của bạn (tùy chọn):', en: 'Other — Your own major, interest, or goal (optional):', zh: '其他 — 你的专业、兴趣或个人目标（可选）：' },
        'career.submit': { vi: 'Xem kết quả & Lộ trình phù hợp →', en: 'See My Career Match & Roadmap →', zh: '查看匹配结果与成长路线 →' },
        'career.reset': { vi: 'Làm lại', en: 'Reset Quiz', zh: '重新测评' },

        'eng.kicker': { vi: '04 · TIẾNG ANH THỰC CHIẾN · PHÁT ÂM CHUẨN MIỄN PHÍ', en: '04 · PRACTICAL WORK ENGLISH · FREE AUDIO', zh: '04 · 实战职场英语 · 免费标准语音' },
        'eng.title': { vi: 'Mẫu câu Phỏng vấn, Email & Công sở cho Sinh viên', en: 'Interview, Workplace Email & Tech Standup Phrases', zh: '面试、职场邮件与技术站会高频句型' },
        'eng.mekongCta': { vi: 'Mở MEKONG English AI ↗', en: 'Open MEKONG English AI ↗', zh: '打开 MEKONG English AI ↗' },
        'eng.cat.all': { vi: 'Tất cả', en: 'All', zh: '全部' },
        'eng.cat.interview': { vi: 'Phỏng vấn', en: 'Interview', zh: '求职面试' },
        'eng.cat.email': { vi: 'Email công sở', en: 'Work Email', zh: '职场邮件' },
        'eng.cat.standup': { vi: 'Họp nhóm / Tech', en: 'Standup / Tech', zh: '团队站会' },
        'eng.cat.cv': { vi: 'Viết CV', en: 'CV / Resume', zh: '简历表达' },

        'chat.kicker': { vi: '05 · TRỢ LÝ AI SINH VIÊN · CHẠY TRỰC TIẾP GOOGLE GEMINI AI', en: '05 · LIVE GEMINI AI STUDENT MENTOR · CONTEXT-AWARE', zh: '05 · 实时 Google Gemini AI 学生导师' },
        'chat.title': { vi: 'Hỏi đáp tự do cùng DK AI Mentor', en: 'Chat with DK AI Mentor', zh: '与 DK AI 导师自由对话' },
        'chat.liveBadge': { vi: 'Gemini AI Live · Miễn phí 100%', en: 'Gemini AI Live · 100% Free', zh: 'Gemini AI 实时在线 · 100% 免费' },
        'chat.send': { vi: 'Gửi →', en: 'Send →', zh: '发送 →' },

        'fb.kicker': { vi: 'Ý KIẾN & ĐỀ XUẤT TỪ SINH VIÊN · OTHERS', en: 'STUDENT FEEDBACK & REQUESTS · OTHERS', zh: '学生反馈与功能建议 · 其他' },
        'fb.title': { vi: 'Bạn muốn bổ sung công cụ hoặc nội dung nào tiếp theo?', en: 'What Tool or Feature Should We Build Next?', zh: '你希望接下来新增哪些实用工具或功能？' },
        'fb.topicLabel': { vi: 'Chủ đề bạn quan tâm', en: 'Topic', zh: '主题类别' },
        'fb.msgLabel': { vi: 'Ý kiến / nhu cầu thực tế của bạn', en: 'Your suggestion or real need', zh: '你的想法或实际需求' },
        'fb.sendEmail': { vi: 'Gửi góp ý qua Email ↗', en: 'Send via Email ↗', zh: '通过邮件提交 ↗' },
        'fb.copyZalo': { vi: 'Sao chép & nhắn Zalo anh Khánh', en: 'Copy & Message via Zalo', zh: '复制并通过 Zalo 发送' }
    };

    let lang = 'vi';
    try {
        const saved = sessionStorage.getItem('preferred-lang');
        if (saved === 'en' || saved === 'zh' || saved === 'vi') lang = saved;
    } catch (e) {}

    /* ========================================================================
       1. TABS, THEME & TRILINGUAL SWITCHER
       ======================================================================== */
    function setTab(tabId) {
        document.querySelectorAll('.hub-tab').forEach(btn => {
            const active = btn.dataset.tab === tabId;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('.tool-panel').forEach(p => {
            p.classList.toggle('is-active', p.id === `panel-${tabId}`);
        });
    }
    document.querySelectorAll('.hub-tab').forEach(btn => btn.addEventListener('click', () => setTab(btn.dataset.tab)));

    const themeBtn = document.getElementById('themeToggle');
    let theme = 'dark';
    try {
        const savedT = sessionStorage.getItem('preferred-theme');
        if (savedT === 'light' || savedT === 'dark') theme = savedT;
    } catch (e) {}

    function applyTheme(t) {
        theme = t;
        document.body.classList.toggle('theme-light', t === 'light');
        document.body.classList.toggle('theme-dark', t !== 'light');
        if (themeBtn) themeBtn.textContent = t === 'light' ? '☀️' : '🌙';
        try { sessionStorage.setItem('preferred-theme', t); } catch (e) {}
    }
    if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(theme === 'light' ? 'dark' : 'light'));

    function switchLang(nextLang) {
        lang = nextLang;
        document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
        document.documentElement.dataset.lang = lang;
        try { sessionStorage.setItem('preferred-lang', lang); } catch (e) {}

        document.querySelectorAll('.lang-btn').forEach(b => b.classList.toggle('is-active', b.dataset.lang === lang));
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const k = el.getAttribute('data-i18n');
            if (I18N[k] && I18N[k][lang]) el.textContent = I18N[k][lang];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const k = el.getAttribute('data-i18n-html');
            if (I18N[k] && I18N[k][lang]) el.innerHTML = I18N[k][lang];
        });

        calculateGpa();
        calculateExamTargets();
        calculateScholarship();
        renderChecklist();
        renderQuiz();
        renderEnglishCards(currentEngCat);
        renderChatQuickChips();
    }
    document.querySelectorAll('.lang-btn').forEach(btn => btn.addEventListener('click', () => switchLang(btn.dataset.lang)));

    /* ========================================================================
       2. TOOL 01: GPA & FINAL EXAM TARGET CALCULATOR
       ======================================================================== */
    const gpaCurrent = document.getElementById('gpaCurrent');
    const gpaDone = document.getElementById('gpaDoneCredits');
    const gpaTotal = document.getElementById('gpaTotalCredits');
    const gpaTarget = document.getElementById('gpaTargetRank');
    const courseList = document.getElementById('courseList');
    let simCourses = [];
    let latestGpaSummary = { projected: 3.05, remainCr: 45, targetGpa: 3.2, neededAvg: 3.48 };

    function rankName(gpa) {
        if (gpa >= 3.6) return lang === 'en' ? 'Excellent' : (lang === 'zh' ? '优秀' : 'Xuất sắc');
        if (gpa >= 3.2) return lang === 'en' ? 'Very Good' : (lang === 'zh' ? '优良' : 'Giỏi');
        if (gpa >= 2.5) return lang === 'en' ? 'Good' : (lang === 'zh' ? '良好' : 'Khá');
        if (gpa >= 2.0) return lang === 'en' ? 'Average' : (lang === 'zh' ? '及格' : 'Trung bình');
        return lang === 'en' ? 'Below Average' : (lang === 'zh' ? '待提升' : 'Cần cải thiện');
    }

    function renderCourses() {
        if (!courseList) return;
        courseList.innerHTML = simCourses.map((c, i) => `
            <div class="course-row" data-idx="${i}">
                <input type="text" value="${c.name}" placeholder="${lang === 'en' ? 'Course name' : (lang === 'zh' ? '课程名称' : 'Tên môn học')}" data-field="name" />
                <input type="number" min="1" max="15" value="${c.credits}" data-field="credits" title="Tín chỉ" />
                <select data-field="grade">
                    <option value="4.0" ${c.grade === 4.0 ? 'selected' : ''}>A (4.0)</option>
                    <option value="3.5" ${c.grade === 3.5 ? 'selected' : ''}>B+ (3.5)</option>
                    <option value="3.0" ${c.grade === 3.0 ? 'selected' : ''}>B (3.0)</option>
                    <option value="2.5" ${c.grade === 2.5 ? 'selected' : ''}>C+ (2.5)</option>
                    <option value="2.0" ${c.grade === 2.0 ? 'selected' : ''}>C (2.0)</option>
                    <option value="1.5" ${c.grade === 1.5 ? 'selected' : ''}>D+ (1.5)</option>
                    <option value="1.0" ${c.grade === 1.0 ? 'selected' : ''}>D (1.0)</option>
                </select>
                <button type="button" class="course-del" data-del="${i}" aria-label="Remove">×</button>
            </div>
        `).join('');
    }

    function calculateGpa() {
        const curGpa = Math.max(0, Math.min(4, parseFloat(gpaCurrent.value) || 0));
        const doneCr = Math.max(0, parseInt(gpaDone.value, 10) || 0);
        const totalCr = Math.max(1, parseInt(gpaTotal.value, 10) || 130);
        const targetGpa = parseFloat(gpaTarget.value) || 3.2;

        let simCr = 0, simPts = 0;
        simCourses.forEach(c => {
            const cr = Math.max(0, parseInt(c.credits, 10) || 0);
            simCr += cr;
            simPts += cr * (parseFloat(c.grade) || 0);
        });

        const accCr = doneCr + simCr;
        const accPts = curGpa * doneCr + simPts;
        const projected = accCr > 0 ? accPts / accCr : 0;
        const remainCr = Math.max(0, totalCr - accCr);
        const neededAvg = remainCr > 0 ? (targetGpa * totalCr - accPts) / remainCr : 0;
        latestGpaSummary = { projected, remainCr, targetGpa, neededAvg, doneCr, totalCr };

        document.getElementById('gpaProjectedVal').textContent = projected.toFixed(2);
        document.getElementById('gpaRankBadge').textContent = rankName(projected);
        document.getElementById('gpaMeterFill').style.width = `${Math.min(100, (projected / 4) * 100).toFixed(1)}%`;

        const box = document.getElementById('gpaForecastBox');
        if (remainCr === 0) {
            box.innerHTML = lang === 'en'
                ? `Completed all <strong>${totalCr} credits</strong>. Final rank: <strong>${rankName(projected)} (${projected.toFixed(2)}/4.0)</strong>.`
                : (lang === 'zh'
                    ? `已完成全部 <strong>${totalCr} 学分</strong>，最终等级：<strong>${rankName(projected)}（${projected.toFixed(2)}/4.0）</strong>。`
                    : `Bạn đã hoàn thành đủ <strong>${totalCr} tín chỉ</strong>. Xếp loại dự kiến: <strong>${rankName(projected)} (${projected.toFixed(2)}/4.0)</strong>.`);
        } else if (neededAvg <= 0) {
            box.innerHTML = lang === 'en'
                ? `You already locked in <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong> with <strong>${remainCr} credits</strong> left.`
                : (lang === 'zh'
                    ? `剩余 <strong>${remainCr} 学分</strong>，你已稳拿目标 <strong>${rankName(targetGpa)}（≥ ${targetGpa.toFixed(2)}）</strong>。`
                    : `Chúc mừng! Bạn đã chắc suất mục tiêu <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong> dù còn <strong>${remainCr} tín chỉ</strong>.`);
        } else if (neededAvg > 4.0) {
            box.innerHTML = lang === 'en'
                ? `With <strong>${remainCr} credits</strong> left, reaching <strong>${targetGpa.toFixed(2)}</strong> requires <strong>${neededAvg.toFixed(2)}/4.0</strong> (> 4.0). Tip: <strong>Retake 1–2 low-grade (C/D) high-credit courses</strong>.`
                : (lang === 'zh'
                    ? `剩余 <strong>${remainCr} 学分</strong>，达到 <strong>${targetGpa.toFixed(2)}</strong> 需平均 <strong>${neededAvg.toFixed(2)}/4.0</strong>（>4.0）。建议<strong>重修 1–2 门高学分低分课</strong>。`
                    : `Với <strong>${remainCr} tín chỉ</strong> còn lại, để đạt <strong>${targetGpa.toFixed(2)}</strong> cần trung bình <strong>${neededAvg.toFixed(2)}/4.0</strong> (vượt 4.0). Mẹo thực tế: <strong>học cải thiện 1–2 môn điểm C/D nhiều tín chỉ</strong> sẽ kéo GPA nhanh nhất!`);
        } else {
            const eq10 = Math.min(10, Math.max(0, neededAvg * 2.25 + 0.5)).toFixed(1);
            const status = neededAvg <= 3.2
                ? (lang === 'en' ? 'Very achievable!' : (lang === 'zh' ? '完全可行！' : 'Rất khả thi!'))
                : (lang === 'en' ? 'Challenging — stay focused!' : (lang === 'zh' ? '有挑战，保持专注！' : 'Cần tập trung cao!'));
            box.innerHTML = lang === 'en'
                ? `Remaining: <strong>${remainCr} credits</strong>.<br>For <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong>, average at least <strong>${neededAvg.toFixed(2)} / 4.0</strong> (~<strong>${eq10}/10</strong>). <em>${status}</em>`
                : (lang === 'zh'
                    ? `剩余学分：<strong>${remainCr}</strong>。<br>若目标 <strong>${rankName(targetGpa)}（≥ ${targetGpa.toFixed(2)}）</strong>，需平均 <strong>${neededAvg.toFixed(2)} / 4.0</strong>（约 <strong>${eq10}/10</strong>）。<em>${status}</em>`
                    : `Còn lại: <strong>${remainCr} tín chỉ</strong>.<br>Để tốt nghiệp loại <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong>, bạn cần trung bình <strong>${neededAvg.toFixed(2)} / 4.0</strong> (~<strong>${eq10}/10</strong>). <em>${status}</em>`);
        }

        try { localStorage.setItem('dk_gpa_state', JSON.stringify({ curGpa, doneCr, totalCr, targetGpa })); } catch (e) {}
    }

    try {
        const saved = JSON.parse(localStorage.getItem('dk_gpa_state') || 'null');
        if (saved) {
            gpaCurrent.value = saved.curGpa;
            gpaDone.value = saved.doneCr;
            gpaTotal.value = saved.totalCr;
            gpaTarget.value = String(saved.targetGpa);
        }
    } catch (e) {}

    [gpaCurrent, gpaDone, gpaTotal, gpaTarget].forEach(el => el && el.addEventListener('input', calculateGpa));
    document.getElementById('addCourseBtn').addEventListener('click', () => {
        simCourses.push({ name: '', credits: 3, grade: 3.5 });
        renderCourses();
        calculateGpa();
    });
    courseList.addEventListener('input', e => {
        const row = e.target.closest('.course-row');
        if (!row) return;
        const idx = parseInt(row.dataset.idx, 10);
        const f = e.target.dataset.field;
        if (f === 'credits') simCourses[idx].credits = parseInt(e.target.value, 10) || 0;
        else if (f === 'grade') simCourses[idx].grade = parseFloat(e.target.value) || 0;
        else simCourses[idx].name = e.target.value;
        calculateGpa();
    });
    courseList.addEventListener('click', e => {
        const del = e.target.closest('[data-del]');
        if (!del) return;
        simCourses.splice(parseInt(del.dataset.del, 10), 1);
        renderCourses();
        calculateGpa();
    });
    document.getElementById('resetGpaBtn').addEventListener('click', () => {
        gpaCurrent.value = 3.05; gpaDone.value = 85; gpaTotal.value = 130; gpaTarget.value = '3.2';
        simCourses = []; renderCourses(); calculateGpa();
    });
    document.getElementById('copyGpaBtn').addEventListener('click', (e) => {
        const txt = `GPA dự kiến: ${latestGpaSummary.projected.toFixed(2)}/4.0 (${rankName(latestGpaSummary.projected)}) — Tính thử miễn phí tại https://duykhanh.cv/tools/`;
        navigator.clipboard?.writeText(txt).catch(() => {});
        const btn = e.currentTarget, orig = btn.textContent;
        btn.textContent = lang === 'en' ? 'Copied!' : (lang === 'zh' ? '已复制！' : 'Đã sao chép!');
        setTimeout(() => { btn.textContent = orig; }, 1600);
    });

    const examMid = document.getElementById('examMidScore');
    const examWeight = document.getElementById('examWeight');
    function calculateExamTargets() {
        const out = document.getElementById('examTargetsOut');
        if (!out || !examMid || !examWeight) return;
        const mid = Math.max(0, Math.min(10, parseFloat(examMid.value) || 0));
        const wMid = parseFloat(examWeight.value) || 0.5;
        const wFin = 1 - wMid;
        const goals = [
            { label: lang === 'en' ? 'Pass (4.0)' : (lang === 'zh' ? '及格 (4.0)' : 'Qua môn (4.0)'), total: 4.0 },
            { label: lang === 'en' ? 'C+ (5.5)' : (lang === 'zh' ? '中等 (5.5)' : 'Đạt C+ (5.5)'), total: 5.5 },
            { label: lang === 'en' ? 'B (7.0)' : (lang === 'zh' ? '良好 B (7.0)' : 'Đạt B (7.0)'), total: 7.0 },
            { label: lang === 'en' ? 'A (8.5)' : (lang === 'zh' ? '优秀 A (8.5)' : 'Đạt A (8.5)'), total: 8.5 }
        ];
        out.innerHTML = goals.map(g => {
            const need = (g.total - mid * wMid) / wFin;
            const capped = Math.max(0, need);
            const impossible = need > 10;
            return `
                <div class="exam-pill ${impossible ? 'is-hard' : (capped <= 7.5 ? 'is-ok' : '')}">
                    <span>${g.label}</span>
                    <strong>${impossible ? '> 10' : capped.toFixed(1)}</strong>
                    <small>${impossible ? (lang === 'en' ? 'Over 10' : 'Vượt 10đ') : (capped <= 5 ? (lang === 'en' ? 'Safe!' : 'Dễ đạt') : (lang === 'en' ? 'Focus!' : 'Cần cố gắng'))}</small>
                </div>`;
        }).join('');
    }
    examMid && examMid.addEventListener('input', calculateExamTargets);
    examWeight && examWeight.addEventListener('change', calculateExamTargets);

    /* ========================================================================
       3. TOOL 02: SCHOLARSHIP & CUSTOMIZABLE GRADUATION CHECKLIST
       ======================================================================== */
    const scholCr = document.getElementById('scholCredits');
    const scholGpa = document.getElementById('scholGpa10');
    const scholDrl = document.getElementById('scholDrl');
    const scholFail = document.getElementById('scholFail');

    function calculateScholarship() {
        const box = document.getElementById('scholResultBox');
        if (!box || !scholCr) return;
        const cr = parseInt(scholCr.value, 10) || 0;
        const g10 = parseFloat(scholGpa.value) || 0;
        const drl = parseInt(scholDrl.value, 10) || 0;
        const hasFail = scholFail.value === 'yes';

        const reasons = [];
        if (cr < 15) reasons.push(lang === 'en' ? `Credits (${cr}) < 15` : `Số tín chỉ (${cr}) < 15 TC`);
        if (g10 < 7.0) reasons.push(lang === 'en' ? `Avg (${g10.toFixed(2)}) < 7.0` : `ĐTB (${g10.toFixed(2)}) < 7.0`);
        if (drl < 70) reasons.push(lang === 'en' ? `Training (${drl}) < 70` : `ĐRL (${drl}) < 70`);
        if (hasFail) reasons.push(lang === 'en' ? 'Has course < 5.0 or disciplinary issue' : 'Có môn < 5.0 / thi lại / kỷ luật');

        if (reasons.length) {
            box.innerHTML = lang === 'en'
                ? `<strong>Not yet eligible:</strong><br>• ${reasons.join('<br>• ')}`
                : `<strong>Chưa đủ điều kiện xét học bổng:</strong><br>• ${reasons.join('<br>• ')}`;
        } else {
            let tier = lang === 'en' ? 'Good (Khá)' : 'Loại Khá';
            if (g10 >= 9.0 && drl >= 90) tier = lang === 'en' ? 'Excellent (Xuất sắc)' : 'Loại Xuất sắc';
            else if (g10 >= 8.0 && drl >= 80) tier = lang === 'en' ? 'Very Good (Giỏi)' : 'Loại Giỏi';
            box.innerHTML = lang === 'en'
                ? `✅ <strong>Eligible!</strong> Estimated tier: <strong>${tier}</strong> (ranked within faculty quota).`
                : `✅ <strong>Đủ điều kiện xét Học bổng KKHT!</strong> Mức dự kiến: <strong>${tier}</strong> (xét từ trên xuống theo chỉ tiêu lớp/khoa).`;
        }
    }
    [scholCr, scholGpa, scholDrl, scholFail].forEach(el => el && el.addEventListener('input', calculateScholarship));

    const DEFAULT_CHECKS = [
        { id: 'credits', vi: 'Tích lũy đủ tổng tín chỉ CTĐT (không còn môn nợ F)', en: 'Completed all required credits (zero F grades)', zh: '修满全部规定学分（无挂科）' },
        { id: 'gdqp', vi: 'Hoàn thành Chứng chỉ Giáo dục Quốc phòng & An ninh (GDQP)', en: 'Completed National Defense Education certificate', zh: '完成国防安全教育证书' },
        { id: 'gdtc', vi: 'Hoàn thành đủ các học phần Giáo dục Thể chất (GDTC)', en: 'Completed Physical Education requirements', zh: '完成体育必修课程' },
        { id: 'lang', vi: 'Đạt Chuẩn đầu ra Ngoại ngữ (VSTEP B1 / TOEIC / IELTS theo khóa)', en: 'Met Foreign Language Exit Standard (VSTEP B1 / TOEIC / IELTS)', zh: '达到外语毕业标准（VSTEP B1 / TOEIC / IELTS）' },
        { id: 'it', vi: 'Đạt Chuẩn đầu ra Tin học (CNTT cơ bản / MOS hoặc miễn theo ngành)', en: 'Met IT Exit Standard (Basic IT / MOS / major waiver)', zh: '达到信息技术毕业标准' },
        { id: 'thesis', vi: 'Hoàn thành Thực tập tốt nghiệp & Khóa luận / Chuyên đề', en: 'Completed Graduation Internship & Thesis / Capstone', zh: '完成毕业实习与毕业论文/设计' },
        { id: 'admin', vi: 'Đủ Điểm rèn luyện, Sinh hoạt công dân & không nợ học phí/thư viện', en: 'Completed Training Score & cleared tuition/library', zh: '德育分达标、无欠缴学费及图书归还完毕' }
    ];

    let checkState = {};
    let customChecks = [];
    try {
        checkState = JSON.parse(localStorage.getItem('dk_grad_checks') || '{}');
        customChecks = JSON.parse(localStorage.getItem('dk_grad_custom') || '[]');
    } catch (e) {}

    function renderChecklist() {
        const host = document.getElementById('aguChecklist');
        if (!host) return;
        const allItems = [...DEFAULT_CHECKS, ...customChecks.map(c => ({ id: c.id, vi: c.label, en: c.label, zh: c.label, custom: true }))];
        let done = 0;
        host.innerHTML = allItems.map(item => {
            const checked = Boolean(checkState[item.id]);
            if (checked) done++;
            return `
                <label class="agu-check-item${checked ? ' is-done' : ''}">
                    <input type="checkbox" data-check="${item.id}" ${checked ? 'checked' : ''} />
                    <span>${item[lang] || item.vi}</span>
                    ${item.custom ? `<button type="button" class="agu-check-del" data-del-check="${item.id}" aria-label="Remove">×</button>` : ''}
                </label>`;
        }).join('');
        const pct = allItems.length ? Math.round((done / allItems.length) * 100) : 0;
        document.getElementById('checkPct').textContent = `${pct}% (${done}/${allItems.length})`;
        document.getElementById('checkMeterFill').style.width = `${pct}%`;
    }

    const checkHost = document.getElementById('aguChecklist');
    checkHost && checkHost.addEventListener('change', e => {
        const inp = e.target.closest('[data-check]');
        if (!inp) return;
        checkState[inp.dataset.check] = inp.checked;
        try { localStorage.setItem('dk_grad_checks', JSON.stringify(checkState)); } catch (err) {}
        renderChecklist();
    });
    checkHost && checkHost.addEventListener('click', e => {
        const del = e.target.closest('[data-del-check]');
        if (!del) return;
        e.preventDefault();
        const id = del.dataset.delCheck;
        customChecks = customChecks.filter(c => c.id !== id);
        delete checkState[id];
        try {
            localStorage.setItem('dk_grad_custom', JSON.stringify(customChecks));
            localStorage.setItem('dk_grad_checks', JSON.stringify(checkState));
        } catch (err) {}
        renderChecklist();
    });
    document.getElementById('customCheckForm')?.addEventListener('submit', e => {
        e.preventDefault();
        const inp = document.getElementById('customCheckInput');
        const label = inp.value.trim();
        if (!label) return;
        customChecks.push({ id: `c_${Date.now()}`, label });
        try { localStorage.setItem('dk_grad_custom', JSON.stringify(customChecks)); } catch (err) {}
        inp.value = '';
        renderChecklist();
    });

    /* ========================================================================
       4. TOOL 03: CAREER QUIZ WITH "OTHERS" SUPPORT
       ======================================================================== */
    const QUIZ = [
        {
            q: { vi: '1. Khi làm đồ án nhóm, bạn thích đảm nhận phần nào nhất?', en: '1. In a group project, which part excites you most?', zh: '1. 在小组项目中，你最喜欢负责哪一部分？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Code giao diện web/app & xây dựng API chạy mượt', en: 'Building web/app UI & backend APIs', zh: '开发网页/应用界面与后端 API' } },
                { role: 'ai', text: { vi: 'Xử lý dữ liệu, huấn luyện mô hình AI / tự động hóa', en: 'Data analysis, AI models & automation workflows', zh: '数据分析、AI 模型与流程自动化' } },
                { role: 'qa', text: { vi: 'Tìm lỗi ẩn, viết test tự động bảo vệ chất lượng', en: 'Hunting edge-case bugs & writing automated tests', zh: '挖掘漏洞与编写自动化测试' } },
                { role: 'ba', text: { vi: 'Phân tích yêu cầu, điều phối tiến độ & thuyết trình', en: 'Analyzing requirements, coordinating & presenting', zh: '需求分析、进度统筹与汇报' } },
                { role: 'other', text: { vi: 'Khác (Sáng tạo nội dung, kinh doanh, giảng dạy, hoặc lĩnh vực riêng...)', en: 'Other (Content, business, teaching, or another field...)', zh: '其他（内容创作、商业、教育或其他领域…）' } }
            ]
        },
        {
            q: { vi: '2. Bạn thích giải quyết loại bài toán nào hơn?', en: '2. What kind of problems do you enjoy solving?', zh: '2. 你更享受解决哪类问题？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Biến ý tưởng thành sản phẩm người dùng bấm vào dùng ngay', en: 'Turning ideas into interactive products users love', zh: '把创意变成用户可直接使用的交互产品' } },
                { role: 'ai', text: { vi: 'Dự đoán xu hướng, tự động hóa việc lặp lại bằng AI', en: 'Predicting patterns & automating repetitive tasks with AI', zh: '趋势预测与利用 AI 自动化重复工作' } },
                { role: 'qa', text: { vi: 'Đảm bảo hệ thống lớn chạy ổn định 24/7 không lỗi', en: 'Keeping large systems rock-solid and regression-free', zh: '保障大型系统 24/7 稳定运行' } },
                { role: 'ba', text: { vi: 'Kết nối khách hàng, doanh nghiệp với đội ngũ kỹ thuật', en: 'Bridging business stakeholders and engineering teams', zh: '连接业务方与技术团队' } },
                { role: 'other', text: { vi: 'Khác (Tối ưu công việc ngành học của riêng mình bằng công nghệ)', en: 'Other (Applying tech to my own non-IT discipline)', zh: '其他（将科技应用到我自己的非 IT 专业）' } }
            ]
        },
        {
            q: { vi: '3. Kỹ năng nào khiến bạn thấy "vào guồng" nhất?', en: '3. Which skill puts you in flow state?', zh: '3. 哪项技能最让你进入状态？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Lập trình Web, TypeScript, Java, C#, Cơ sở dữ liệu', en: 'Web Dev, TypeScript, Java, C#, Databases', zh: 'Web 开发、TypeScript、Java、C# 与数据库' } },
                { role: 'ai', text: { vi: 'Python, Machine Learning, Data, AI Agents', en: 'Python, Machine Learning, Data, AI Agents', zh: 'Python、机器学习、数据与 AI 智能体' } },
                { role: 'qa', text: { vi: 'Kiểm thử phần mềm, CI/CD, Linux, Quy trình chuẩn', en: 'Software Testing, CI/CD, Linux, Quality Standards', zh: '软件测试、CI/CD、Linux 与质量规范' } },
                { role: 'ba', text: { vi: 'Quản trị dự án, Agile/Scrum, Tư duy sản phẩm & giao tiếp', en: 'Project Management, Agile/Scrum, Product & Communication', zh: '项目管理、敏捷 Scrum 与沟通' } },
                { role: 'other', text: { vi: 'Khác (Ngoại ngữ, tài chính, nông nghiệp, truyền thông...)', en: 'Other (Languages, finance, agriculture, media...)', zh: '其他（外语、金融、农业、传媒等…）' } }
            ]
        },
        {
            q: { vi: '4. Mục tiêu lớn nhất trong 1–2 năm sau khi ra trường?', en: '4. Your #1 goal in your first 1–2 years after graduation?', zh: '4. 毕业后 1–2 年的最大目标是？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Trở thành kỹ sư Full-Stack vững tay, tự xây hệ thống lớn', en: 'Become a strong Full-Stack Engineer', zh: '成为独当一面的全栈工程师' } },
                { role: 'ai', text: { vi: 'Chuyên gia AI ứng dụng & Tự động hóa cho doanh nghiệp', en: 'Become an Applied AI & Automation Specialist', zh: '成为企业级应用 AI 与自动化专家' } },
                { role: 'qa', text: { vi: 'Kỹ sư QA Automation / DevOps chuẩn công ty quốc tế', en: 'Become an international-standard QA Automation Engineer', zh: '成为国际水准的自动化测试工程师' } },
                { role: 'ba', text: { vi: 'Trở thành BA / Scrum Master / Điều phối dự án CNTT', en: 'Become a BA / Scrum Master / IT Project Coordinator', zh: '成为 BA / Scrum Master / 项目协调人' } },
                { role: 'other', text: { vi: 'Khác (Khởi nghiệp, học Thạc sĩ, hoặc phát triển ngành riêng)', en: 'Other (Startup, Master\'s degree, or specialized domain)', zh: '其他（创业、读研或深耕自有专业）' } }
            ]
        }
    ];

    const ROLES = {
        fullstack: {
            title: { vi: 'Full-Stack Software Engineer', en: 'Full-Stack Software Engineer', zh: '全栈软件工程师' },
            desc: { vi: 'Bạn có tư duy xây dựng sản phẩm thực tế tốt — hợp làm việc ở các công ty phần mềm quốc tế hoặc xây sản phẩm web/SaaS.', en: 'Strong product-building instincts — ideal for international engineering teams or shipping full-stack web products.', zh: '具备扎实的产品构建思维，适合国际软件企业或全栈产品研发。' },
            s1: { vi: 'Chắc HTML/CSS, TypeScript, Git & 1 ngôn ngữ Backend (Node.js / Java / C#).', en: 'Master HTML/CSS, TypeScript, Git & 1 Backend stack.', zh: '夯实 HTML/CSS、TypeScript、Git 与一门后端语言。' },
            s2: { vi: 'Làm chủ REST API, PostgreSQL, xác thực & deploy live.', en: 'Master REST APIs, PostgreSQL, Auth & live deploys.', zh: '掌握 REST API、PostgreSQL 并完成线上部署。' },
            s3: { vi: 'Hoàn thiện 2–3 dự án có Live Demo, tối ưu CV tiếng Anh & ứng tuyển Fresher.', en: 'Ship 2–3 live demos, polish CV & apply for Fresher roles.', zh: '打磨 2–3 个线上项目与英文简历，投递校招岗位。' }
        },
        ai: {
            title: { vi: 'AI & Workflow Automation Engineer', en: 'AI & Workflow Automation Engineer', zh: 'AI 与流程自动化工程师' },
            desc: { vi: 'Thế mạnh nằm ở dữ liệu, AI và tự động hóa — nhóm vị trí tăng trưởng nhanh nhất hiện nay.', en: 'Strong in data, AI, and workflow automation — one of the fastest-growing tech specializations.', zh: '擅长数据、AI 与流程自动化，是当前增长最快的黄金赛道。' },
            s1: { vi: 'Thành thạo Python, xử lý dữ liệu, REST API & Power Automate / n8n.', en: 'Master Python, data handling, REST APIs & Power Automate / n8n.', zh: '精通 Python、数据处理、REST API 与自动化平台。' },
            s2: { vi: 'Thực hành LLM API (Gemini/DeepSeek), RAG / GraphRAG & Computer Vision.', en: 'Build with LLM APIs, RAG / GraphRAG & Computer Vision.', zh: '实践大模型 API、RAG 与计算机视觉项目。' },
            s3: { vi: 'Đóng gói 1 sản phẩm AI có giao diện web demo + chia sẻ lên GitHub/LinkedIn.', en: 'Package a live AI web demo + write-up on GitHub/LinkedIn.', zh: '上线带 Web 演示的 AI 应用并沉淀技术作品集。' }
        },
        qa: {
            title: { vi: 'QA & Test Automation Engineer', en: 'QA & Test Automation Engineer', zh: 'QA 与自动化测试工程师' },
            desc: { vi: 'Tư duy hệ thống, kỷ luật chất lượng cao — vị trí rất được săn đón tại các tập đoàn phần mềm châu Âu/Mỹ.', en: 'Systematic quality mindset — highly sought after at global engineering firms.', zh: '严谨且系统化，深受欧美软件工程团队青睐。' },
            s1: { vi: 'Nắm vững SDLC, viết Test Case, test API (Postman) & SQL cơ bản.', en: 'Master SDLC, Test Cases, Postman API testing & SQL.', zh: '掌握 SDLC、测试用例设计、Postman 与 SQL。' },
            s2: { vi: 'Học Automation Testing (Playwright / Selenium) bằng TypeScript hoặc Java.', en: 'Learn Test Automation (Playwright / Selenium) with TS/Java.', zh: '学习基于 TypeScript / Java 的自动化测试框架。' },
            s3: { vi: 'Tích hợp test tự động vào GitHub Actions CI/CD & chuẩn bị ISTQB.', en: 'Integrate CI/CD testing & prepare ISTQB Foundation.', zh: '将自动化测试接入 CI/CD 并备考 ISTQB。' }
        },
        ba: {
            title: { vi: 'Business Analyst / IT Project Coordinator', en: 'Business Analyst / IT Project Coordinator', zh: '业务分析师 / IT 项目协调人' },
            desc: { vi: 'Nổi bật về giao tiếp, tổ chức và kết nối kinh doanh – công nghệ, dễ tiến lên Product/Delivery Manager.', en: 'Excels at communication & bridging business with tech toward Product/Delivery leadership.', zh: '擅长沟通协调与业务技术融合，迈向产品/交付管理。' },
            s1: { vi: 'Phân tích yêu cầu, vẽ User Flow / Wireframe (Figma) & viết User Story.', en: 'Requirements elicitation, Figma wireframes & User Stories.', zh: '需求拆解、Figma 原型与 User Story 编写。' },
            s2: { vi: 'Làm chủ Jira, Planner, Excel/Power BI & quy trình Agile/Scrum.', en: 'Master Jira, Planner, Analytics & Agile/Scrum.', zh: '精通 Jira、数据分析与敏捷 Scrum 流程。' },
            s3: { vi: 'Luyện chứng chỉ Scrum Master (PSM I) & làm 2 case study phân tích sản phẩm.', en: 'Prep PSM I & build 2 product analysis case studies.', zh: '备考 PSM I 并完成 2 份产品分析案例。' }
        },
        other: {
            title: { vi: 'AI-Powered Domain Specialist (Chuyên gia Ngành kết hợp AI)', en: 'AI-Powered Domain Specialist', zh: 'AI 赋能跨界行业专家' },
            desc: { vi: 'Bạn không nhất thiết phải làm lập trình viên thuần túy! Kết hợp kiến thức chuyên ngành gốc của bạn với AI & tự động hóa là lợi thế cạnh tranh cực hiếm.', en: 'You don\'t need to be a pure coder — combining your core domain expertise with AI & automation creates a rare competitive edge.', zh: '无需成为纯程序员——将你的原专业优势与 AI 自动化结合，反而具备极稀缺的竞争力。' },
            s1: { vi: 'Xác định 3 tác vụ lặp lại tốn thời gian nhất trong chuyên ngành của bạn.', en: 'Identify the top 3 repetitive bottlenecks in your own field.', zh: '梳理你所在专业中最耗时的 3 项重复任务。' },
            s2: { vi: 'Ứng dụng công cụ AI (Gemini/DeepSeek), Power Automate, Excel AI & xây portfolio cá nhân.', en: 'Apply AI tools, Power Automate & build a personal showcase.', zh: '运用 AI 工具与自动化提效，并建立个人展示页。' },
            s3: { vi: 'Đóng gói quy trình bạn tự tối ưu thành Case Study để gây ấn tượng mạnh khi xin việc.', en: 'Document your workflow wins as a Case Study for employers.', zh: '将提效成果沉淀为作品案例，在求职中脱颖而出。' }
        }
    };

    const quizAnswers = {};
    const quizHost = document.getElementById('careerQuizContainer');
    function renderQuiz() {
        if (!quizHost) return;
        quizHost.innerHTML = QUIZ.map((item, qi) => `
            <div class="quiz-q">
                <h3 class="quiz-q__title">${item.q[lang]}</h3>
                <div class="quiz-opts">
                    ${item.opts.map(opt => `
                        <button type="button" class="quiz-opt${quizAnswers[qi] === opt.role ? ' is-selected' : ''}" data-qi="${qi}" data-role="${opt.role}">
                            ${opt.text[lang]}
                        </button>`).join('')}
                </div>
            </div>`).join('');
    }
    quizHost.addEventListener('click', e => {
        const btn = e.target.closest('.quiz-opt');
        if (!btn) return;
        quizAnswers[parseInt(btn.dataset.qi, 10)] = btn.dataset.role;
        renderQuiz();
    });
    document.getElementById('calcCareerBtn').addEventListener('click', () => {
        const counts = { fullstack: 0, ai: 0, qa: 0, ba: 0, other: 0 };
        Object.values(quizAnswers).forEach(r => { if (counts[r] !== undefined) counts[r]++; });
        const customNote = (document.getElementById('careerCustomNote')?.value || '').trim();
        const total = Object.values(counts).reduce((a, b) => a + b, 0);
        const bestKey = total === 0 ? (customNote ? 'other' : 'fullstack') : Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
        const role = ROLES[bestKey];
        const resBox = document.getElementById('careerResultBox');
        resBox.classList.remove('hidden');
        const noteHtml = customNote
            ? `<p class="card-sub" style="margin-bottom:14px;color:var(--teal)"><strong>${lang === 'en' ? 'Your custom goal:' : 'Mục tiêu riêng của bạn:'}</strong> "${customNote.replace(/</g, '&lt;')}" — ${lang === 'en' ? 'You can paste this straight into the AI Mentor tab for a tailored deep-dive plan!' : 'Bạn có thể hỏi thêm ngay ở tab Trợ lý AI Sinh viên để nhận lộ trình chi tiết hơn!'}</p>`
            : '';
        resBox.innerHTML = `
            <span class="card-kicker">${lang === 'en' ? 'RECOMMENDED CAREER PATH' : (lang === 'zh' ? '最推荐的职业方向' : 'HƯỚNG ĐI PHÙ HỢP NHẤT VỚI BẠN')}</span>
            <h3 class="card-title" style="margin-bottom:8px">${role.title[lang]}</h3>
            <p class="card-sub" style="margin-bottom:12px">${role.desc[lang]}</p>
            ${noteHtml}
            <div class="roadmap-steps">
                <div class="roadmap-step"><span>01 · 0–3M</span><strong>${lang === 'en' ? 'Foundations' : 'Nền tảng vững'}</strong><p>${role.s1[lang]}</p></div>
                <div class="roadmap-step"><span>02 · 3–6M</span><strong>${lang === 'en' ? 'Real Projects' : 'Thực chiến dự án'}</strong><p>${role.s2[lang]}</p></div>
                <div class="roadmap-step"><span>03 · 6–12M</span><strong>${lang === 'en' ? 'Job Ready' : 'Sẵn sàng đi làm'}</strong><p>${role.s3[lang]}</p></div>
            </div>`;
        resBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.getElementById('resetCareerBtn').addEventListener('click', () => {
        Object.keys(quizAnswers).forEach(k => delete quizAnswers[k]);
        const noteEl = document.getElementById('careerCustomNote');
        if (noteEl) noteEl.value = '';
        document.getElementById('careerResultBox').classList.add('hidden');
        renderQuiz();
    });

    /* ========================================================================
       5. TOOL 04: PRACTICAL WORK & INTERVIEW ENGLISH
       ======================================================================== */
    const ENG_PHRASES = [
        { cat: 'interview', en: "I'm a final-year student passionate about applying technology and AI to solve practical problems.", vi: 'Em là sinh viên năm cuối, đam mê ứng dụng công nghệ và AI để giải quyết các bài toán thực tế.', zh: '我是一名大四学生，热衷于用技术与 AI 解决实际问题。' },
        { cat: 'interview', en: "In my capstone project, I designed the workflow and reduced manual processing time by 50%.", vi: 'Trong đồ án tốt nghiệp, em thiết kế quy trình xử lý và giúp giảm 50% thời gian làm thủ công.', zh: '在毕业设计中，我优化了处理流程，将人工耗时减少了 50%。' },
        { cat: 'interview', en: "When facing an unfamiliar issue, I reproduce it systematically, check logs, and document the root cause.", vi: 'Khi gặp vấn đề mới, em tái hiện có hệ thống, kiểm tra log và ghi chép nguyên nhân gốc rễ.', zh: '遇到陌生问题时，我会系统复现、排查日志并记录根因。' },
        { cat: 'email', en: "I hope this email finds you well. I am writing to follow up on my internship application.", vi: 'Chúc anh/chị ngày tốt lành. Em viết thư này để cập nhật về hồ sơ ứng tuyển thực tập của mình.', zh: '您好，写信是想跟进一下我此前的实习申请进度。' },
        { cat: 'email', en: "Please find attached my updated CV and portfolio link for your review.", vi: 'Em xin gửi đính kèm CV mới nhất cùng link portfolio để anh/chị xem xét.', zh: '随信附上我最新的简历与作品集链接，供您审阅。' },
        { cat: 'email', en: "Thank you for your time and feedback. I look forward to hearing from you.", vi: 'Cảm ơn anh/chị đã dành thời gian và góp ý. Em rất mong nhận được phản hồi.', zh: '感谢您的宝贵时间与反馈，期待您的回复。' },
        { cat: 'standup', en: "Yesterday I completed the API integration. Today I will add automated tests. No blockers so far.", vi: 'Hôm qua mình xong tích hợp API. Hôm nay mình thêm test tự động. Hiện chưa có vướng mắc.', zh: '昨天完成了接口集成，今天将补充自动化测试，目前无阻塞。' },
        { cat: 'standup', en: "Could we align on the acceptance criteria before I start implementing this task?", vi: 'Mình có thể thống nhất tiêu chí nghiệm thu trước khi bắt đầu làm task này không?', zh: '开始开发前，我们可以先对齐一下验收标准吗？' },
        { cat: 'cv', en: "Engineered a responsive web portal serving 500+ users with automated CI/CD deployment.", vi: 'Xây dựng cổng web tương thích di động phục vụ 500+ người dùng với quy trình CI/CD tự động.', zh: '开发支持 500+ 用户的响应式 Web 门户，并实现自动化 CI/CD 部署。' },
        { cat: 'cv', en: "Collaborated in an Agile Scrum team to deliver features ahead of release deadlines.", vi: 'Phối hợp trong nhóm Agile Scrum bàn giao tính năng đúng và sớm hơn hạn release.', zh: '在敏捷 Scrum 团队中高效协作，提前高质量交付功能。' }
    ];
    let currentEngCat = 'all';
    const engGrid = document.getElementById('engCardsGrid');
    function speakText(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.94;
        window.speechSynthesis.speak(u);
    }
    function renderEnglishCards(cat = 'all') {
        if (!engGrid) return;
        currentEngCat = cat;
        const items = cat === 'all' ? ENG_PHRASES : ENG_PHRASES.filter(p => p.cat === cat);
        const listenLbl = lang === 'en' ? '🔊 Listen' : (lang === 'zh' ? '🔊 朗读' : '🔊 Nghe phát âm');
        const copyLbl = lang === 'en' ? 'Copy' : (lang === 'zh' ? '复制' : 'Sao chép');
        engGrid.innerHTML = items.map((p, idx) => `
            <article class="eng-card">
                <div class="eng-card__top"><span class="eng-card__tag">${p.cat}</span></div>
                <div class="eng-card__en">${p.en}</div>
                <div class="eng-card__tr">${lang === 'zh' ? p.zh : p.vi}</div>
                <div class="eng-card__actions">
                    <button type="button" class="btn-sm" data-speak="${idx}">${listenLbl}</button>
                    <button type="button" class="btn-sm" data-copy="${idx}">${copyLbl}</button>
                </div>
            </article>`).join('');
    }
    document.getElementById('engCategoryBar').addEventListener('click', e => {
        const btn = e.target.closest('[data-cat]');
        if (!btn) return;
        document.querySelectorAll('#engCategoryBar .chip-btn').forEach(b => b.classList.toggle('is-active', b === btn));
        renderEnglishCards(btn.dataset.cat);
    });
    engGrid.addEventListener('click', e => {
        const items = currentEngCat === 'all' ? ENG_PHRASES : ENG_PHRASES.filter(p => p.cat === currentEngCat);
        const sp = e.target.closest('[data-speak]');
        if (sp) { const it = items[parseInt(sp.dataset.speak, 10)]; if (it) speakText(it.en); return; }
        const cp = e.target.closest('[data-copy]');
        if (cp) {
            const it = items[parseInt(cp.dataset.copy, 10)];
            if (it) { navigator.clipboard?.writeText(it.en).catch(() => {}); const o = cp.textContent; cp.textContent = '✓'; setTimeout(() => cp.textContent = o, 1100); }
        }
    });

    /* ========================================================================
       6. TOOL 05: CONTEXT-AWARE AI MENTOR + DEEPSEEK / OPENROUTER SUPPORT
       ======================================================================== */
    const chatBox = document.getElementById('chatMessages');
    const chatChips = document.getElementById('chatQuickChips');
    const aiConfigBox = document.getElementById('aiConfigBox');
    const aiProviderEl = document.getElementById('aiProvider');
    const aiApiKeyEl = document.getElementById('aiApiKey');
    const aiModeStatus = document.getElementById('aiModeStatus');
    const chatHistory = [];

    function getAiConfig() {
        try {
            return JSON.parse(localStorage.getItem('dk_ai_cfg') || 'null') || { provider: 'openrouter', key: '' };
        } catch (e) { return { provider: 'openrouter', key: '' }; }
    }
    function updateAiStatus() {
        const cfg = getAiConfig();
        if (aiProviderEl) aiProviderEl.value = cfg.provider || 'openrouter';
        if (aiApiKeyEl) aiApiKeyEl.value = cfg.key || '';
        if (!aiModeStatus) return;
        if (WORKER_PROXY_URL) aiModeStatus.textContent = '🟢 Live AI Proxy Active';
        else if (cfg.key) aiModeStatus.textContent = `🟢 Connected: ${cfg.provider === 'deepseek' ? 'DeepSeek API' : 'OpenRouter Free'}`;
        else aiModeStatus.textContent = '🔵 Smart Mentor (Offline · 0 Key)';
    }
    document.getElementById('toggleAiConfigBtn')?.addEventListener('click', () => aiConfigBox.classList.toggle('hidden'));
    document.getElementById('saveAiKeyBtn')?.addEventListener('click', () => {
        const cfg = { provider: aiProviderEl.value, key: aiApiKeyEl.value.trim() };
        try { localStorage.setItem('dk_ai_cfg', JSON.stringify(cfg)); } catch (e) {}
        updateAiStatus();
    });
    document.getElementById('clearAiKeyBtn')?.addEventListener('click', () => {
        try { localStorage.removeItem('dk_ai_cfg'); } catch (e) {}
        if (aiApiKeyEl) aiApiKeyEl.value = '';
        updateAiStatus();
    });

    const QUICK_PROMPTS = {
        vi: [
            'Phân tích GPA & mục tiêu hiện tại của mình',
            'Sinh viên năm 3–4 chuẩn bị CV thế nào?',
            'Điều kiện xét học bổng khuyến khích học tập?',
            'Lộ trình học Full-Stack / AI từ con số 0?',
            'Mẹo phỏng vấn thực tập gây ấn tượng?',
            'Ngành mình không phải IT thì ứng dụng AI sao?'
        ],
        en: [
            'Analyze my current GPA & graduation target',
            'How should a student build a standout CV?',
            'Full-Stack / AI roadmap from scratch?',
            'Tips for internship interviews?',
            'How can non-IT students leverage AI?'
        ],
        zh: [
            '分析我当前的 GPA 与毕业目标',
            '大学生如何写出高分简历？',
            '零基础全栈 / AI 学习路线图？',
            '实习面试有哪些高分技巧？',
            '非 IT 专业学生如何应用 AI？'
        ]
    };

    function appendMsg(html, who) {
        const div = document.createElement('div');
        div.className = `chat-msg chat-msg--${who}`;
        div.innerHTML = html;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
        return div;
    }

    function buildStudentContextText() {
        const g = latestGpaSummary;
        const allItems = [...DEFAULT_CHECKS, ...customChecks];
        const doneCount = allItems.filter(it => checkState[it.id]).length;
        return `Student live data on page: Current/Projected GPA=${g.projected.toFixed(2)}/4.0, Completed=${g.doneCr}/${g.totalCr} credits, Remaining=${g.remainCr} credits, Target GPA=${g.targetGpa.toFixed(2)}, Needed avg for remaining=${g.neededAvg.toFixed(2)}/4.0, Graduation checklist=${doneCount}/${allItems.length} done.`;
    }

    function getLocalMentorReply(raw) {
        const q = raw.toLowerCase();
        const g = latestGpaSummary;
        if (/phân tích|gpa|điểm|giỏi|xuất sắc|tín chỉ|bằng|analyze|绩点/.test(q)) {
            const needStr = g.remainCr > 0
                ? (g.neededAvg > 4
                    ? `mức cần đạt (${g.neededAvg.toFixed(2)}/4.0) đang vượt 4.0 — bạn nên <strong>học cải thiện 1–2 môn điểm C/D nhiều tín chỉ</strong>`
                    : `bạn cần trung bình <strong>${Math.max(0, g.neededAvg).toFixed(2)}/4.0</strong> cho <strong>${g.remainCr} tín chỉ còn lại</strong>`)
                : 'bạn đã hoàn thành đủ tín chỉ';
            return `<strong>Phân tích theo dữ liệu bạn vừa nhập:</strong><br>• GPA dự kiến hiện tại: <strong>${g.projected.toFixed(2)}/4.0 (${rankName(g.projected)})</strong> (${g.doneCr}/${g.totalCr} tín chỉ).<br>• Với mục tiêu <strong>${g.targetGpa.toFixed(2)}</strong>: ${needStr}.<br>• Mẹo thực tế: tập trung môn 3–4 tín chỉ trước và dùng thêm <strong>Máy tính điểm thi cuối kỳ</strong> ở tab 1 để đặt mục tiêu từng môn!`;
        }
        if (/học bổng|kkht|rèn luyện|drl|scholarship|奖学金/.test(q)) {
            return '<strong>Kinh nghiệm săn Học bổng KKHT:</strong><br>1) Đăng ký đủ tối thiểu <strong>15 tín chỉ/học kỳ</strong> và tuyệt đối không để môn nào dưới 5.0 lần thi đầu.<br>2) Giữ <strong>Điểm rèn luyện ≥ 80</strong> bằng cách tham gia hoạt động tình nguyện, CLB hoặc nghiên cứu khoa học.<br>3) Dùng tab <strong>Học bổng &amp; Ra trường</strong> để kiểm tra nhanh điều kiện ngay nhé!';
        }
        if (/không phải it|non-it|ngành khác|kinh tế|sư phạm|nông nghiệp|非/.test(q)) {
            return '<strong>Ứng dụng AI cho sinh viên ngoài ngành IT:</strong><br>• <strong>Kinh tế / Kế toán / Marketing:</strong> Dùng AI phân tích Excel, viết báo cáo, tự động hóa email &amp; tạo nội dung.<br>• <strong>Sư phạm / Ngôn ngữ:</strong> Thiết kế bài giảng tương tác, tạo đề trắc nghiệm &amp; luyện phát âm.<br>• <strong>Nông nghiệp / Y tế:</strong> Ứng dụng dữ liệu &amp; nhận diện ảnh.<br>Điểm mạnh lớn nhất là bạn hiểu nghiệp vụ gốc — chỉ cần thêm kỹ năng Prompting + tự động hóa quy trình là cực kỳ nổi bật!';
        }
        if (/cv|hồ sơ|resume|năm 3|năm 4|简历/.test(q)) {
            return '<strong>Công thức CV sinh viên 1 trang ghi điểm:</strong><br>1) Đưa <strong>2–3 dự án thực tế</strong> (có link Demo/GitHub hoặc sản phẩm thật) lên đầu.<br>2) Viết theo công thức <em>Hành động + Công cụ + Kết quả đo được</em> (VD: "Tự động hóa báo cáo bằng Power Automate, giảm 50% thời gian").<br>3) Ghi rõ link LinkedIn &amp; Portfolio cá nhân. Xem thêm mẫu câu tiếng Anh chuẩn ở tab <strong>Tiếng Anh Đi làm</strong>!';
        }
        if (/lộ trình|roadmap|full-stack|fullstack|ai|từ đầu|con số 0|路线/.test(q)) {
            return '<strong>Lộ trình 12 tháng thực chiến:</strong><br>• <strong>0–3 tháng:</strong> Chắc Git + 1 ngôn ngữ chính (Python hoặc TypeScript) + SQL.<br>• <strong>3–6 tháng:</strong> Xây 2 dự án giải quyết bài toán thật và deploy live.<br>• <strong>6–12 tháng:</strong> Luyện tiếng Anh giao tiếp công việc + làm test phỏng vấn + đi thực tập sớm từ năm 3–4.';
        }
        if (/phỏng vấn|thực tập|interview|intern|面试/.test(q)) {
            return '<strong>Mẹo phỏng vấn thực tập thực tế:</strong><br>1) Chuẩn bị phần giới thiệu 60 giây gọn sắc (ưu tiên có bản tiếng Anh).<br>2) Nắm kỹ kiến trúc &amp; lỗi khó nhất bạn từng tự sửa trong dự án.<br>3) Cuối buổi luôn hỏi ngược lại 2 câu về quy trình làm việc &amp; kỳ vọng của team trong 3 tháng đầu.';
        }
        return `Mình đã ghi nhận câu hỏi của bạn! Bạn có thể:<br>• Hỏi cụ thể về <strong>phân tích GPA hiện tại</strong>, <strong>học bổng</strong>, <strong>viết CV</strong>, <strong>lộ trình IT/AI</strong> hoặc <strong>ngành ngoài IT ứng dụng AI</strong>.<br>• Hoặc bấm <strong>⚡ Kết nối DeepSeek / OpenRouter AI</strong> ở góc trên để bật trả lời AI tự do mọi chủ đề.<br>• Hoặc nhắn trực tiếp anh Khánh qua <a href="https://zalo.me/0857484886" target="_blank" style="color:var(--accent);text-decoration:underline">Zalo 0857 484 886 ↗</a>.`;
    }

    async function askLiveAi(userText) {
        const cfg = getAiConfig();
        const endpoint = WORKER_PROXY_URL || (cfg.provider === 'deepseek'
            ? 'https://api.deepseek.com/chat/completions'
            : 'https://openrouter.ai/api/v1/chat/completions');
        const model = cfg.provider === 'deepseek' ? 'deepseek-chat' : 'deepseek/deepseek-chat-v3-0324:free';

        const headers = { 'Content-Type': 'application/json' };
        if (!WORKER_PROXY_URL && cfg.key) headers['Authorization'] = `Bearer ${cfg.key}`;
        if (!WORKER_PROXY_URL && cfg.provider === 'openrouter') {
            headers['HTTP-Referer'] = 'https://duykhanh.cv/tools/';
            headers['X-Title'] = 'duykhanh.cv Student Hub';
        }

        const systemPrompt = `You are DK AI Mentor on duykhanh.cv/tools (a free personal student hub built by Nguyen Duy Khanh, Senior Software Engineer at Endava with 7+ years experience). Give practical, concise, encouraging advice for university students in the same language the student uses (Vietnamese, English, or Chinese). Context: ${buildStudentContextText()}`;

        const messages = [
            { role: 'system', content: systemPrompt },
            ...chatHistory.slice(-6),
            { role: 'user', content: userText }
        ];

        const res = await fetch(endpoint, {
            method: 'POST',
            headers,
            body: JSON.stringify({ model, messages, temperature: 0.6, max_tokens: 550 })
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content?.trim();
        if (!reply) throw new Error('Empty reply');
        return reply.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    }

    function renderChatQuickChips() {
        const list = QUICK_PROMPTS[lang] || QUICK_PROMPTS.vi;
        chatChips.innerHTML = list.map(q => `<button type="button" class="chip-btn" data-q="${q.replace(/"/g, '&quot;')}">${q}</button>`).join('');
    }

    async function handleAsk(text) {
        const clean = text.trim();
        if (!clean) return;
        appendMsg(clean.replace(/</g, '&lt;'), 'user');
        chatHistory.push({ role: 'user', content: clean });

        const cfg = getAiConfig();
        if (WORKER_PROXY_URL || cfg.key) {
            const loading = appendMsg('<em>⏳ Đang suy nghĩ với Gemini AI...</em>', 'bot');
            try {
                const reply = await askLiveAi(clean);
                loading.innerHTML = reply;
                chatHistory.push({ role: 'assistant', content: reply });
            } catch (err) {
                loading.innerHTML = `${getLocalMentorReply(clean)}<br><small style="opacity:0.65">(Chuyển về Smart Mentor cục bộ do kết nối AI tạm gián đoạn.)</small>`;
            }
        } else {
            setTimeout(() => {
                const reply = getLocalMentorReply(clean);
                appendMsg(reply, 'bot');
                chatHistory.push({ role: 'assistant', content: reply });
            }, 120);
        }
    }

    chatChips.addEventListener('click', e => {
        const b = e.target.closest('[data-q]');
        if (b) handleAsk(b.dataset.q);
    });
    document.getElementById('chatForm').addEventListener('submit', e => {
        e.preventDefault();
        const inp = document.getElementById('chatInput');
        handleAsk(inp.value);
        inp.value = '';
    });

    /* ========================================================================
       7. STUDENT FEEDBACK & FEATURE REQUEST BOX ("OTHERS")
       ======================================================================== */
    document.getElementById('fbSendEmailBtn')?.addEventListener('click', () => {
        const topic = document.getElementById('fbTopic')?.value || 'Khác';
        const msg = (document.getElementById('fbMessage')?.value || '').trim();
        const subject = encodeURIComponent(`[duykhanh.cv/tools] Góp ý sinh viên: ${topic}`);
        const body = encodeURIComponent(`Chủ đề: ${topic}\nNội dung góp ý / công cụ mong muốn:\n${msg || '(Chưa nhập chi tiết)'}\n\nGửi từ: https://duykhanh.cv/tools/`);
        window.open(`mailto:ndkhanh484886@gmail.com?subject=${subject}&body=${body}`, '_blank');
    });

    document.getElementById('fbCopyZaloBtn')?.addEventListener('click', (e) => {
        const topic = document.getElementById('fbTopic')?.value || 'Khác';
        const msg = (document.getElementById('fbMessage')?.value || '').trim();
        const txt = `[Góp ý duykhanh.cv/tools] Chủ đề: ${topic} — ${msg || 'Mình muốn đề xuất thêm công cụ cho sinh viên'}`;
        navigator.clipboard?.writeText(txt).catch(() => {});
        const btn = e.currentTarget, orig = btn.textContent;
        btn.textContent = 'Đã sao chép! Đang mở Zalo...';
        setTimeout(() => {
            window.open('https://zalo.me/0857484886', '_blank', 'noopener');
            btn.textContent = orig;
        }, 700);
    });

    // Boot
    applyTheme(theme);
    renderCourses();
    updateAiStatus();
    switchLang(lang);
    appendMsg(
        lang === 'en'
            ? 'Hi! I\'m <strong>DK AI Mentor</strong> (powered live by <strong>Google Gemini AI</strong>). I automatically read the GPA &amp; checklist data you enter on this page — ask me anything about study plans, scholarships, CVs, internships, or career paths!'
            : (lang === 'zh'
                ? '你好！我是 <strong>DK AI 导师</strong>（由 <strong>Google Gemini AI</strong> 实时驱动）。我会自动结合你在本页填写的 GPA 与毕业清单——欢迎自由提问任何学业、奖学金、简历或职业规划问题！'
                : 'Chào bạn! Mình là <strong>DK AI Mentor</strong> (kết nối trực tiếp <strong>Google Gemini AI miễn phí 100%</strong>). Mình tự động đọc GPA &amp; Checklist bạn đang nhập trên trang để tư vấn sát thực tế — bạn hãy hỏi tự do bất kỳ câu hỏi nào nhé!'),
        'bot'
    );
})();
