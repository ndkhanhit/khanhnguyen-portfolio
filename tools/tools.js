/**
 * ============================================================================
 * DUYKHANH.CV/TOOLS — FREE STUDENT HUB (VI [Default] / EN / ZH)
 * 100% Client-Side, Zero API Cost, Mobile-First 60fps
 * ============================================================================
 */
(function () {
    const I18N = {
        'nav.back': { vi: '← duykhanh.cv', en: '← duykhanh.cv', zh: '← duykhanh.cv' },
        'nav.hub': { vi: 'Góc Sinh viên', en: 'Student Hub', zh: '学生工具箱' },
        'hero.badge': {
            vi: '100% MIỄN PHÍ · KHÔNG CẦN ĐĂNG NHẬP · CHẠY NGAY TRÊN TRÌNH DUYỆT',
            en: '100% FREE · NO SIGN-UP · INSTANT BROWSER TOOLS',
            zh: '100% 免费 · 无需登录 · 浏览器即开即用'
        },
        'hero.title': {
            vi: 'Góc Sinh viên ĐHAG &amp; <em>Bộ công cụ Thực chiến</em>',
            en: 'AGU Student Hub &amp; <em>Practical Study Tools</em>',
            zh: '安江大学学生中心与 <em>实用工具箱</em>'
        },
        'hero.desc': {
            vi: 'Thiết kế riêng cho sinh viên Trường Đại học An Giang (ĐHQG-HCM) & ĐBSCL: tính điểm thi cuối kỳ, dự báo GPA & học bổng KKHT, checklist điều kiện ra trường, định hướng nghề nghiệp và luyện tiếng Anh đi làm — hoàn toàn miễn phí.',
            en: 'Tailored for An Giang University (VNU-HCM) & Mekong Delta students: final exam target calculator, GPA & scholarship checker, graduation checklist, IT career roadmap, and workplace English — 100% free.',
            zh: '专为安江大学（胡志明市国家大学）及湄公河三角洲学生打造：期末目标分计算、GPA 与奖学金自测、毕业条件清单、职业路线与职场英语——完全免费。'
        },
        'tab.gpa': { vi: 'GPA & Điểm thi', en: 'GPA & Exams', zh: 'GPA 与期末分' },
        'tab.agu': { vi: 'Học bổng & Ra trường', en: 'Scholarship & Grad', zh: '奖学金与毕业' },
        'tab.career': { vi: 'Nghề & Lộ trình', en: 'Career Roadmap', zh: '职业方向与路线' },
        'tab.english': { vi: 'Tiếng Anh Đi làm', en: 'Work English', zh: '职场与面试英语' },
        'tab.chat': { vi: 'Cố vấn ĐHAG', en: 'AGU Assistant', zh: '安江大学助手' },

        'exam.kicker': { vi: 'MÙA THI ĐHAG · TÍNH ĐIỂM THI CUỐI KỲ CẦN ĐẠT', en: 'EXAM SEASON · FINAL EXAM TARGET CALCULATOR', zh: '期末季 · 期末考试目标分计算器' },
        'exam.title': { vi: 'Cần bao nhiêu điểm cuối kỳ để Qua môn / Đạt B / Đạt A?', en: 'What Final Exam Score Do You Need to Pass / Get B / Get A?', zh: '期末考多少分才能及格 / 拿 B / 拿 A？' },
        'exam.midScore': { vi: 'Điểm quá trình / giữa kỳ (hệ 10)', en: 'Midterm / Process Score (0–10)', zh: '平时 / 期中成绩（10分制）' },
        'exam.weight': { vi: 'Tỷ lệ Quá trình / Cuối kỳ', en: 'Process / Final Weight Split', zh: '平时 / 期末权重比例' },

        'schol.kicker': { vi: 'XÉT HỌC BỔNG KHUYẾN KHÍCH HỌC TẬP (KKHT ĐHAG)', en: 'AGU MERIT SCHOLARSHIP QUICK CHECKER', zh: '安江大学励志奖学金条件自测' },
        'schol.title': { vi: 'Kiểm tra nhanh điều kiện Học bổng học kỳ', en: 'Check Semester Scholarship Eligibility', zh: '快速检测本学期奖学金资格' },
        'schol.credits': { vi: 'Số tín chỉ học kỳ này', en: 'Credits This Semester', zh: '本学期修读学分' },
        'schol.gpa10': { vi: 'ĐTB học kỳ (hệ 10)', en: 'Semester Avg (0–10)', zh: '本学期平均分（10分制）' },
        'schol.drl': { vi: 'Điểm rèn luyện (DRL)', en: 'Training Score (0–100)', zh: '综合素质/德育分（100分制）' },
        'schol.fail': { vi: 'Có môn dưới 5.0 / thi lại / kỷ luật?', en: 'Any Course < 5.0 or Retake?', zh: '是否有课程低于 5.0 或补考？' },
        'schol.no': { vi: 'Không (Tất cả ≥ 5.0 lần đầu)', en: 'No (All ≥ 5.0 first attempt)', zh: '无（全部首次 ≥ 5.0）' },
        'schol.yes': { vi: 'Có môn < 5.0 hoặc kỷ luật', en: 'Yes (Course < 5.0 or disciplinary)', zh: '有低于 5.0 或违纪' },
        'schol.note': {
            vi: '* Tham chiếu điều kiện phổ biến tại ĐHAG (≥ 15 TC, ĐTB ≥ 7.0, DRL ≥ 70, không môn dưới trung bình). Luôn đối chiếu thêm thông báo chính thức của Phòng CTSV từng học kỳ.',
            en: '* Based on common AGU merit scholarship rules (≥ 15 credits, Avg ≥ 7.0, Training ≥ 70, no failed courses). Always verify with the Student Affairs Office each semester.',
            zh: '* 参考安江大学常规奖学金标准（≥15学分、均分≥7.0、德育分≥70且无挂科），最终以学生工作处当学期通知为准。'
        },
        'check.kicker': { vi: 'CHECKLIST RA TRƯỜNG ĐH AN GIANG (TỰ LƯU TRÊN MÁY)', en: 'AGU GRADUATION READINESS CHECKLIST (AUTO-SAVED)', zh: '安江大学毕业条件自查清单（自动保存）' },
        'check.title': { vi: 'Kiểm tra điều kiện xét Tốt nghiệp', en: 'Track Graduation Requirements', zh: '毕业资格进度追踪' },
        'check.progress': { vi: 'Tiến độ sẵn sàng ra trường', en: 'Graduation Readiness', zh: '毕业准备进度' },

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

        'career.kicker': { vi: '02 · TRẮC NGHIỆM 60 GIÂY · ĐỊNH HƯỚNG SAU RA TRƯỜNG', en: '02 · 60-SECOND CAREER QUIZ & ROADMAP', zh: '02 · 60秒职业测评与毕业路线' },
        'career.title': { vi: 'Khám phá ngành nghề phù hợp & Lộ trình 12 tháng', en: 'Find Your Best-Fit Role & 12-Month Roadmap', zh: '探索最适合你的岗位与 12 个月路线图' },
        'career.sub': {
            vi: 'Chọn phương án gần với bạn nhất ở cả 6 câu hỏi bên dưới để nhận gợi ý vị trí công việc, kỹ năng cần học và dự án mẫu đưa vào CV.',
            en: 'Pick the option closest to you across 6 quick questions to get a tailored role match, 12-month roadmap, and CV project ideas.',
            zh: '完成以下 6 道精选问题，即刻获取最匹配岗位、核心技能栈与简历项目建议。'
        },
        'career.submit': { vi: 'Xem kết quả & Lộ trình phù hợp →', en: 'See My Career Match & Roadmap →', zh: '查看匹配结果与成长路线 →' },
        'career.reset': { vi: 'Làm lại', en: 'Reset Quiz', zh: '重新测评' },

        'eng.kicker': { vi: '03 · TIẾNG ANH THỰC CHIẾN · PHÁT ÂM CHUẨN MIỄN PHÍ', en: '03 · PRACTICAL WORK ENGLISH · FREE AUDIO', zh: '03 · 实战职场英语 · 免费标准语音' },
        'eng.title': { vi: 'Mẫu câu Phỏng vấn, Email & Công sở cho Sinh viên', en: 'Interview, Workplace Email & Tech Standup Phrases', zh: '面试、职场邮件与技术站会高频句型' },
        'eng.mekongCta': { vi: 'Mở MEKONG English AI ↗', en: 'Open MEKONG English AI ↗', zh: '打开 MEKONG English AI ↗' },
        'eng.cat.all': { vi: 'Tất cả', en: 'All', zh: '全部' },
        'eng.cat.interview': { vi: 'Phỏng vấn', en: 'Interview', zh: '求职面试' },
        'eng.cat.email': { vi: 'Email công sở', en: 'Work Email', zh: '职场邮件' },
        'eng.cat.standup': { vi: 'Họp nhóm / Tech', en: 'Standup / Tech', zh: '团队站会' },
        'eng.cat.cv': { vi: 'Viết CV', en: 'CV / Resume', zh: '简历表达' },

        'chat.kicker': { vi: '04 · TRỢ LÝ SINH VIÊN TỨC THÌ · 0 ĐỒNG PHÍ API', en: '04 · INSTANT STUDENT ASSISTANT · 100% FREE', zh: '04 · 即时学生智能助手 · 完全免费' },
        'chat.title': { vi: 'Hỏi đáp Lộ trình, CV, GPA & Thực tập cùng DK Assistant', en: 'Ask DK Assistant about GPA, CV, Roadmaps & Internships', zh: '向 DK 助手咨询 GPA、简历、路线图与实习建议' },
        'chat.send': { vi: 'Gửi →', en: 'Send →', zh: '发送 →' }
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

    document.querySelectorAll('.hub-tab').forEach(btn => {
        btn.addEventListener('click', () => setTab(btn.dataset.tab));
    });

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

        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.placeholder = lang === 'en'
                ? 'Ask anything (e.g. how to raise GPA, CV tips, AI roadmap, interview...)'
                : (lang === 'zh' ? '输入你的问题（例如：如何提升 GPA、写简历、学 AI 路线、面试技巧…）'
                    : 'Nhập câu hỏi của bạn (VD: làm sao lên bằng Giỏi, viết CV năm 4, học AI từ đâu...)');
        }

        calculateGpa();
        calculateExamTargets();
        calculateScholarship();
        renderAguChecklist();
        renderQuiz();
        renderEnglishCards(currentEngCat);
        renderChatQuickChips();
    }

    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => switchLang(btn.dataset.lang));
    });

    /* ========================================================================
       2. TOOL 01: GPA CALCULATOR & GRADUATION FORECAST
       ======================================================================== */
    const gpaCurrent = document.getElementById('gpaCurrent');
    const gpaDone = document.getElementById('gpaDoneCredits');
    const gpaTotal = document.getElementById('gpaTotalCredits');
    const gpaTarget = document.getElementById('gpaTargetRank');
    const courseList = document.getElementById('courseList');
    let simCourses = [];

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

        let simCr = 0;
        let simPts = 0;
        simCourses.forEach(c => {
            const cr = Math.max(0, parseInt(c.credits, 10) || 0);
            simCr += cr;
            simPts += cr * (parseFloat(c.grade) || 0);
        });

        const accCr = doneCr + simCr;
        const accPts = curGpa * doneCr + simPts;
        const projected = accCr > 0 ? accPts / accCr : 0;
        const remainCr = Math.max(0, totalCr - accCr);

        document.getElementById('gpaProjectedVal').textContent = projected.toFixed(2);
        document.getElementById('gpaRankBadge').textContent = rankName(projected);
        document.getElementById('gpaMeterFill').style.width = `${Math.min(100, (projected / 4) * 100).toFixed(1)}%`;

        const box = document.getElementById('gpaForecastBox');
        if (remainCr === 0) {
            box.innerHTML = lang === 'en'
                ? `You have completed all <strong>${totalCr} credits</strong>. Final graduation rank: <strong>${rankName(projected)} (${projected.toFixed(2)}/4.0)</strong>.`
                : (lang === 'zh'
                    ? `你已完成全部 <strong>${totalCr} 学分</strong>，最终毕业等级为：<strong>${rankName(projected)}（${projected.toFixed(2)}/4.0）</strong>。`
                    : `Bạn đã hoàn thành đủ <strong>${totalCr} tín chỉ</strong>. Xếp loại tốt nghiệp dự kiến: <strong>${rankName(projected)} (${projected.toFixed(2)}/4.0)</strong>.`);
        } else {
            const neededPts = targetGpa * totalCr - accPts;
            const neededAvg = neededPts / remainCr;
            const eq10 = Math.min(10, Math.max(0, neededAvg * 2.25 + 0.5)).toFixed(1);

            if (neededAvg <= 0) {
                box.innerHTML = lang === 'en'
                    ? `Congrats! You have already locked in your target <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong> with <strong>${remainCr} credits</strong> remaining.`
                    : (lang === 'zh'
                        ? `恭喜！剩余 <strong>${remainCr} 学分</strong>，你已基本锁定目标等级 <strong>${rankName(targetGpa)}（≥ ${targetGpa.toFixed(2)}）</strong>。`
                        : `Chúc mừng! Bạn đã chắc suất mục tiêu <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong> dù vẫn còn <strong>${remainCr} tín chỉ</strong>.`);
            } else if (neededAvg > 4.0) {
                box.innerHTML = lang === 'en'
                    ? `With <strong>${remainCr} credits</strong> left, reaching <strong>${targetGpa.toFixed(2)}</strong> requires <strong>${neededAvg.toFixed(2)}/4.0</strong> (> 4.0). Tip: <strong>Retake 1–2 low-grade (C/D) courses</strong> to boost your cumulative GPA!`
                    : (lang === 'zh'
                        ? `剩余 <strong>${remainCr} 学分</strong>，若要达到 <strong>${targetGpa.toFixed(2)}</strong> 需平均 <strong>${neededAvg.toFixed(2)}/4.0</strong>（超过4.0）。建议：<strong>重修 1–2 门 C/D 低分课程</strong>以快速拉升总绩点！`
                        : `Với <strong>${remainCr} tín chỉ</strong> còn lại, để đạt <strong>${targetGpa.toFixed(2)}</strong> cần trung bình <strong>${neededAvg.toFixed(2)}/4.0</strong> (vượt 4.0). Mẹo thực tế: <strong>đăng ký học cải thiện 1–2 môn điểm C/D nhiều tín chỉ</strong> sẽ kéo GPA lên rất nhanh!`);
            } else {
                const status = neededAvg <= 3.2
                    ? (lang === 'en' ? 'Very achievable!' : (lang === 'zh' ? '完全可行！' : 'Rất khả thi!'))
                    : (lang === 'en' ? 'Challenging — stay focused!' : (lang === 'zh' ? '有挑战，保持专注！' : 'Cần tập trung cao độ!'));
                box.innerHTML = lang === 'en'
                    ? `Remaining: <strong>${remainCr} credits</strong>.<br>To graduate <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong>, you need an average of <strong>${neededAvg.toFixed(2)} / 4.0</strong> (~<strong>${eq10}/10</strong>). <em>${status}</em>`
                    : (lang === 'zh'
                        ? `剩余学分：<strong>${remainCr} 学分</strong>。<br>若目标 <strong>${rankName(targetGpa)}（≥ ${targetGpa.toFixed(2)}）</strong>，剩余课程需平均达到 <strong>${neededAvg.toFixed(2)} / 4.0</strong>（约 <strong>${eq10}/10</strong>）。<em>${status}</em>`
                        : `Còn lại: <strong>${remainCr} tín chỉ</strong>.<br>Để tốt nghiệp loại <strong>${rankName(targetGpa)} (≥ ${targetGpa.toFixed(2)})</strong>, bạn cần đạt trung bình tối thiểu <strong>${neededAvg.toFixed(2)} / 4.0</strong> (tương đương ~<strong>${eq10}/10</strong>). <em>${status}</em>`);
            }
        }

        try {
            localStorage.setItem('dk_gpa_state', JSON.stringify({ curGpa, doneCr, totalCr, targetGpa }));
        } catch (e) {}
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

    [gpaCurrent, gpaDone, gpaTotal, gpaTarget].forEach(el => {
        if (el) el.addEventListener('input', calculateGpa);
    });

    document.getElementById('addCourseBtn').addEventListener('click', () => {
        simCourses.push({ name: '', credits: 3, grade: 3.5 });
        renderCourses();
        calculateGpa();
    });

    courseList.addEventListener('input', e => {
        const row = e.target.closest('.course-row');
        if (!row) return;
        const idx = parseInt(row.dataset.idx, 10);
        const field = e.target.dataset.field;
        if (field === 'credits') simCourses[idx].credits = parseInt(e.target.value, 10) || 0;
        else if (field === 'grade') simCourses[idx].grade = parseFloat(e.target.value) || 0;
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
        gpaCurrent.value = 3.05;
        gpaDone.value = 85;
        gpaTotal.value = 130;
        gpaTarget.value = '3.2';
        simCourses = [];
        renderCourses();
        calculateGpa();
    });

    document.getElementById('copyGpaBtn').addEventListener('click', (e) => {
        const gpaVal = document.getElementById('gpaProjectedVal').textContent;
        const rankVal = document.getElementById('gpaRankBadge').textContent;
        const txt = `GPA dự kiến của mình: ${gpaVal}/4.0 (${rankVal}) — Tính thử miễn phí tại https://duykhanh.cv/tools/`;
        navigator.clipboard?.writeText(txt).catch(() => {});
        const btn = e.currentTarget;
        const orig = btn.textContent;
        btn.textContent = lang === 'en' ? 'Copied!' : (lang === 'zh' ? '已复制！' : 'Đã sao chép!');
        setTimeout(() => { btn.textContent = orig; }, 1800);
    });

    /* ========================================================================
       2B. FINAL EXAM TARGET CALCULATOR, AGU SCHOLARSHIP & GRAD CHECKLIST
       ======================================================================== */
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
            { label: lang === 'en' ? 'C+ / 5.5' : (lang === 'zh' ? '中等 (5.5)' : 'Đạt C+ (5.5)'), total: 5.5 },
            { label: lang === 'en' ? 'B (7.0)' : (lang === 'zh' ? '良好 B (7.0)' : 'Đạt B (7.0)'), total: 7.0 },
            { label: lang === 'en' ? 'A (8.5)' : (lang === 'zh' ? '优秀 A (8.5)' : 'Đạt A (8.5)'), total: 8.5 }
        ];

        out.innerHTML = goals.map(g => {
            const need = (g.total - mid * wMid) / wFin;
            const capped = Math.max(0, need);
            const impossible = need > 10;
            const cls = impossible ? 'is-hard' : (capped <= 7.5 ? 'is-ok' : '');
            const valText = impossible ? '> 10' : capped.toFixed(1);
            const hint = impossible
                ? (lang === 'en' ? 'Over 10' : (lang === 'zh' ? '超满分' : 'Vượt 10đ'))
                : (capped <= 5 ? (lang === 'en' ? 'Safe!' : (lang === 'zh' ? '稳妥' : 'Dễ đạt')) : (lang === 'en' ? 'Focus!' : (lang === 'zh' ? '加油' : 'Cần cố gắng')));
            return `
                <div class="exam-pill ${cls}">
                    <span>${g.label}</span>
                    <strong>${valText}</strong>
                    <small>${hint}</small>
                </div>`;
        }).join('');
    }
    if (examMid) examMid.addEventListener('input', calculateExamTargets);
    if (examWeight) examWeight.addEventListener('change', calculateExamTargets);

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
        if (cr < 15) reasons.push(lang === 'en' ? `Credits (${cr}) < 15` : (lang === 'zh' ? `学分 (${cr}) < 15` : `Số tín chỉ (${cr}) < 15 TC`));
        if (g10 < 7.0) reasons.push(lang === 'en' ? `Avg (${g10.toFixed(2)}) < 7.0` : (lang === 'zh' ? `均分 (${g10.toFixed(2)}) < 7.0` : `ĐTB (${g10.toFixed(2)}) < 7.0`));
        if (drl < 70) reasons.push(lang === 'en' ? `Training (${drl}) < 70` : (lang === 'zh' ? `德育分 (${drl}) < 70` : `ĐRL (${drl}) < 70`));
        if (hasFail) reasons.push(lang === 'en' ? 'Has course < 5.0 or disciplinary issue' : (lang === 'zh' ? '有课程低于 5.0 或违纪' : 'Có môn < 5.0 / thi lại / kỷ luật'));

        if (reasons.length) {
            box.innerHTML = lang === 'en'
                ? `<strong>Not yet eligible</strong> for AGU Merit Scholarship:<br>• ${reasons.join('<br>• ')}`
                : (lang === 'zh'
                    ? `<strong>暂未达到</strong>安江大学奖学金条件：<br>• ${reasons.join('<br>• ')}`
                    : `<strong>Chưa đủ điều kiện xét học bổng KKHT:</strong><br>• ${reasons.join('<br>• ')}`);
        } else {
            let tier = lang === 'en' ? 'Good (Khá)' : (lang === 'zh' ? '良好 (Khá)' : 'Loại Khá');
            if (g10 >= 9.0 && drl >= 90) tier = lang === 'en' ? 'Excellent (Xuất sắc)' : (lang === 'zh' ? '优秀 (Xuất sắc)' : 'Loại Xuất sắc');
            else if (g10 >= 8.0 && drl >= 80) tier = lang === 'en' ? 'Very Good (Giỏi)' : (lang === 'zh' ? '优良 (Giỏi)' : 'Loại Giỏi');

            box.innerHTML = lang === 'en'
                ? `✅ <strong>Eligible!</strong> Estimated tier: <strong>${tier}</strong> (ranked within your class/faculty quota).`
                : (lang === 'zh'
                    ? `✅ <strong>符合参评资格！</strong>预计等级：<strong>${tier}</strong>（按班级/学院名额择优评定）。`
                    : `✅ <strong>Đủ điều kiện xét Học bổng KKHT ĐHAG!</strong> Mức dự kiến: <strong>${tier}</strong> (xét từ trên xuống theo chỉ tiêu lớp/khoa).`);
        }
    }
    [scholCr, scholGpa, scholDrl, scholFail].forEach(el => {
        if (el) el.addEventListener('input', calculateScholarship);
    });

    const AGU_CHECKS = [
        { id: 'credits', vi: 'Tích lũy đủ tổng tín chỉ CTĐT (không còn môn nợ F)', en: 'Completed all required program credits (zero F grades)', zh: '修满专业全部规定学分（无挂科）' },
        { id: 'gdqp', vi: 'Hoàn thành Chứng chỉ Giáo dục Quốc phòng & An ninh (GDQP)', en: 'Completed National Defense Education certificate', zh: '完成国防安全教育证书' },
        { id: 'gdtc', vi: 'Hoàn thành đủ các học phần Giáo dục Thể chất (GDTC)', en: 'Completed Physical Education requirements', zh: '完成全部体育必修课程' },
        { id: 'lang', vi: 'Đạt Chuẩn đầu ra Ngoại ngữ (VSTEP B1 / TOEIC / IELTS theo khóa)', en: 'Met Foreign Language Exit Standard (VSTEP B1 / TOEIC / IELTS)', zh: '达到外语毕业标准（VSTEP B1 / TOEIC / IELTS）' },
        { id: 'it', vi: 'Đạt Chuẩn đầu ra Tin học (CNTT cơ bản / MOS hoặc miễn theo ngành)', en: 'Met IT Exit Standard (Basic IT / MOS / IT major waiver)', zh: '达到信息技术毕业标准' },
        { id: 'thesis', vi: 'Hoàn thành Thực tập tốt nghiệp & Khóa luận / Chuyên đề', en: 'Completed Graduation Internship & Thesis / Capstone', zh: '完成毕业实习与毕业论文/设计' },
        { id: 'admin', vi: 'Đủ Điểm rèn luyện, Sinh hoạt công dân & không nợ học phí/thư viện', en: 'Completed Training Score, Civic Week & cleared tuition/library', zh: '德育分达标、无欠缴学费及图书归还完毕' }
    ];

    let checkState = {};
    try { checkState = JSON.parse(localStorage.getItem('dk_agu_checks') || '{}'); } catch (e) {}

    function renderAguChecklist() {
        const host = document.getElementById('aguChecklist');
        if (!host) return;
        let done = 0;
        host.innerHTML = AGU_CHECKS.map(item => {
            const checked = Boolean(checkState[item.id]);
            if (checked) done++;
            return `
                <label class="agu-check-item${checked ? ' is-done' : ''}">
                    <input type="checkbox" data-check="${item.id}" ${checked ? 'checked' : ''} />
                    <span>${item[lang] || item.vi}</span>
                </label>`;
        }).join('');
        const pct = Math.round((done / AGU_CHECKS.length) * 100);
        const pctEl = document.getElementById('checkPct');
        const fillEl = document.getElementById('checkMeterFill');
        if (pctEl) pctEl.textContent = `${pct}% (${done}/${AGU_CHECKS.length})`;
        if (fillEl) fillEl.style.width = `${pct}%`;
    }

    const aguHost = document.getElementById('aguChecklist');
    if (aguHost) {
        aguHost.addEventListener('change', e => {
            const inp = e.target.closest('[data-check]');
            if (!inp) return;
            checkState[inp.dataset.check] = inp.checked;
            try { localStorage.setItem('dk_agu_checks', JSON.stringify(checkState)); } catch (err) {}
            renderAguChecklist();
        });
    }

    /* ========================================================================
       3. TOOL 02: 60s CAREER QUIZ & ROADMAP
       ======================================================================== */
    const QUIZ = [
        {
            q: { vi: '1. Khi làm đồ án nhóm, bạn thích đảm nhận phần nào nhất?', en: '1. In a group project, which part excites you most?', zh: '1. 在小组项目中，你最喜欢负责哪一部分？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Code giao diện web/app & xây dựng API chạy mượt', en: 'Building web/app UI & backend APIs', zh: '开发网页/应用界面与后端 API' } },
                { role: 'ai', text: { vi: 'Xử lý dữ liệu, huấn luyện mô hình AI / tự động hóa', en: 'Data analysis, AI models & automation workflows', zh: '数据分析、训练 AI 模型与流程自动化' } },
                { role: 'qa', text: { vi: 'Tìm lỗi ẩn, viết kịch bản test tự động bảo vệ chất lượng', en: 'Hunting edge-case bugs & writing automated tests', zh: '挖掘边界漏洞与编写自动化测试脚本' } },
                { role: 'ba', text: { vi: 'Phân tích yêu cầu, điều phối tiến độ và thuyết trình', en: 'Analyzing requirements, coordinating & presenting', zh: '需求分析、进度统筹与汇报展示' } }
            ]
        },
        {
            q: { vi: '2. Bạn thích làm việc với loại bài toán nào hơn?', en: '2. What kind of problems do you enjoy solving?', zh: '2. 你更享受解决哪类问题？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Biến ý tưởng thành sản phẩm người dùng bấm vào dùng ngay', en: 'Turning ideas into interactive products users love', zh: '把创意变成用户可直接使用的交互产品' } },
                { role: 'ai', text: { vi: 'Dự đoán xu hướng, tối ưu thuật toán & giải quyết bài toán thông minh', en: 'Predicting patterns & building intelligent assistants', zh: '趋势预测、算法优化与智能助手构建' } },
                { role: 'qa', text: { vi: 'Đảm bảo hệ thống lớn chạy ổn định 24/7 không bị sập', en: 'Keeping large systems rock-solid and regression-free', zh: '保障大型系统 24/7 稳定运行零回归' } },
                { role: 'ba', text: { vi: 'Kết nối khách hàng, doanh nghiệp với đội ngũ kỹ thuật', en: 'Bridging business stakeholders and engineering teams', zh: '连接业务方与技术研发团队' } }
            ]
        },
        {
            q: { vi: '3. Môn học hoặc kỹ năng nào khiến bạn thấy "vào guồng" nhất?', en: '3. Which subject or skill puts you in flow state?', zh: '3. 哪门课程或技能最让你进入心流状态？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Lập trình Web, TypeScript, Java, C#, Cơ sở dữ liệu', en: 'Web Dev, TypeScript, Java, C#, Databases', zh: 'Web 开发、TypeScript、Java、C# 与数据库' } },
                { role: 'ai', text: { vi: 'Python, Machine Learning, Toán xác suất, AI Agents', en: 'Python, Machine Learning, Probability, AI Agents', zh: 'Python、机器学习、概率统计与 AI 智能体' } },
                { role: 'qa', text: { vi: 'Kiểm thử phần mềm, CI/CD, Linux, Quy trình chuẩn', en: 'Software Testing, CI/CD, Linux, Quality Standards', zh: '软件测试、CI/CD、Linux 与质量规范' } },
                { role: 'ba', text: { vi: 'Quản trị dự án, Agile/Scrum, Tư duy sản phẩm & giao tiếp', en: 'Project Management, Agile/Scrum, Product & Communication', zh: '项目管理、敏捷 Scrum、产品思维与沟通' } }
            ]
        },
        {
            q: { vi: '4. Phong cách làm việc lý tưởng sau khi ra trường của bạn?', en: '4. Your ideal work style after graduation?', zh: '4. 毕业后你理想的工作方式是？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Xây dựng sản phẩm số trọn vẹn từ đầu tới cuối', en: 'Shipping complete digital products end-to-end', zh: '端到端交付完整的数字产品' } },
                { role: 'ai', text: { vi: 'Nghiên cứu công nghệ mới, tự động hóa công việc lặp lại', en: 'Exploring cutting-edge AI & automating manual work', zh: '探索前沿 AI 技术并自动化重复流程' } },
                { role: 'qa', text: { vi: 'Tỉ mỉ, có hệ thống, giữ vai trò "người gác cổng" chất lượng', en: 'Detail-oriented, systematic quality gatekeeper', zh: '严谨细致，担任产品质量守门人' } },
                { role: 'ba', text: { vi: 'Dẫn dắt cuộc họp, hoạch định kế hoạch và làm việc với con người', en: 'Leading meetings, planning & empowering people', zh: '主导会议规划，驱动团队协同成长' } }
            ]
        },
        {
            q: { vi: '5. Nếu có 1 tuần rảnh, bạn sẽ thử làm gì trước?', en: '5. With one free week, what would you build first?', zh: '5. 如果有一周空闲时间，你会先尝试做什么？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Làm 1 website portfolio / ứng dụng web deploy live', en: 'Build and deploy a live web app / portfolio', zh: '开发并上线一个个人网站或 Web 应用' } },
                { role: 'ai', text: { vi: 'Tạo Chatbot AI hoặc workflow tự động gửi báo cáo', en: 'Build an AI chatbot or automated workflow pipeline', zh: '搭建 AI 聊天机器人或自动化报表工作流' } },
                { role: 'qa', text: { vi: 'Viết script tự động test website & cấu hình GitHub Actions', en: 'Write E2E test scripts & GitHub Actions CI', zh: '编写端到端测试脚本与 GitHub Actions' } },
                { role: 'ba', text: { vi: 'Vẽ wireframe sản phẩm, khảo sát người dùng & viết tài liệu', en: 'Design product wireframes, interview users & write specs', zh: '绘制产品原型、用户调研并撰写需求文档' } }
            ]
        },
        {
            q: { vi: '6. Mục tiêu lớn nhất trong 2 năm đầu đi làm của bạn?', en: '6. Your #1 goal in your first 2 years of working?', zh: '6. 工作前两年的核心目标是什么？' },
            opts: [
                { role: 'fullstack', text: { vi: 'Trở thành kỹ sư Full-Stack vững tay, tự xây được hệ thống lớn', en: 'Become a strong Full-Stack Engineer building scalable apps', zh: '成长为能独立构建大型系统的全栈工程师' } },
                { role: 'ai', text: { vi: 'Chuyên gia AI ứng dụng & Tự động hóa cho doanh nghiệp', en: 'Become an Applied AI & Automation Specialist', zh: '成为企业级应用 AI 与自动化专家' } },
                { role: 'qa', text: { vi: 'Kỹ sư QA Automation / DevOps chuẩn công ty quốc tế', en: 'Become an international-standard QA Automation Engineer', zh: '成为国际水准的自动化测试 / 质量工程师' } },
                { role: 'ba', text: { vi: 'Trở thành BA / Scrum Master / Điều phối dự án CNTT', en: 'Become a BA / Scrum Master / IT Project Coordinator', zh: '成长为业务分析师 / Scrum Master / 项目协调人' } }
            ]
        }
    ];

    const ROLES = {
        fullstack: {
            title: { vi: 'Full-Stack Software Engineer', en: 'Full-Stack Software Engineer', zh: '全栈软件工程师 (Full-Stack)' },
            desc: {
                vi: 'Bạn có tư duy xây dựng sản phẩm thực tế rất tốt — hợp làm việc ở các công ty phần mềm quốc tế (như Endava) hoặc xây dựng sản phẩm web/SaaS độc lập.',
                en: 'You have strong product-building instincts — ideal for international software engineering firms or shipping full-stack web products.',
                zh: '你具备出色的产品实现思维，非常适合国际软件工程企业或独立打造全栈 Web 产品。'
            },
            s1: { vi: 'Nắm chắc HTML/CSS, TypeScript, Git & 1 ngôn ngữ Backend (Node.js / Java / C#).', en: 'Master HTML/CSS, TypeScript, Git & 1 Backend stack (Node.js / Java / C#).', zh: '夯实 HTML/CSS、TypeScript、Git 及一门后端语言（Node.js / Java / C#）。' },
            s2: { vi: 'Làm chủ REST API, PostgreSQL, xác thực người dùng & deploy live trên Vercel/GitHub.', en: 'Master REST APIs, PostgreSQL, Auth & live cloud deployments.', zh: '掌握 REST API、PostgreSQL、鉴权并完成线上部署。' },
            s3: { vi: 'Hoàn thiện 2–3 dự án thực tế có Live Demo, tối ưu CV tiếng Anh & ứng tuyển Fresher/Junior.', en: 'Ship 2–3 live demo projects, polish your English CV & apply for Fresher/Junior roles.', zh: '打磨 2–3 个可访问的线上项目，完善英文简历并投递校招岗位。' }
        },
        ai: {
            title: { vi: 'AI & Workflow Automation Engineer', en: 'AI & Workflow Automation Engineer', zh: 'AI 与流程自动化工程师' },
            desc: {
                vi: 'Thế mạnh của bạn nằm ở dữ liệu, mô hình AI và tự động hóa quy trình — đây là nhóm vị trí tăng trưởng nhanh nhất hiện nay cả ở doanh nghiệp lẫn nghiên cứu.',
                en: 'Your strength shines in data, AI models, and workflow automation — one of the fastest-growing specializations in enterprise tech today.',
                zh: '你的优势在于数据、AI 模型与流程自动化，是目前企业与科研领域需求增长最快的黄金赛道。'
            },
            s1: { vi: 'Thành thạo Python, xử lý dữ liệu, REST API & nền tảng Power Automate / n8n.', en: 'Master Python, data handling, REST APIs & Power Automate / n8n.', zh: '精通 Python、数据处理、REST API 及 Power Automate / n8n。' },
            s2: { vi: 'Thực hành LLM API (Gemini), RAG / GraphRAG, Computer Vision (YOLO) trên dữ liệu thật.', en: 'Build with LLM APIs (Gemini), RAG / GraphRAG & Computer Vision on real datasets.', zh: '基于真实数据实践大模型 API（Gemini）、RAG 与计算机视觉。' },
            s3: { vi: 'Đóng gói 1 sản phẩm AI có giao diện web demo + bài viết kỹ thuật trên GitHub/LinkedIn.', en: 'Package a live AI web demo + technical write-up on GitHub/LinkedIn.', zh: '封装至少 1 个带 Web 演示的 AI 应用并在 GitHub/LinkedIn 输出技术文章。' }
        },
        qa: {
            title: { vi: 'QA & Test Automation Engineer', en: 'QA & Test Automation Engineer', zh: 'QA 与自动化测试工程师' },
            desc: {
                vi: 'Bạn có sự cẩn trọng, tư duy hệ thống và kỷ luật chất lượng cao — vị trí rất được săn đón tại các tập đoàn phần mềm châu Âu/Mỹ và có lộ trình thăng tiến cực vững.',
                en: 'Your systematic rigor makes you a natural quality guardian — highly sought after at global engineering firms with a rock-solid career ladder.',
                zh: '你严谨且富有系统思维，深受欧美软件企业青睐，拥有非常稳健的职业晋升路径。'
            },
            s1: { vi: 'Nắm vững quy trình SDLC, viết Test Case, kiểm thử API (Postman) & SQL cơ bản.', en: 'Master SDLC, Test Case design, API testing (Postman) & SQL basics.', zh: '掌握 SDLC、测试用例设计、Postman 接口测试与基础 SQL。' },
            s2: { vi: 'Học Automation Testing (Playwright / Selenium / JCAT) bằng TypeScript hoặc Java.', en: 'Learn Test Automation (Playwright / Selenium) with TypeScript or Java.', zh: '学习基于 TypeScript 或 Java 的 Playwright / Selenium 自动化测试。' },
            s3: { vi: 'Tích hợp test tự động vào GitHub Actions CI/CD và chuẩn bị chứng chỉ ISTQB Foundation.', en: 'Integrate automated tests into GitHub Actions CI/CD & prep ISTQB Foundation.', zh: '将自动化测试接入 GitHub Actions CI/CD 并备考 ISTQB 认证。' }
        },
        ba: {
            title: { vi: 'Business Analyst / IT Project Coordinator', en: 'Business Analyst / IT Project Coordinator', zh: '业务分析师 / IT 项目协调人' },
            desc: {
                vi: 'Bạn nổi bật về giao tiếp, tổ chức và tư duy kết nối kinh doanh – công nghệ. Đây là cầu nối quan trọng giúp dự án công nghệ thành công và dễ tiến lên Product/Delivery Manager.',
                en: 'You excel at communication, organization, and bridging business with tech — a high-impact path toward Product or Delivery Manager.',
                zh: '你擅长沟通组织与连接业务与技术，是迈向产品经理与交付经理的高价值路径。'
            },
            s1: { vi: 'Học cách phân tích yêu cầu, vẽ User Flow / Wireframe (Figma) & viết User Story chuẩn.', en: 'Learn requirements elicitation, User Flows / Wireframes (Figma) & User Stories.', zh: '学习需求拆解、Figma 流程图绘制与规范 User Story 编写。' },
            s2: { vi: 'Làm chủ công cụ quản trị (Jira, Planner, Excel/Power BI) & quy trình Agile/Scrum.', en: 'Master delivery tools (Jira, Planner, Excel) & Agile/Scrum ceremonies.', zh: '熟练使用 Jira、Planner、数据分析及敏捷 Scrum 流程。' },
            s3: { vi: 'Luyện chứng chỉ Professional Scrum Master (PSM I) & xây dựng 2 case study phân tích sản phẩm.', en: 'Prepare for Professional Scrum Master (PSM I) & build 2 product case studies.', zh: '备考 Professional Scrum Master (PSM I) 并完成 2 份产品分析案例。' }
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
                    ${item.opts.map((opt, oi) => `
                        <button type="button" class="quiz-opt${quizAnswers[qi] === opt.role ? ' is-selected' : ''}" data-qi="${qi}" data-role="${opt.role}">
                            ${opt.text[lang]}
                        </button>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    quizHost.addEventListener('click', e => {
        const btn = e.target.closest('.quiz-opt');
        if (!btn) return;
        quizAnswers[parseInt(btn.dataset.qi, 10)] = btn.dataset.role;
        renderQuiz();
    });

    document.getElementById('calcCareerBtn').addEventListener('click', () => {
        const counts = { fullstack: 0, ai: 0, qa: 0, ba: 0 };
        Object.values(quizAnswers).forEach(r => { if (counts[r] !== undefined) counts[r]++; });
        const totalAnswered = Object.values(counts).reduce((a, b) => a + b, 0);
        const bestKey = totalAnswered === 0
            ? 'fullstack'
            : Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
        const role = ROLES[bestKey];
        const resBox = document.getElementById('careerResultBox');
        resBox.classList.remove('hidden');
        resBox.innerHTML = `
            <span class="card-kicker">${lang === 'en' ? 'RECOMMENDED CAREER PATH' : (lang === 'zh' ? '最推荐的职业方向' : 'HƯỚNG ĐI PHÙ HỢP NHẤT VỚI BẠN')}</span>
            <h3 class="card-title" style="margin-bottom:8px">${role.title[lang]}</h3>
            <p class="card-sub" style="margin-bottom:14px">${role.desc[lang]}</p>
            <div class="roadmap-steps">
                <div class="roadmap-step"><span>01 · 0–3M</span><strong>${lang === 'en' ? 'Foundations' : (lang === 'zh' ? '夯实基础' : 'Nền tảng vững')}</strong><p>${role.s1[lang]}</p></div>
                <div class="roadmap-step"><span>02 · 3–6M</span><strong>${lang === 'en' ? 'Real Projects' : (lang === 'zh' ? '实战进阶' : 'Thực chiến dự án')}</strong><p>${role.s2[lang]}</p></div>
                <div class="roadmap-step"><span>03 · 6–12M</span><strong>${lang === 'en' ? 'Job Ready' : (lang === 'zh' ? '求职冲刺' : 'Sẵn sàng đi làm')}</strong><p>${role.s3[lang]}</p></div>
            </div>
        `;
        resBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });

    document.getElementById('resetCareerBtn').addEventListener('click', () => {
        Object.keys(quizAnswers).forEach(k => delete quizAnswers[k]);
        document.getElementById('careerResultBox').classList.add('hidden');
        renderQuiz();
    });

    /* ========================================================================
       4. TOOL 03: PRACTICAL WORK & INTERVIEW ENGLISH (WITH WEB SPEECH AUDIO)
       ======================================================================== */
    const ENG_PHRASES = [
        { cat: 'interview', en: "I'm a final-year IT student passionate about building practical web and AI solutions.", vi: 'Em là sinh viên năm cuối CNTT, đam mê xây dựng các giải pháp web và AI ứng dụng thực tế.', zh: '我是一名信息技术大四学生，热衷于构建实用的 Web 与 AI 解决方案。' },
        { cat: 'interview', en: "In my capstone project, I designed the backend API and reduced manual processing time by 50%.", vi: 'Trong đồ án tốt nghiệp, em thiết kế API backend và giúp giảm 50% thời gian xử lý thủ công.', zh: '在毕业设计中，我负责后端 API 设计，将人工处理时间减少了 50%。' },
        { cat: 'interview', en: "When I face an unfamiliar bug, I reproduce it systematically, check logs, and document the root cause.", vi: 'Khi gặp lỗi lạ, em tái hiện có hệ thống, kiểm tra log và ghi chép lại nguyên nhân gốc rễ.', zh: '遇到陌生 Bug 时，我会系统复现、排查日志并记录根本原因。' },
        { cat: 'email', en: "I hope this email finds you well. I am writing to follow up on my internship application.", vi: 'Chúc anh/chị ngày tốt lành. Em viết thư này để cập nhật về hồ sơ ứng tuyển thực tập của mình.', zh: '您好，写信是想跟进一下我此前的实习申请进度。' },
        { cat: 'email', en: "Please find attached my updated CV and portfolio link for your review.", vi: 'Em xin gửi đính kèm CV mới nhất cùng link portfolio để anh/chị xem xét.', zh: '随信附上我最新的简历与作品集链接，供您审阅。' },
        { cat: 'email', en: "Thank you for your time and feedback. I look forward to hearing from you.", vi: 'Cảm ơn anh/chị đã dành thời gian và góp ý. Em rất mong nhận được phản hồi.', zh: '感谢您的宝贵时间与反馈，期待您的回复。' },
        { cat: 'standup', en: "Yesterday I completed the login API. Today I will integrate unit tests. No blockers so far.", vi: 'Hôm qua mình xong API đăng nhập. Hôm nay mình tích hợp unit test. Hiện chưa có vướng mắc.', zh: '昨天完成了登录接口，今天将编写单元测试，目前没有阻塞项。' },
        { cat: 'standup', en: "Could we align on the acceptance criteria before I start implementing this ticket?", vi: 'Mình có thể thống nhất tiêu chí nghiệm thu trước khi bắt đầu làm task này không?', zh: '在我开始开发这个任务前，我们可以先对齐一下验收标准吗？' },
        { cat: 'cv', en: "Engineered a responsive web portal serving 500+ users with automated CI/CD deployment.", vi: 'Xây dựng cổng web tương thích di động phục vụ 500+ người dùng với quy trình CI/CD tự động.', zh: '开发支持 500+ 用户的响应式 Web 门户，并配置自动化 CI/CD 部署。' },
        { cat: 'cv', en: "Collaborated in an Agile Scrum team to deliver features ahead of release deadlines.", vi: 'Phối hợp trong nhóm Agile Scrum bàn giao tính năng đúng và sớm hơn hạn release.', zh: '在敏捷 Scrum 团队中高效协作，提前高质量交付版本功能。' }
    ];

    let currentEngCat = 'all';
    const engGrid = document.getElementById('engCardsGrid');

    function speakText(text) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US';
        u.rate = 0.94;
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
                <div class="eng-card__top">
                    <span class="eng-card__tag">${p.cat}</span>
                </div>
                <div class="eng-card__en">${p.en}</div>
                <div class="eng-card__tr">${lang === 'zh' ? p.zh : p.vi}</div>
                <div class="eng-card__actions">
                    <button type="button" class="btn-sm" data-speak="${idx}">${listenLbl}</button>
                    <button type="button" class="btn-sm" data-copy="${idx}">${copyLbl}</button>
                </div>
            </article>
        `).join('');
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
        if (sp) {
            const item = items[parseInt(sp.dataset.speak, 10)];
            if (item) speakText(item.en);
            return;
        }
        const cp = e.target.closest('[data-copy]');
        if (cp) {
            const item = items[parseInt(cp.dataset.copy, 10)];
            if (item) {
                navigator.clipboard?.writeText(item.en).catch(() => {});
                const orig = cp.textContent;
                cp.textContent = '✓';
                setTimeout(() => { cp.textContent = orig; }, 1200);
            }
        }
    });

    /* ========================================================================
       5. TOOL 04: SMART CLIENT-SIDE STUDENT CHATBOT
       ======================================================================== */
    const chatBox = document.getElementById('chatMessages');
    const chatChips = document.getElementById('chatQuickChips');

    const QUICK_PROMPTS = {
        vi: [
            'Làm sao kéo GPA lên loại Giỏi?',
            'Sinh viên năm 3–4 chuẩn bị CV thế nào?',
            'Lộ trình học Full-Stack / AI từ con số 0?',
            'Mẹo phỏng vấn thực tập IT?',
            'Học tiếng Anh đi làm sao cho hiệu quả?',
            'Liên hệ hỏi trực tiếp anh Khánh?'
        ],
        en: [
            'How can I raise my GPA to Very Good?',
            'How should a senior student write a strong CV?',
            'Full-Stack / AI roadmap from scratch?',
            'Tips for IT internship interviews?',
            'How to practice workplace English?'
        ],
        zh: [
            '如何把 GPA 提升到优良？',
            '大三大四学生如何写出高分简历？',
            '零基础学习全栈 / AI 的路线图？',
            'IT 实习面试有哪些实用技巧？',
            '如何高效练习职场英语？'
        ]
    };

    function appendMsg(html, who) {
        const div = document.createElement('div');
        div.className = `chat-msg chat-msg--${who}`;
        div.innerHTML = html;
        chatBox.appendChild(div);
        chatBox.scrollTop = chatBox.scrollHeight;
    }

    function getBotReply(raw) {
        const q = raw.toLowerCase();
        if (/học bổng|kkht|rèn luyện|drl|奖学金/.test(q)) {
            return lang === 'en'
                ? '<strong>AGU Merit Scholarship Checklist:</strong> Complete at least <strong>15 credits</strong> in the semester, semester average <strong>≥ 7.0/10</strong>, training score <strong>≥ 70</strong>, and <strong>no course below 5.0</strong> on first attempt. Test your exact eligibility in the <strong>Scholarship &amp; Grad</strong> tab!'
                : (lang === 'zh'
                    ? '<strong>安江大学奖学金要点：</strong>单学期至少修满 <strong>15学分</strong>、均分 <strong>≥ 7.0/10</strong>、德育分 <strong>≥ 70</strong> 且无首次不及格课程。点击上方 <strong>奖学金与毕业</strong> 标签立即自测！'
                    : '<strong>Điều kiện xét Học bổng KKHT ĐHAG:</strong> Tối thiểu <strong>15 tín chỉ/học kỳ</strong>, ĐTB học kỳ <strong>≥ 7.0</strong> (Khá) / <strong>≥ 8.0</strong> (Giỏi) / <strong>≥ 9.0</strong> (Xuất sắc), điểm rèn luyện <strong>≥ 70</strong> và <strong>không có môn dưới 5.0</strong> lần thi đầu. Bạn bấm tab <strong>Học bổng &amp; Ra trường</strong> để kiểm tra ngay nhé!');
        }
        if (/gpa|điểm|giỏi|xuất sắc|tín chỉ|bằng|绩点|学分/.test(q)) {
            return lang === 'en'
                ? '<strong>GPA Strategy:</strong> Focus first on high-credit courses (3–4 credits) and retake any D/C core course if your university replaces the old grade. Switch to the <strong>GPA Forecast</strong> tab above to compute the exact average you need for remaining credits!'
                : (lang === 'zh'
                    ? '<strong>提升 GPA 策略：</strong>优先攻克高学分（3–4学分）核心课，若学校允许覆盖旧成绩，重修 1–2 门低分课提分最快！你可以立即切换到上方 <strong>GPA 与毕业预测</strong> 标签精确计算。'
                    : '<strong>Mẹo kéo GPA thực tế:</strong> Tập trung tối đa vào các môn <strong>3–4 tín chỉ</strong> (trọng số lớn) và ưu tiên học cải thiện 1–2 môn điểm D/C nếu trường cho lấy điểm cao nhất. Bạn hãy bấm sang tab <strong>Tính GPA &amp; Dự báo</strong> ở trên để xem chính xác mức điểm cần đạt cho các kỳ còn lại nhé!');
        }
        if (/cv|hồ sơ|resume|năm 3|năm 4|简历/.test(q)) {
            return lang === 'en'
                ? '<strong>Winning Student CV Formula:</strong> Keep it to <strong>1 clean page</strong>, highlight <strong>2–3 live projects</strong> with GitHub + Demo links (instead of listing 20 basic skills), quantify impact (e.g. "reduced manual work by 40%"), and attach your LinkedIn + Portfolio URL.'
                : (lang === 'zh'
                    ? '<strong>高分学生简历公式：</strong>精简至 <strong>1页</strong>，重点展示 <strong>2–3个可访问的线上项目</strong>（附 GitHub + Demo 链接），用数字量化成果，并附上个人网站与 LinkedIn。'
                    : '<strong>Công thức CV sinh viên nổi bật:</strong> Gói gọn trong <strong>1 trang duy nhất</strong>, tập trung vào <strong>2–3 dự án có link Demo/GitHub chạy thật</strong> (thay vì liệt kê 20 công nghệ chỉ biết sơ), lượng hóa kết quả (VD: giảm 40% thao tác thủ công) và đính kèm link Portfolio cá nhân.');
        }
        if (/lộ trình|roadmap|full-stack|fullstack|ai|từ đầu|con số 0|路线|全栈/.test(q)) {
            return lang === 'en'
                ? '<strong>12-Month Practical Roadmap:</strong><br>1) <strong>Months 1–3:</strong> Master Git + 1 main language (TypeScript or Python) + SQL.<br>2) <strong>Months 4–6:</strong> Build 2 real web/AI apps and deploy them live.<br>3) <strong>Months 7–12:</strong> Practice English + automated testing + apply for internships. Try our <strong>60s Career Quiz</strong> tab for a personalized plan!'
                : (lang === 'zh'
                    ? '<strong>12个月实战路线：</strong><br>1) <strong>1–3月：</strong>精通 Git + 1门主力语言（TypeScript 或 Python）+ SQL。<br>2) <strong>4–6月：</strong>做出 2 个真实 Web/AI 项目并部署上线。<br>3) <strong>7–12月：</strong>练习英语与自动化测试并投递实习。建议点击上方 <strong>职业方向与路线</strong> 做 60 秒测评！'
                    : '<strong>Lộ trình 12 tháng thực chiến:</strong><br>1) <strong>Tháng 1–3:</strong> Chắc nền tảng Git + 1 ngôn ngữ chính (TypeScript hoặc Python) + SQL.<br>2) <strong>Tháng 4–6:</strong> Tự làm 2 sản phẩm web/AI chạy thật và deploy công khai.<br>3) <strong>Tháng 7–12:</strong> Luyện tiếng Anh giao tiếp công việc + làm bài test phỏng vấn. Bạn bấm sang tab <strong>Gợi ý Nghề &amp; Lộ trình</strong> làm trắc nghiệm 60 giây nhé!');
        }
        if (/phỏng vấn|thực tập|interview|intern|面试|实习/.test(q)) {
            return lang === 'en'
                ? '<strong>Internship Interview Tips:</strong> Prepare a crisp 60-second English self-introduction, know every line of your 2 best projects (architecture, trade-offs, hardest bug you fixed), and always ask 2 thoughtful questions about the team at the end.'
                : (lang === 'zh'
                    ? '<strong>实习面试秘诀：</strong>准备 60 秒流利英文自我介绍，吃透自己最核心的 2 个项目（架构、难点与排查过的最大 Bug），并在结尾向面试官提出 2 个高质量问题。'
                    : '<strong>Mẹo phỏng vấn thực tập ghi điểm:</strong> Chuẩn bị phần giới thiệu 60 giây gọn sắc (có bản tiếng Anh), nắm thật sâu kiến trúc &amp; lỗi khó nhất bạn từng tự sửa trong 2 dự án nổi bật, và cuối buổi hãy hỏi ngược lại 2 câu thông minh về quy trình làm việc của team.');
        }
        if (/tiếng anh|english|ielts|toeic|phát âm|英语/.test(q)) {
            return lang === 'en'
                ? '<strong>Practical Work English:</strong> Don\'t wait for perfection — practice 15 minutes daily speaking aloud interview answers, daily standup updates, and reading technical docs. Open the <strong>Work English</strong> tab above (with free voice playback) or try <a href="https://mekong-english-aii.vercel.app/" target="_blank" style="color:var(--accent);text-decoration:underline">MEKONG English AI ↗</a>!'
                : (lang === 'zh'
                    ? '<strong>职场英语高效练法：</strong>每天坚持 15 分钟大声跟读面试回答、站会汇报与技术文档。欢迎使用上方 <strong>职场与面试英语</strong>（带免费语音朗读），或体验 <a href="https://mekong-english-aii.vercel.app/" target="_blank" style="color:var(--accent);text-decoration:underline">MEKONG English AI ↗</a>！'
                    : '<strong>Học tiếng Anh đi làm thực tế:</strong> Dành 15 phút mỗi ngày đọc to các mẫu câu phỏng vấn, viết email và họp Daily Standup. Bạn mở tab <strong>Tiếng Anh Công sở</strong> (có nút nghe phát âm chuẩn) hoặc luyện thêm tại <a href="https://mekong-english-aii.vercel.app/" target="_blank" style="color:var(--accent);text-decoration:underline">MEKONG English AI ↗</a> nhé!');
        }
        if (/khánh|zalo|liên hệ|mentor|contact|联系/.test(q)) {
            return lang === 'en'
                ? 'You can connect directly with <strong>Nguyen Duy Khanh</strong> via <a href="https://zalo.me/0857484886" target="_blank" style="color:var(--accent);text-decoration:underline">Zalo (0857 484 886) ↗</a>, <a href="https://www.linkedin.com/in/khanhnguyen-it/" target="_blank" style="color:var(--accent);text-decoration:underline">LinkedIn ↗</a>, or email <strong>ndkhanh484886@gmail.com</strong>.'
                : (lang === 'zh'
                    ? '欢迎直接通过 <a href="https://zalo.me/0857484886" target="_blank" style="color:var(--accent);text-decoration:underline">Zalo (0857 484 886) ↗</a>、<a href="https://www.linkedin.com/in/khanhnguyen-it/" target="_blank" style="color:var(--accent);text-decoration:underline">LinkedIn ↗</a> 或邮箱 <strong>ndkhanh484886@gmail.com</strong> 联系阮维庆。'
                    : 'Bạn có thể nhắn trực tiếp anh <strong>Nguyễn Duy Khánh</strong> qua <a href="https://zalo.me/0857484886" target="_blank" style="color:var(--accent);text-decoration:underline">Zalo (0857 484 886) ↗</a>, <a href="https://www.facebook.com/duykhanhit15/" target="_blank" style="color:var(--accent);text-decoration:underline">Facebook ↗</a> hoặc email <strong>ndkhanh484886@gmail.com</strong> nhé!');
        }
        return lang === 'en'
            ? 'Great question! Try asking me about <strong>GPA forecast</strong>, <strong>Student CV</strong>, <strong>Full-Stack / AI roadmap</strong>, <strong>Internship interviews</strong>, or <strong>Workplace English</strong> — or click any quick chip above!'
            : (lang === 'zh'
                ? '好问题！你可以问我关于 <strong>GPA 预测</strong>、<strong>简历写作</strong>、<strong>全栈/AI 路线图</strong>、<strong>实习面试</strong> 或 <strong>职场英语</strong>，也可以直接点击上方的快捷问题！'
                : 'Câu hỏi rất hay! Bạn có thể hỏi mình về <strong>cách kéo GPA</strong>, <strong>viết CV sinh viên</strong>, <strong>lộ trình Full-Stack / AI</strong>, <strong>mẹo phỏng vấn thực tập</strong>, hoặc <strong>tiếng Anh công sở</strong> — hoặc bấm vào các nút gợi ý phía trên nhé!');
    }

    function renderChatQuickChips() {
        const list = QUICK_PROMPTS[lang] || QUICK_PROMPTS.vi;
        chatChips.innerHTML = list.map(q => `<button type="button" class="chip-btn" data-q="${q.replace(/"/g, '&quot;')}">${q}</button>`).join('');
    }

    function handleAsk(text) {
        const clean = text.trim();
        if (!clean) return;
        appendMsg(clean.replace(/</g, '&lt;'), 'user');
        setTimeout(() => appendMsg(getBotReply(clean), 'bot'), 120);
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

    // Boot
    applyTheme(theme);
    renderCourses();
    switchLang(lang);
    appendMsg(
        lang === 'en'
            ? 'Hi! I\'m <strong>DK Student Assistant</strong>. Ask me anything about graduation GPA, career roadmaps, CVs, internships, or workplace English!'
            : (lang === 'zh'
                ? '你好！我是 <strong>DK 学生助手</strong>。欢迎随时向我咨询毕业 GPA、职业路线、简历、实习面试或职场英语！'
                : 'Chào bạn! Mình là <strong>DK Assistant</strong> — trợ lý miễn phí dành cho sinh viên. Bạn muốn hỏi về <strong>GPA tốt nghiệp</strong>, <strong>lộ trình nghề nghiệp</strong>, <strong>viết CV</strong>, hay <strong>tiếng Anh phỏng vấn</strong>?'),
        'bot'
    );
})();
