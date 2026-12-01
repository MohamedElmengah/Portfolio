(() => {
  'use strict';

  // 1. Intro Overlay
  const introOverlay = document.getElementById('intro-overlay');
  const skipIntroBtn = document.getElementById('skip-intro');
  const dismissIntro = () => introOverlay?.classList.add('hidden');
  skipIntroBtn?.addEventListener('click', dismissIntro);
  setTimeout(dismissIntro, 1800);

  // 2. Bilingual Translations (EN / AR)
  const i18n = {
    en: {
      skip: 'Skip Intro →',
      nav_home: 'Home',
      nav_work: 'Projects',
      nav_lab: 'AI Lab',
      nav_exp: 'Experience',
      nav_skills: 'Skills & Certs',
      nav_contact: 'Contact',
      hero_badge: 'AWS ML Trainee @ DEPI · Open to AI / ML / Data Roles',
      hero_title_1: 'I engineer AI systems',
      hero_title_2: 'that reason, retrieve & scale.',
      hero_subtitle:
        "I'm <strong>Mohamed Elmengah</strong> — a Computer Science student & AI/ML Engineer focused on RAG architectures, multi-agent LLM pipelines, cloud ML on AWS, and data analytics with Microsoft Fabric.",
      hero_cta_work: 'Explore My Work',
      hero_cta_lab: 'Interactive AI Lab',
      metric_prod: 'Production AI Systems',
      metric_certs: 'Industry Certifications',
      metric_training: 'ITI & IctHub Training',
      work_title: 'Systems Built From Scratch',
      work_desc:
        'Real-world AI applications combining retrieval-augmented generation, multi-LLM consensus, and cross-platform delivery.',
      proj1_desc:
        'An AI-powered study planner and RAG knowledge assistant that turns any PDF, lecture notes, or learning goal into a structured daily roadmap with paired topics, active-recall quizzes, XP, and streaks. Built with automatic multi-provider LLM failover (Gemini → Groq → OpenRouter).',
      proj2_desc:
        'A Manifest V3 Chrome Extension engineered with a 3-Agent Hybrid Consensus Pipeline (Gemini + dual Groq LLMs) to analyze and solve online MCQs with high reliability and strict per-tab state isolation.',
      meta_arch: 'ARCHITECTURE',
      meta_stack: 'TECH STACK',
      btn_live: 'Live App ↗',
      lab_title: 'Inside My AI Pipelines',
      lab_desc: 'Click through the 5 engineering stages behind my RAG & Multi-Agent architectures.',
      lab_s1: 'Ingest',
      lab_s2: 'Embed & Index',
      lab_s3: 'Retrieve',
      lab_s4: 'Multi-Agent',
      lab_s5: 'Deliver',
      exp_title: 'Engineering Journey',
      exp_iti_1: 'Completed an intensive 90-hour training program covering Machine Learning, Deep Learning, and AI Math.',
      exp_iti_2: 'Applied ML techniques through hands-on projects and earned official ITI certification.',
      exp_depi_1: 'Training in machine learning engineering fundamentals, AWS cloud services, and practical AI solution development.',
      exp_depi_2: 'Building hands-on ML workflows in an AWS-focused engineering track.',
      exp_ict_1: 'Completed a 60-hour practical Flutter and Dart training program.',
      exp_ict_2: 'Built responsive UI screens and interactive mobile application exercises.',
      exp_out_1: 'Contributed to AI data annotation and quality evaluation workflows supporting training data for AI/ML systems.',
      exp_edu_1: 'Core focus on algorithms, data structures, software engineering, data analysis, and artificial intelligence.',
      skills_title: 'Skills & Certifications',
      filter_all: 'All (8)',
      filter_cloud: 'Cloud & Data',
      filter_ai: 'AI & ML',
      filter_code: 'Programming',
      contact_title: 'Ready for AI, ML & Data Engineering Roles',
      contact_desc:
        'Based in Tanta, Egypt (flexible to relocate to Cairo or remote). Reach out for internships, entry-level AI/ML/Data Engineer roles, or collaborative AI builds.',
      guide_welcome:
        "Hi! I'm Mohamed's interactive portfolio guide. Ask about his RAG projects, AWS/Fabric certs, or availability!",
      guide_placeholder: 'Ask anything about Mohamed...',
      guide_teaser: 'How can I assist you?',
    },
    ar: {
      skip: 'تخطي المقدمة ←',
      nav_home: 'الرئيسية',
      nav_work: 'المشاريع',
      nav_lab: 'مختبر الـ AI',
      nav_exp: 'الخبرات',
      nav_skills: 'المهارات والشهادات',
      nav_contact: 'تواصل معي',
      hero_badge: 'متدرب AWS ML في DEPI · متاح لفرص AI / ML / Data',
      hero_title_1: 'أبني أنظمة ذكاء اصطناعي',
      hero_title_2: 'تفهم، تسترجع، وتعمل بكفاءة.',
      hero_subtitle:
        'أنا <strong>محمد المنجاح</strong> — طالب علوم حاسب ومهندس AI & ML، متخصص في أنظمة الـ RAG، وتطبيقات الـ Multi-Agent، وتعلم الآلة على AWS وتحليل البيانات بـ Microsoft Fabric.',
      hero_cta_work: 'شاهد أعمالي',
      hero_cta_lab: 'جرّب مختبر الـ AI',
      metric_prod: 'أنظمة AI منشورة فعلياً',
      metric_certs: 'شهادات مهنية وتقنية',
      metric_training: 'ساعات تدريب ITI و IctHub',
      work_title: 'مشاريع مبنية من الصفر',
      work_desc:
        'تطبيقات ذكاء اصطناعي حقيقية تجمع بين الـ RAG، وتوافق النماذج المتعددة، وتجربة مستخدم سريعة.',
      proj1_desc:
        'منصة ومساعد مذاكرة ذكي يعتمد على الـ RAG لتحويل أي ملف PDF أو محاضرات إلى خطة يومية منظمة مع اختبارات تفاعلية ونظام نقاط وStreak، مع تبديل تلقائي بين نماذج Gemini و Groq و OpenRouter.',
      proj2_desc:
        'إضافة كروم (Manifest V3) مدعومة بنظام توافق ثلاثي الوكلاء (Gemini + نموذجي Groq) لحل أسئلة الاختيار من متعدد بدقة عالية وعزل كامل لكل تبويب.',
      meta_arch: 'البنية التقنية',
      meta_stack: 'التقنيات المستخدمة',
      btn_live: 'التطبيق المباشر ↗',
      lab_title: 'كيف تعمل أنظمة الـ AI الخاصة بي',
      lab_desc: 'تصفح المراحل الخمس لبناء أنظمة الـ RAG والوكلاء الأذكياء في مشاريعي.',
      lab_s1: 'الاستيعاب',
      lab_s2: 'التضمين والفهرسة',
      lab_s3: 'الاسترجاع',
      lab_s4: 'تعدد الوكلاء',
      lab_s5: 'التسليم',
      exp_title: 'المسيرة الهندسية والتعليمية',
      exp_iti_1: 'إتمام تدريب مكثف لمدة 90 ساعة في تعلم الآلة والتعلم العميق ورياضيات الذكاء الاصطناعي.',
      exp_iti_2: 'تطبيق تقنيات ML في مشاريع عملية والحصول على شهادة ITI المعتمدة.',
      exp_depi_1: 'تدريب عملي في هندسة تعلم الآلة وخدمات AWS السحابية وبناء حلول AI.',
      exp_depi_2: 'تطوير مشاريع ML تطبيقية ضمن مسار مهندس تعلم الآلة على AWS.',
      exp_ict_1: 'إتمام برنامج تدريبي عملي لمدة 60 ساعة في Flutter و Dart.',
      exp_ict_2: 'بناء واجهات تطبيقات متجاوبة وتطبيقات موبايل تفاعلية.',
      exp_out_1: 'المساهمة في تدقيق وتقييم بيانات تدريب نماذج الذكاء الاصطناعي لضمان أعلى جودة.',
      exp_edu_1: 'دراسة الخوارزميات، هياكل البيانات، هندسة البرمجيات، تحليل البيانات والذكاء الاصطناعي.',
      skills_title: 'المهارات والشهادات',
      filter_all: 'الكل (8)',
      filter_cloud: 'السحابة والبيانات',
      filter_ai: 'الذكاء الاصطناعي',
      filter_code: 'البرمجة',
      contact_title: 'جاهز لفرص AI و ML وهندسة البيانات',
      contact_desc:
        'مقيم في طنطا (مرن للانتقال للقاهرة أو العمل عن بُعد). تواصل معي لفرص التدريب أو العمل كـ AI / ML / Data Engineer.',
      guide_welcome:
        'أهلاً بك! أنا المساعد التفاعلي لبورتفوليو محمد. اسألني عن مشروع Dawem أو الشهادات أو التفرغ للعمل!',
      guide_placeholder: 'اسأل أي سؤال عن محمد...',
      guide_teaser: 'إزاي أقدر أساعدك؟',
    },
  };

  let currentLang = localStorage.getItem('nous_lang') || 'en';
  const langBtn = document.getElementById('lang-toggle');

  const FLAG_EG = `<svg viewBox="0 0 36 36" aria-hidden="true"><defs><clipPath id="eg-c"><circle cx="18" cy="18" r="18"/></clipPath></defs><g clip-path="url(#eg-c)"><rect width="36" height="12" fill="#CE1126"/><rect y="12" width="36" height="12" fill="#FFFFFF"/><rect y="24" width="36" height="12" fill="#000000"/><g fill="#C09300" transform="translate(18 18)"><path d="M-1.2-3.8c.4-.6 1.2-.8 1.8-.3.3.3.3.8.1 1.2l-.4.4 2.7.5c.6.1.9.7.7 1.3l-.9 2.9c-.1.4-.5.6-.9.5l-.9-.3v1.1l.8.5c.2.1.2.4 0 .6h-4c-.2-.2-.2-.5 0-.6l.8-.5v-1.1l-.9.3c-.4.1-.8-.1-.9-.5l-.9-2.9c-.2-.6.1-1.2.7-1.3l2.7-.5-.4-.4c-.2-.3-.2-.7.1-1z"/><rect x="-1.1" y="-1.3" width="2.2" height="3.2" rx="0.5" fill="#FFF" stroke="#C09300" stroke-width="0.45"/><line x1="0" y1="-1.3" x2="0" y2="1.9" stroke="#C09300" stroke-width="0.45"/></g></g></svg>`;
  const FLAG_US = `<svg viewBox="0 0 36 36" aria-hidden="true"><defs><clipPath id="us-c"><circle cx="18" cy="18" r="18"/></clipPath></defs><g clip-path="url(#us-c)"><rect width="36" height="36" fill="#B22234"/><path d="M0 5.5h36M0 11h36M0 16.5h36M0 22h36M0 27.5h36M0 33h36" stroke="#FFFFFF" stroke-width="2.6"/><rect width="18" height="19" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="5" cy="5.5" r="0.9"/><circle cx="9.5" cy="5.5" r="0.9"/><circle cx="14" cy="5.5" r="0.9"/><circle cx="7.25" cy="9.5" r="0.9"/><circle cx="11.75" cy="9.5" r="0.9"/><circle cx="5" cy="13.5" r="0.9"/><circle cx="9.5" cy="13.5" r="0.9"/><circle cx="14" cy="13.5" r="0.9"/></g></g></svg>`;

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('nous_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (langBtn) {
      langBtn.innerHTML = lang === 'ar' ? FLAG_US : FLAG_EG;
      langBtn.title = lang === 'ar' ? 'Switch to English' : 'التبديل للعربية';
    }

    const dict = i18n[lang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.innerHTML = dict[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });
    renderLabStep(activeLabStep);
  }

  langBtn?.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  // 3. Dark / Light Theme Toggle
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('nous_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  themeBtn?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('nous_theme', next);
  });

  // 4. Mobile Menu
  const menuBtn = document.getElementById('menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  menuBtn?.addEventListener('click', () => navLinks?.classList.toggle('open'));
  navLinks?.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => navLinks.classList.remove('open'))
  );

  // 5. Interactive AI Pipeline Lab Data
  const labData = [
    {
      badge: 'STAGE 01 // INGESTION',
      title: { en: 'Document Parsing & Semantic Chunking', ar: 'تحليل الملفات وتقسيم النصوص ذكياً' },
      text: {
        en: 'Raw PDFs, lecture notes, and unstructured text are parsed, cleaned, and split into overlapping semantic chunks with page metadata preserved for strict source citations.',
        ar: 'يتم تحليل ملفات الـ PDF والمحاضرات وتنظيفها وتقسيمها إلى مقاطع متداخلة مع حفظ أرقام الصفحات لضمان دقة المصادر.',
      },
      tags: ['PyPDF', 'Recursive Chunker', 'Metadata Tagging'],
      code: `# 01. Document Ingestion
chunks = semantic_chunker.split(
    document=pdf_stream,
    chunk_size=512,
    overlap=64,
    preserve_pages=True
)`,
    },
    {
      badge: 'STAGE 02 // EMBEDDINGS',
      title: { en: 'Vector Embeddings & Isolated Indexing', ar: 'التضمين المتجهي والفهرسة المعزولة' },
      text: {
        en: 'Each chunk is embedded via Sentence-Transformers locally or Gemini Embeddings in the cloud, then stored in per-user isolated ChromaDB / SQLite vector namespaces.',
        ar: 'يتم تحويل كل مقطع إلى متجهات دلالية وحفظها في قواعد بيانات متجهة معزولة لكل مستخدم لضمان الخصوصية والسرعة.',
      },
      tags: ['ChromaDB', 'Sentence-Transformers', 'Gemini Embeddings'],
      code: `# 02. Per-User Vector Store
vector_store.upsert(
    namespace=f"user_{user_id}",
    embeddings=embed_model.encode(chunks),
    metadata=[{"page": c.page} for c in chunks]
)`,
    },
    {
      badge: 'STAGE 03 // RETRIEVAL',
      title: { en: 'Top-K Semantic Retrieval & Grounding', ar: 'الاسترجاع الدلالي وتقييد الهلوسة' },
      text: {
        en: 'Queries retrieve the highest-similarity passages so generated study roadmaps and quizzes stay strictly grounded in the user’s uploaded material.',
        ar: 'يتم استرجاع المقاطع الأكثر صلة بالسؤال لضمان أن الخطط الدراسية والاختبارات مبنية حصرياً على محتوى المستخدم.',
      },
      tags: ['Cosine Similarity', 'Grounded Context', 'Zero Hallucination'],
      code: `# 03. Grounded Context Retrieval
context = vector_store.query(
    query_text=user_goal,
    namespace=f"user_{user_id}",
    top_k=6
)`,
    },
    {
      badge: 'STAGE 04 // MULTI-AGENT & FAILOVER',
      title: { en: '3-Agent Consensus & Provider Failover', ar: 'توافق الوكلاء المتعددين والتبديل التلقائي' },
      text: {
        en: 'In Quiz Solver, 3 independent LLM agents (Gemini + dual Groq models) vote for consensus. In Dawem, automatic failover switches Gemini → Groq → OpenRouter seamlessly.',
        ar: 'في إضافة Quiz Solver يصوّت 3 وكلاء (Gemini + نموذجي Groq) للوصول لأدق إجابة، وفي Dawem يتم التبديل التلقائي عند تعطل أي مزود.',
      },
      tags: ['Gemini API', 'Dual Groq LLMs', 'OpenRouter Fallback'],
      code: `# 04. Hybrid Consensus / Failover
votes = await asyncio.gather(
    gemini_agent.solve(mcq),
    groq_llama_agent.solve(mcq),
    groq_mixtral_agent.solve(mcq)
)
final_answer = majority_consensus(votes)`,
    },
    {
      badge: 'STAGE 05 // DELIVERY',
      title: { en: 'FastAPI Serverless & Cross-Platform UI', ar: 'واجهة برمجية سريعة وتجربة متعددة المنصات' },
      text: {
        en: 'Delivered through FastAPI & Pydantic schemas to a responsive Flutter Web PWA / Android APK or Manifest V3 Chrome Extension with zero-cost cloud deployment.',
        ar: 'تُقدَّم النتائج عبر FastAPI إلى تطبيق Flutter للويب والأندرويد أو إضافة Chrome MV3 باستضافة سحابية سريعة.',
      },
      tags: ['FastAPI', 'Flutter PWA/APK', 'Chrome MV3', 'Vercel'],
      code: `# 05. Typed FastAPI Response
@app.post("/api/roadmap", response_model=StudyPlan)
async def generate_plan(req: PlanRequest):
    return await rag_pipeline.run(req)`,
    },
  ];

  let activeLabStep = 0;
  const labTabs = document.querySelectorAll('.lab-tab');
  const labBadge = document.getElementById('lab-badge');
  const labHeading = document.getElementById('lab-heading');
  const labText = document.getElementById('lab-text');
  const labTags = document.getElementById('lab-tags');
  const labCode = document.getElementById('lab-code');

  function renderLabStep(idx) {
    activeLabStep = idx;
    const item = labData[idx];
    if (!item) return;
    labTabs.forEach((t, i) => {
      t.classList.toggle('active', i === idx);
      t.setAttribute('aria-selected', i === idx ? 'true' : 'false');
    });
    if (labBadge) labBadge.textContent = item.badge;
    if (labHeading) labHeading.textContent = item.title[currentLang];
    if (labText) labText.textContent = item.text[currentLang];
    if (labTags) labTags.innerHTML = item.tags.map((t) => `<span>${t}</span>`).join('');
    if (labCode) labCode.innerHTML = `<code>${item.code.replace(/</g, '&lt;')}</code>`;
  }

  labTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      renderLabStep(Number(tab.dataset.step));
    });
  });

  // 6. Certifications Filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const certCards = document.querySelectorAll('.cert-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      certCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('hidden-cert', !match);
      });
    });
  });

  // 7. Terminal Typing Effect
  const typedEl = document.getElementById('typed-command');
  const commands = [
    'deploy_rag_pipeline(provider="auto")',
    'run_consensus(agents=["gemini", "groq_1", "groq_2"])',
    'train_aws_ml_workflow(track="DEPI")',
  ];
  let cmdIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function typeLoop() {
    if (!typedEl) return;
    const word = commands[cmdIdx];
    typedEl.textContent = word.slice(0, charIdx);
    if (!deleting && charIdx < word.length) {
      charIdx++;
      setTimeout(typeLoop, 55);
    } else if (!deleting && charIdx === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1600);
    } else if (deleting && charIdx > 0) {
      charIdx--;
      setTimeout(typeLoop, 30);
    } else {
      deleting = false;
      cmdIdx = (cmdIdx + 1) % commands.length;
      setTimeout(typeLoop, 300);
    }
  }
  typeLoop();

  // 8. Scroll Progress, Section Rail & Reveal
  const progressBar = document.getElementById('scroll-progress');
  const railIndex = document.getElementById('rail-index');
  const railFill = document.getElementById('rail-fill');
  const sections = document.querySelectorAll('main .section');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (railFill) railFill.style.height = `${Math.max(16, pct)}%`;

      let currentSection = sections[0];
      sections.forEach((sec) => {
        if (scrollTop >= sec.offsetTop - 220) currentSection = sec;
      });
      if (currentSection) {
        const id = currentSection.getAttribute('id');
        if (railIndex) railIndex.textContent = currentSection.dataset.index || '01 / 06';
        navItems.forEach((link) => {
          link.classList.toggle('active', link.dataset.section === id);
        });
      }
    },
    { passive: true }
  );

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px -30px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // 9. Floating AI Guide Widget (Real LLM API + Smart Local Fallback)
  const CHAT_API_URL = '/api/chat';
  const guideFab = document.getElementById('ai-guide-fab');
  const guidePanel = document.getElementById('ai-guide-panel');
  const guideClose = document.getElementById('ai-guide-close');
  const guideGreeting = document.getElementById('ai-greeting');
  const guideGreetingOpen = document.getElementById('ai-greeting-open');
  const guideGreetingClose = document.getElementById('ai-greeting-close');
  const guideMessages = document.getElementById('ai-guide-messages');
  const guideForm = document.getElementById('ai-guide-form');
  const guideInput = document.getElementById('ai-guide-input');
  const guideSend = document.getElementById('ai-guide-send');
  const chatHistory = [];

  const openChatPanel = () => {
    if (guidePanel) guidePanel.hidden = false;
    if (guideGreeting) guideGreeting.hidden = true;
    guideInput?.focus();
  };

  guideFab?.addEventListener('click', () => {
    if (!guidePanel) return;
    if (guidePanel.hidden) {
      openChatPanel();
    } else {
      guidePanel.hidden = true;
    }
  });
  guideGreetingOpen?.addEventListener('click', openChatPanel);
  guideGreetingClose?.addEventListener('click', () => {
    if (guideGreeting) guideGreeting.hidden = true;
  });
  guideClose?.addEventListener('click', () => {
    if (guidePanel) guidePanel.hidden = true;
  });

  function getInstantReply(text) {
    const q = text.toLowerCase();
    const ar = currentLang === 'ar' || /[\u0600-\u06FF]/.test(text);

    // 1. Contact / Order / Hire / LinkedIn / Email (zero API call)
    if (
      /(اوردر|أوردر|order|طلب|تواصل|اتواصل|اكلم|أكلم|تليفون|رقم|ايميل|إيميل|email|mail|contact|reach|teach|talk|linkedin|لينكد|github|جيت هب|hire|freelance|فريلانس|خدمة|شغل|وظيف)/.test(
        q
      )
    ) {
      return ar
        ? 'لطلب مشروع أو التواصل مع محمد: البريد mohammedelmengah@gmail.com أو لينكد إن linkedin.com/in/mohamedelmengah.'
        : 'To reach Mohamed or request a project: mohammedelmengah@gmail.com or linkedin.com/in/mohamedelmengah.';
    }

    // 2. Dawem project
    if (/(dawem|داوم)/.test(q)) {
      return ar
        ? 'Dawem منصة مذاكرة ذكية بالـ RAG مبنية بـ Flutter و FastAPI مع تبديل تلقائي بين Gemini و Groq. الرابط: dawem-app.vercel.app.'
        : 'Dawem is an AI RAG study planner built with Flutter & FastAPI with Gemini/Groq failover. Live: dawem-app.vercel.app.';
    }

    // 3. Quiz Solver Extension
    if (/(quiz|extension|كويز|اضافة|إضافة)/.test(q)) {
      return ar
        ? 'Quiz Solver إضافة كروم (Manifest V3) بتستخدم 3 وكلاء ذكاء اصطناعي (Gemini + نموذجي Groq) لحل أسئلة الـ MCQ بدقة.'
        : 'Quiz Solver is a Manifest V3 Chrome Extension using a 3-Agent Consensus Pipeline (Gemini + dual Groq LLMs) for MCQs.';
    }

    // 4. Certifications & Training
    if (/(cert|شهاد|fabric|aws|depi|iti|سيرت|كورسات|تدريب)/.test(q)) {
      return ar
        ? 'محمد حاصل على 8 شهادات منها Microsoft Fabric Analytics Engineer Associate و ITI ML (90 ساعة) و Agentic AI، وحالياً متدرب AWS ML في DEPI.'
        : 'Mohamed holds 8 credentials including Microsoft Fabric Analytics Engineer Associate, ITI ML (90h), Agentic AI, and is a DEPI AWS ML Trainee.';
    }

    // 5. Skills & Tech Stack
    if (/(skill|مهار|stack|تقني|لغ|python|flutter|fastapi|tensorflow)/.test(q)) {
      return ar
        ? 'مهاراته الأساسية: Python، FastAPI، TensorFlow، أنظمة RAG و Multi-Agent، AWS، Microsoft Fabric، SQL، و Flutter.'
        : 'Core stack: Python, FastAPI, TensorFlow, RAG & Multi-Agent systems, AWS, Microsoft Fabric, SQL, and Flutter.';
    }

    // 6. Education / Location / Availability
    if (/(edu|جامع|كلية|شروق|تخرج|location|مكان|طنطا|قاهرة|avail|متاح|تفرغ)/.test(q)) {
      return ar
        ? 'طالب علوم حاسب بأكاديمية الشروق (تخرج 2027)، مقيم في طنطا ومرن للانتقال للقاهرة أو العمل عن بُعد.'
        : 'CS student at El Shorouk Academy (graduating 2027), based in Tanta and flexible to relocate to Cairo or work remotely.';
    }

    return null;
  }

  function localFallbackReply(text) {
    return (
      getInstantReply(text) ||
      (currentLang === 'ar' || /[\u0600-\u06FF]/.test(text)
        ? 'محمد المنجاح مهندس AI & ML متخصص في أنظمة RAG و AWS و Microsoft Fabric. تقدر تسألني عن مشاريعه أو شهاداته أو طرق التواصل.'
        : 'Mohamed Elmengah is an AI/ML Engineer focused on RAG, AWS, and Microsoft Fabric. Ask about his projects, certifications, or contact info.')
    );
  }

  async function askAssistant(userText) {
    if (!guideMessages || !userText.trim()) return;
    const u = document.createElement('div');
    u.className = 'guide-msg user';
    u.textContent = userText;

    const instant = getInstantReply(userText);
    if (instant) {
      const botMsg = document.createElement('div');
      botMsg.className = 'guide-msg bot';
      botMsg.textContent = instant;
      guideMessages.append(u, botMsg);
      chatHistory.push({ role: 'user', content: userText }, { role: 'assistant', content: instant });
      guideMessages.scrollTop = guideMessages.scrollHeight;
      return;
    }

    const botMsg = document.createElement('div');
    botMsg.className = 'guide-msg bot';
    botMsg.textContent = currentLang === 'ar' ? 'جاري التفكير...' : 'Thinking...';

    guideMessages.append(u, botMsg);
    guideMessages.scrollTop = guideMessages.scrollHeight;

    if (guideInput) guideInput.disabled = true;
    if (guideSend) guideSend.disabled = true;

    let replyText = '';
    try {
      const res = await fetch(CHAT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userText,
          history: chatHistory.slice(-6),
          lang: currentLang,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      replyText = data.reply || localFallbackReply(userText);
    } catch {
      replyText = localFallbackReply(userText);
    } finally {
      botMsg.textContent = replyText;
      chatHistory.push({ role: 'user', content: userText }, { role: 'assistant', content: replyText });
      if (guideInput) {
        guideInput.disabled = false;
        guideInput.focus();
      }
      if (guideSend) guideSend.disabled = false;
      guideMessages.scrollTop = guideMessages.scrollHeight;
    }
  }

  guideForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!guideInput) return;
    const text = guideInput.value.trim();
    if (!text) return;
    guideInput.value = '';
    askAssistant(text);
  });

  const chipPrompts = {
    dawem: { en: 'Tell me about Dawem RAG', ar: 'احكيلي عن مشروع Dawem RAG' },
    certs: { en: 'What are Mohamed’s certifications?', ar: 'إيه شهادات محمد وخبراته؟' },
    hire: { en: 'Is Mohamed available for hire?', ar: 'هل محمد متاح للشغل؟' },
  };

  document.querySelectorAll('.chip-btn').forEach((chip) => {
    chip.addEventListener('click', () => {
      const q = chip.dataset.q;
      const prompt = chipPrompts[q]?.[currentLang] || chip.textContent;
      askAssistant(prompt);
    });
  });

  // 10. Neural Constellation Canvas
  const canvas = document.getElementById('neural-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const count = Math.min(55, Math.floor((width * height) / 26000));
    const nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.42,
      vy: (Math.random() - 0.5) * 0.42,
      r: Math.random() * 1.8 + 1,
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      const nodeColor = isLight ? 'rgba(217, 119, 6, 0.45)' : 'rgba(245, 158, 11, 0.55)';
      const lineBase = isLight ? '15, 23, 42' : '56, 189, 248';

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = nodeColor;
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${lineBase}, ${(1 - dist / 140) * 0.16})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  // Initialize language & lab
  applyLanguage(currentLang);
})();
