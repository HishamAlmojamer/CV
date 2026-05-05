(function(){
  const root = document.documentElement;
  const html = document.querySelector('html');
  const toggleLangBtn = document.getElementById('toggle-lang');
  const toggleThemeBtn = document.getElementById('toggle-theme');
  const printBtn = document.getElementById('print-btn');
  const savePdfBtn = document.getElementById('save-pdf');

  const i18n = {
    ar: {
      title: 'السيرة الذاتية - هشام عبداللطيف المجمر',
      print: 'طباعة',
      save_pdf: 'حفظ PDF',
      name: 'هشام عبداللطيف المجمر',
      title2: 'خريج تقنية معلومات - مطور برمجيات واعد',
      summary: 'خريج تقنية معلومات طموح ومطور Full-Stack شغوف ببناء الحلول البرمجية المبتكرة. أمتلك أساساً تقنياً قوياً في .NET و Flutter والذكاء الاصطناعي، اكتسبته من خلال الدراسة الأكاديمية والمشاريع التطبيقية المكثفة.',
      badge_it: 'خريج IT', badge_dev: 'مطور واعد', badge_db: 'قواعد بيانات', badge_ai: 'ذكاء اصطناعي',
      contact: 'معلومات التواصل', address: 'صنعاء، بيت بوس',
      tech_skills: 'المهارات التقنية والبرمجية',
      skill_frontend: 'تطوير الواجهات: React.js, Tailwind CSS, JavaScript (ES6+), HTML5/CSS3',
      skill_backend: 'تطوير الخلفية: Node.js, Express, C# (.NET Core), Python (FastAPI), ASP.NET',
      skill_mobile: 'تطبيقات الجوال: Flutter (iOS & Android), Dart, Firebase',
      skill_db: 'قواعد البيانات: SQL Server, Oracle, MySQL, MongoDB, PostgreSQL, PL/SQL',
      skill_ai: 'الذكاء الاصطناعي: Machine Learning, NLP, AI Chatbots, OpenAI API',
      skill_tools: 'الأدوات والبنية التحتية: Git, Docker, Nginx, CI/CD, Linux Admin',
      soft_skills: 'المهارات الشخصية', soft_creative: 'الابتكار والإبداع', soft_decision: 'التحليل وحل المشكلات', soft_team: 'العمل ضمن الفريق', soft_pm: 'التخطيط وإدارة المهام', soft_writing: 'كتابة المحتوى التسويقي',
      languages: 'اللغات', lang_ar: 'العربية (اللغة الأم)', lang_en: 'الإنجليزية',
      profile: 'الملف الشخصي', profile_text: 'خريج تقنية معلومات ومطور برمجيات أمتلك مهارات تقنية حديثة في تطوير تطبيقات الويب والجوال والذكاء الاصطناعي. أسعى للعمل في بيئة تتيح لي تطبيق معرفتي الأكاديمية والمساهمة في بناء حلول تقنية فعالة.',
      experience: 'التدريب والخبرة المهنية',
      exp0_title: 'مهندس IT (مبتدئ) - شركة المنتاب', exp0_a1: 'المساهمة في إدارة البنية التحتية التقنية وصيانة الأنظمة لضمان سير العمل.', exp0_a2: 'المشاركة في تطوير أدوات أتمتة بسيطة لتقليل وقت المهام الروتينية.',
      exp1_title: 'مهندس دعم فني (تدريب) - شركة SparkTouch للبرمجيات', exp1_a1: 'المشاركة في حل المشكلات التقنية وتقديم الدعم الفني للمستخدمين.', exp1_a2: 'اكتساب مهارات تحليل الأنظمة وتحسين أداء التطبيقات البرمجية.', exp1_a3: 'المساعدة في إعداد تقارير فنية حول أداء الأنظمة والبرامج.',
      exp2_title: 'متدرب في قسم IT - كاك بنك', exp2_a1: 'التعرف على بروتوكولات إدارة المخاطر والتعافي من الكوارث في الأنظمة البنكية.', exp2_a2: 'التدريب العملي على مراقبة أمن الشبكات وإدارة الخوادم في بيئة عمل حقيقية.',
      exp3_title: 'كاتب محتوى تسويقي حر', exp3_a1: 'صياغة محتوى تسويقي تقني يستهدف جمهور محدد.', exp3_a2: 'تحليل الأنظمة وتوثيق ميزاتها بأسلوب مبسط وجذاب.', exp3_a3: 'التدرب على نظام يمن سوفت Onex Pro لفهم تدفقات العمل المؤسسية.',
      projects: 'أبرز المشاريع (GitHub)', proj1: 'نموذج ذكاء اصطناعي AI للمحادثة ومساعد ذكي', proj2: 'منصة إدارة مشاريع تعاونية', proj2_desc: 'مشروع ويب لتتبع المهام وتسهيل التواصل بين فرق التطوير.', proj3: 'نظام مخازن ذكي (مشروع تطبيقي)', proj3_desc: 'نظام لإدارة المخزون يعتمد على خوارزميات بسيطة للتنبؤ بالطلب.',
      proj4: 'نظام إدارة المستشفيات المتكامل (HMIS)', proj4_desc: 'نظام ويب متقدم لإدارة السجلات الطبية والفوترة مع أتمتة تدفق البيانات.',
      proj5: 'منصة Web-Job للتوظيف الذكي', proj5_desc: 'بوابة لربط الكفاءات بالشركات باستخدام محرك مطابقة مدعوم بالذكاء الاصطناعي.',
      web_dev: 'تطوير الويب', mobile_dev: 'تطبيقات الجوال',
      education: 'التعليم الأكاديمي', edu1: 'بكالوريوس تقنية معلومات', edu_school: 'كلية الحاسوب - جامعة الرازي', edu_grade: '',
      courses: 'الدورات التدريبية', course1: 'كتابة المحتوى والتسويق الرقمي', course2: 'أساسيات الذكاء الاصطناعي وتعلم الآلة', course3: 'إدارة قواعد البيانات Oracle و SQL Server'
    },
    en: {
      title: 'CV - Hisham Abdulatif Al-Mojamer',
      print: 'Print',
      save_pdf: 'Save PDF',
      name: 'Hisham Abdulatif Al-Mojamer',
      title2: 'IT Graduate - Aspiring Software Developer',
      summary: 'Motivated IT Graduate and aspiring Full-Stack Developer with a strong academic background in .NET, Flutter, and AI. Eager to apply technical knowledge to professional projects.',
      badge_it: 'IT Graduate', badge_dev: 'Aspiring Developer', badge_db: 'Databases', badge_ai: 'AI Specialist',
      contact: 'Contact', address: 'Sanaa, Bait Boes',
      tech_skills: 'Technical Skills',
      skill_frontend: 'Frontend: React.js, Tailwind CSS, JavaScript (ES6+), HTML5/CSS3',
      skill_backend: 'Backend: Node.js, Express, C# (.NET Core), Python (FastAPI), ASP.NET',
      skill_mobile: 'Mobile Apps: Flutter (iOS & Android), Dart, Firebase',
      skill_db: 'Databases: SQL Server, Oracle, MySQL, MongoDB, PostgreSQL, PL/SQL',
      skill_ai: 'AI & Machine Learning: NLP, AI Chatbots, OpenAI API, ML Models',
      skill_tools: 'Tools & Infrastructure: Git, Docker, Nginx, CI/CD, Linux Admin',
      soft_skills: 'Soft Skills', soft_creative: 'Innovation & Creativity', soft_decision: 'Analysis & Problem Solving', soft_team: 'Teamwork', soft_pm: 'Planning & Task Management', soft_writing: 'Content Writing',
      languages: 'Languages', lang_ar: 'Arabic (Native)', lang_en: 'English',
      profile: 'Profile', profile_text: 'IT graduate and software developer building foundational solutions. Enthusiastic about using latest technologies to solve real-world problems through innovative software.',
      experience: 'Internship & Professional Experience',
      exp0_title: 'IT Engineer (Entry-level) - Al-Montab Company', exp0_a1: 'Assisting in IT infrastructure management and system maintenance.', exp0_a2: 'Contributing to internal automation tools to improve workflow efficiency.',
      exp1_title: 'Technical Support Intern - SparkTouch', exp1_a1: 'Assisted in resolving software issues and provided user support.', exp1_a2: 'Learned system analysis and performance optimization techniques.', exp1_a3: 'Assisted in technical performance reporting and documentation.',
      exp2_title: 'IT Intern - CAC Bank', exp2_a1: 'Learned risk management and disaster recovery in banking environments.', exp2_a2: 'Hands-on training in network security and server management.',
      exp3_title: 'Freelance Marketing Content Writer', exp3_a1: 'Wrote high-quality technical content for marketing campaigns.', exp3_a2: 'Analyzed systems to produce clear feature-benefit documentation.', exp3_a3: 'Trained on ERP systems like YEMENSOFT Onex Pro for business flows.',
      projects: 'Software Projects (GitHub)', proj1: 'AI Chatbot & Smart Assistant', proj2: 'Collaborative Project Management Platform', proj2_desc: 'Web tool for task tracking and team collaboration.', proj3: 'Smart Inventory System', proj3_desc: 'Inventory solution with predictive algorithms for stock management.',
      proj4: 'Hospital Management System (HMIS)', proj4_desc: 'Academic project for managing patient medical records and appointments.',
      proj5: 'Web-Job Recruitment Platform', proj5_desc: 'Job portal connecting candidates and companies via smart matching.',
      web_dev: 'Web Development', mobile_dev: 'Mobile Apps',
      education: 'Education', edu1: 'Bachelor in Information Technology', edu_school: 'Computer College - Al-Razi University', edu_grade: '',
      courses: 'Certifications', course1: 'Content Writing & Digital Marketing', course2: 'Foundations of AI & ML Development', course3: 'Database Admin (Oracle, SQL Server)'
    }
  };

  function setTheme(theme){
    if(theme==='dark'){
      root.style.setProperty('--page-bg','#0f172a');
      root.style.setProperty('--container-bg','#111827');
      root.style.setProperty('--secondary-color','#1f2937');
      root.style.setProperty('--text-color','#e5e7eb');
      root.style.setProperty('--light-text','#cbd5e1');
      root.style.setProperty('--border-color','#334155');
      toggleThemeBtn.textContent='☀️';
    } else {
      root.style.setProperty('--page-bg','#f5f5f5');
      root.style.setProperty('--container-bg','#ffffff');
      root.style.setProperty('--secondary-color','#f8f9fa');
      root.style.setProperty('--text-color','#333');
      root.style.setProperty('--light-text','#666');
      root.style.setProperty('--border-color','#ddd');
      toggleThemeBtn.textContent='🌙';
    }
    localStorage.setItem('theme', theme);
  }

  function setLanguage(lang){
    const dict = i18n[lang];
    document.title = dict.title;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      if(dict[key]) el.textContent = dict[key];
    });
    html.lang = lang;
    html.dir = (lang==='ar') ? 'rtl' : 'ltr';
    toggleLangBtn.textContent = (lang==='ar') ? 'EN' : 'AR';
    localStorage.setItem('lang', lang);
  }

  // Events
  toggleThemeBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('theme')||'light';
    setTheme(current==='light'?'dark':'light');
  });

  toggleLangBtn.addEventListener('click',()=>{
    const current = localStorage.getItem('lang')||'ar';
    setLanguage(current==='ar'?'en':'ar');
  });

  printBtn.addEventListener('click',()=>window.print());
  savePdfBtn.addEventListener('click',()=>{
    // Use print to save as PDF
    window.print();
  });

  // Init
  setTheme(localStorage.getItem('theme')||'light');
  setLanguage(localStorage.getItem('lang')||'ar');
})();