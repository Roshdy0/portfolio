// @/app/dictionaries/ar.ts
import { Dictionary } from "./en";

export const ar: Dictionary = {
	nav: {
		home: "الرئيسية",
		skills: "المهارات",
		closeMenuAria: "إغلاق القائمة",
		about: "نبذة عني",
		career: "المسيرة",
		projects: "المشاريع",
		contact: "تواصل معي",
		scrollToPrefix: "الانتقال إلى",
		cta: "تحدث معي",
		openMenuAria: "فتح القائمة",
		langSwitchLabel: "EN",
		langSwitchAria: "تغيير اللغة إلى الإنجليزية",
		themeLightAria: "التبديل إلى الوضع النهاري",
		themeDarkAria: "التبديل إلى الوضع الليلي",
	},
	hero: {
		subtitle: "مطور واجهات أمامية (React.js، Next.js، TypeScript)",
		greeting: "أنا",
		name: "رشدى ممدوح",
		description:
			"مطور واجهات أمامية (Frontend Developer) يركز على تحقيق نتائج عالية، يتمتع بخبرة تزيد عن 3 سنوات في بناء تطبيقات ويب قابلة للتوسع وسهلة الوصول باستخدام تقنيات React.js Next.js (App Router) typeScript tailwind CSS. يمتلك سجلاً حافلاً في تحقيق تقييم 100/100 في اختبارات Google Lighthouse (في مجالات تحسين محركات البحث، وسهولة الوصول، وأفضل الممارسات)، مع ضمان أداء متميز وفقاً لمؤشرات Core Web Vitals (حيث يبلغ زمن أكبر محتوى مرئي LCP ≤ 1.1 ثانية)، واعتماد بنية برمجية تعتمد على المكونات (Component-driven architecture) وتكامل سلس مع واجهات برمجة التطبيقات (REST API).",
		downloadCv: "تحميل السيرة الذاتية",
		downloadCvAria: "تحميل السيرة الذاتية",
		contactMe: "تواصل معي",
		contactMeAria: "تواصل معي",
		imageAlt: "رشدي ممدوح - مطور واجهات أمامية React و Next.js",
	},
	skills: {
		titlePrefix: "مهاراتي",
		titleHighlight: "التقنية",
		items: [
			{
				name: "تطوير الواجهة الأمامية",
				level: "متقدم",
				lan: "HTML5, CSS3, JavaScript (ES6+, OOP, DOM/BOM), React.js, Next.js, TypeScript, jquery",
			},
			{
				name: "التنسيق الحديث والواجهات المتجاوبة",
				level: "متقدم",
				lan: "CSS3, SASS, Bootstrap 5, Tailwind CSS",
			},
			{
				name: "المعمارية وإدارة الحالة والـ APIs",
				level: "متقدم",
				lan: "Zustand، Context API، React Hook Form، ودمج واجهات برمجة التطبيقات (REST API)، جافا سكريات غير المتزامنة ,(Promises, Async/Await)، JSON",
			},
			{
				name: "الميزة التحليلية",
				level: "متقدم",
				lan: "VBA, SQL Server, إدارة قواعد البيانات والتصميم",
			},
			{
				name: "حل المشكلات والإنتاجية",
				level: "متقدم",
				lan: "Problem Solving, Attention to Detail, Analytical Thinking, Continuous Learning",
			},
			{
				name: "التجارة الإلكترونية ونظام إدارة المحتوى",
				level: "متوسط",
				lan: "Shopify (Liquid), WordPress, WooCommerce, ExpandCart, Integration مع بوابات الدفع",
			},
		],
	},
	about: {
		sectionTitlePrefix: "نبذة",
		sectionTitleHighlight: "عني",
		avatarAlt: "رشدي ممدوح - مطور واجهات أمامية React و Next.js",
		greetingPrefix: "أهلاً، أنا",
		name: "رشدى ممدوح",
		role: "مطور واجهات أمامية (React.js، Next.js، TypeScript)",
		bioPart1:
			"أنطلق في هندسة الواجهات الأمامية بعقلية تحليلية ونظامية مستمدة من خلفيتي في نظم المعلومات الإدارية (MIS). فهم كيفية تدفق البيانات وتنظيم الأنظمة في الكواليس يساعدني على بناء مكونات منظمة وإدارة حالة واضحة تمنح المستخدم تجربة سلسة وموثوقة.",
		bioPart2Prefix: "أعمل اليوم على تطوير تطبيقات ويب سريعة وقابلة للتوسع باستخدام",
		bioPart2Middle: "و",
		bioPart2Suffix: "مع تركيز كبير على مؤشرات الأداء الأساسية (Core Web Vitals)، وإتاحة الوصول (Accessibility)، وجودة الكود لتعمل بكفاءة على مختلف الأجهزة.",
		stats: {
			experience: { value: "+3", label: "سنوات خبرة" },
			projects: { value: "+25", label: "مشاريع منفذة" },
			cleanCode: { value: "100%", label: "تقييم Lighthouse" },
		},
	},
	career: {
		ariaLabel: "المسيرة المهنية والخبرات العملية",
		titlePrefix: "المسيرة",
		titleHighlight: "المهنية",
		subtitle: "تسلسلي المهني وخبراتي الهندسية في تطوير الواجهات",
		accomplishmentsSuffix: "إنجازات",
		showMore: "عرض كامل المسيرة المهنية",
		showLess: "عرض أقل",
		items: [
			// 1 - Dr. Sabreen Clinic – Medical Platform
			{
				id: "exp-1",
				role: "منصة وموقع عيادة د. صبرين الطبية | مطور واجهات أمامية (تعاقد / حر)",
				period: "أكتوبر 2026 – نوفمبر 2026",
				highlights: [
					"صممتُ منصة طبية متوافقة مع الأجهزة المحمولة باستخدام Next.js (موجّه التطبيقات)، TypeScript، Tailwind CSS، مع دعم الوضعين الفاتح والداكن، وعرض الخدمات، وقسم الأسئلة الشائعة، وتكامل مع خرائط جوجل.",
					"أنشأتُ حاسبات تفاعلية لحساب موعد الولادة المتوقع (عمر الحمل، وفترة الحمل، وتتبع التقدم) وحاسبات التبويض/الخصوبة، بالإضافة إلى نظام حجز مواعيد مبوب واستفسارات عبر واتساب.",
					"حققتُ أعلى الدرجات (100/100) في تحسين محركات البحث، وسهولة الوصول، وأفضل الممارسات، وجاهزية التصفح الآلي، وذلك من خلال استخدام HTML الدلالي، والبيانات الوصفية المنظمة، وتحسين مؤشرات الأداء الرئيسية للويب.",
				],
			},
			// 2 - Luxury Digital Wedding Invitation Platform
			{
				id: "exp-2",
				role: "منصة وموقع دعوة زواج رقمية فاخرة | مطور واجهات أمامية",
				period: "يوليو 2026 – أغسطس 2026",
				highlights: [
					"صممتُ منصة دعوات تفاعلية بتقنية Glassmorphic تدعم الوضع الداكن وتدعم الكتابة من اليمين إلى اليسار باللغة العربية، باستخدام Next.js (App Router) React TypeScript Tailwind CSS Framer Motion.",
					"صممتُ بوابة دخول تفاعلية متحركة وتفاعلات دقيقة سلسة، بالإضافة إلى مؤقت عد تنازلي مباشر، ومعرض صور متجاوب، وتكامل مع خرائط جوجل، ونموذج تأكيد حضور عبر واتساب.",
					"حسّنتُ تحميل الأصول وعرض المكونات لتحقيق أعلى تقييم (100/100) في معايير إمكانية الوصول وتحسين محركات البحث (SEO) من جوجل لايت هاوس، على أجهزة الجوال وأجهزة الكمبيوتر المكتبية.",
				],
			},
			// 3 - STORE.DEV – E-Commerce Platform
			{
				id: "exp-3",
				role: "مطور واجهات أمامية (Frontend Developer) — STORE.DEV (منصة تجارة إلكترونية)",
				period: "يونيو 2026 – يوليو 2026",
				highlights: [
					"طوّرت تطبيق ويب متكاملاً للتجارة الإلكترونية باستخدام Next.js (App Router) TypeScript Tailwind CSS، يتضمن مسارات ديناميكية للمنتجات (/product/[id)، وميزات البحث والتصفية، وتتبع المنتجات التي تم عرضها مؤخراً، بالإضافة إلى دعم الوضعين الفاتح والداكن (Light/Dark Mode).",
					"تم تطوير نظام حالة مستمر على جانب العميل (client-side state) يتضمن: قائمة أمنيات (/wishlist)، وقائمة مصغرة تفاعلية للمشتريات (mini-cart dropdown)، وعربة تسوق متكاملة (/cart) مع تحديثات فورية للكميات والإجمالي الفرعي، بالإضافة إلى عملية إتمام شراء (/checkout) تتيح خيارات متعددة.",
					"تم تحقيق 100/100 نقطة في Lighthouse في أفضل الممارسات وتحسين محركات البحث مع LCP بقيمة 1.1 ثانية من خلال تحسين الصور والحزم.",
				],
			},
			// 4 - Roshdy Dev – Digital Storefront & UI Kits
			{
				id: "exp-6",
				role: "مطور واجهات أمامية | Roshdy Dev – متجر رقمي وقوالب واجهات (Shopify & Liquid)",
				period: "نوفمبر 2025 – ديسمبر 2025",
				highlights: [
					"طوّرت متجر تجارة إلكترونية مخصص بالوضع الداكن باستخدام Shopify Liquid، يتضمن أقسام مجموعات معيارية (Modular Collections)، ودرج سلة مشتريات (Cart Drawer)، واقتراحات بحث فورية، وهيكلة مدونة Engineering Journal.",
					"حسّنت البيانات الوصفية للصفحات (Metadata)، وإتاحة الوصول للنصوص البديلة (Alt-text Accessibility)، وتسليم الأصول (Asset Delivery) لتحقيق تقييم 100/100 في SEO على Google Lighthouse.",
				],
			},
			// 5 - Mine Store – E-Commerce Platform
			{
				id: "exp-5",
				role: "مطور ويب وتجارة إلكترونية | متجر Mine Store (الجيزة، مصر – هجين)",
				period: "سبتمبر 2021 – مايو 2023",
				highlights: [
					"توليت التصميم الكامل للواجهة الأمامية، والبرمجة المخصصة، وإدارة متجر Mine للتجارة الإلكترونية على منصة Expand Cart.",
					"ضبطت بوابات الدفع، وقواعد بيانات كتالوج المنتجات، وهياكل المقاسات، وسير عمل المخزون لدعم عمليات إتمام شراء سلسة من البداية للنهاية.",
					"ضاعفت سرعة تحميل الصفحات وعززت الظهور في نتائج البحث (SEO) من خلال تحسين كود JavaScript، والتحميل الكسول (Lazy Loading)، وتنسيق الوسائط والأصول بشكل منظم.",
					"تعاونت بشكل مباشر مع الفرق التقنية في Expand Cart للاستفادة القصوى من إمكانيات المنصة، وحل مشكلات الوصول المعقدة، وضمان التوافق عبر مختلف المتصفحات.",
				],
			},
			// 6 - MIS Analyst (Internship)
			{
				id: "exp-6",
				role: "محلل نظم معلومات إدارية MIS (تدريب)",
				company: "وزارة الإنتاج الحربي",
				period: "ديسمبر 2020 – يناير 2021",
				highlights: [
					"تمت مراجعة سجلات الموظفين وإعادة هيكلة عمليات إدخال البيانات القديمة وتحويلها إلى قواعد بيانات منظمة.",
					"أشرفتُ على سير عمل النسخ الاحتياطي للبيانات الحيوية؛ وذلك لمنع فقدان البيانات في قواعد البيانات الحكومية.",
				],
			},
			// 7 - Web Developer Trainee (Internship)
			{
				id: "exp-5",
				role: "متدرب تطوير ويب",
				company: "فودافون مصر",
				period: "ديسمبر 2019 – فبراير 2020",
				highlights: [
					"تدربت على أساسيات تطوير الواجهات الأمامية (HTML5، CSS3، JavaScript)، مع التركيز على بناء واجهات ويب عملية وكتابة نصوص برمجية (scripts) مخصصة لتلبية احتياجات سير العمل لدى عملاء من فئة كبار الشخصيات (VIP).",
					" توليت مهام توثيق العمليات اليومية، وإعداد تقارير منظمة حول سير العمل في نهاية كل يوم وتقديمها للإدارة المشرفة.",
				],
			},
			// 8 - Information Systems Specialist
			{
				id: "exp-8",
				role: "أخصائي نظم معلومات",
				company: "ماركت المصطفى (Market El-Mustafa)",
				period: "يناير 2018 – ديسمبر 2019",
				highlights: [
					"التحليل التشغيلي وتقديم المقترحات للإدارة: تحليل سير العمل التشغيلي داخل الهايبر ماركت، وتحديد نقاط الضعف في التتبع اليدوي، وتقديم مقترح تشغيل آلي منظم مباشرة للإدارة العليا.",
					"تشغيل آلي Excel VBA وتصميم واجهات مخصصة: تصميم وبناء تطبيقات Excel VBA مخصصة مزودة بنماذج واجهة مستخدم رسومية (UserForms) سهلة الاستخدام لتسجيل حضور وانصراف الموظفين بصلاحيات أمان وتتبع مخزون المستودعات.",
					"سلامة البيانات والتحكم في الوصول: تشغيل آلي تسجيل البيانات داخل قواعد بيانات Excel محمية بكلمات مرور، مما قضى على التعديلات غير المصرح بها والحذف العرضي وأخطاء الإدخال اليدوي.",
				],
			},
			// 9 - Data Entry & MIS Specialist
			{
				id: "exp-9",
				role: "أخصائي إدخال بيانات ونظم معلومات إدارية (MIS)",
				company: "الشركة المتحدة للتخزين (United Storage Company)",
				period: "نوفمبر 2012 – يناير 2013",
				highlights: [
					"معالجة البيانات و الرقمنة: إدخال السجلات التشغيلية وتنظيمها والتحقق من دقتها قبل إدراجها في النظام.",
					"إدارة قواعد البيانات وسلامتها: تنفيذ تسجيل البيانات اليومي وتحديث السجلات في قواعد البيانات المركزية للشركة لضمان أعلى درجات الدقة والاتساق.",
					"التقارير الإدارية: إعداد وتقديم تقارير حالة دورية إلى قسم الإدارة لدعم المتابعة التشغيلية اليومية.",
				],
			},
		],
	},
	projects: {
		titlePrefix: "أبرز",
		titleHighlight: "المشاريع",
		githubAriaSuffix: "مستودع GitHub لمشروع",
		demoAriaSuffix: "معاينة مباشرة لمشروع",
		viewAllButton: "عرض جميع المشاريع على GitHub",
		viewAllAria: "عرض جميع المشاريع على GitHub",
		items: [
			{
				id: "dr-sabreen-clinic",
				title: "منصة وموقع عيادة د. صبرين الطبية",
				description: "موقع مميز وعالي الأداء يضم حاسبات حمل ديناميكي وقسم مقاطع فيديو ومراجعات المراجعات وتصميماً بشكل منظم لتحسين مؤشرات الويب الأساسية.",
				image: "/images/Projects/dr-sabreen-clinic.webp",
				github: "https://github.com/رشدى0/dr-sabreen-clinic",
				demo: "https://dr-sabreen-clinic.vercel.app/",
				tech: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "Core Web Vitals"],
			},
			{
				id: "wedding-invitation",
				title: "دعوة زفاف رقمية فاخرة",
				description: "تطبيق ويب تفاعلي وأنيق لدعوات الزفاف الرقمية يتضمن عدّاً تنازلياً لحظياً وواجهة Glassmorphism وتكاملاً سلساً مع WhatsApp RSVP API.",
				image: "/images/Projects/wedding-invitation.webp",
				github: "https://github.com/رشدى0/wedding-invitation",
				demo: "https://wedding-invitation-sand-pi.vercel.app/",
				tech: ["Next.js", "React.js", "Tailwind CSS", "Framer Motion", "WhatsApp API"],
			},
			{
				id: "store-dev",
				title: "Store.Dev | مستلزمات المطورين",
				description: "متجر الرسمي لتقديم أدوات ومستلزمات تقنية مختارة لرفع إنتاجية المطورين وتجربة عملهم.",
				image: "/images/Projects/Store.webp",
				github: "https://github.com/رشدى0/رشدى.Dev",
				demo: "https://store-dev-olive.vercel.app/",
				tech: ["React.js", "Next.js", "Tailwind CSS", "Framer Motion", "React Hook Form", "Zustand"],
			},
			{
				id: "tourism-egyptian",
				title: "السياحة المصرية",
				description: "صفحة هبوط متجاوبة تبرز تاريخ السياحة المصرية العريقة بواجهة داكنة أنيقة وسهلة التصفح.",
				image: "/images/Projects/Tourism Egyptian.webp",
				github: "https://github.com/رشدى0/Egyptian",
				demo: "/Projects/Egyptian-Tourism/index.html",
				tech: ["HTML5", "CSS3", "Bootstrap 5", "jQuery"],
			},
			{
				id: "haircut-barber",
				title: "صالون حلاقة Haircut",
				description: "صفحة هبوط متكاملة لصالون حلاقة تتضمن عروض شرائح ديناميكية وقائمة أسعار الخدمات وتصميماً متجاوباً بوضع داكن.",
				image: "/images/Projects/Haircut.webp",
				github: "https://github.com/رشدى0/haircut",
				demo: "/Projects/Haircut/index.html",
				tech: ["HTML5", "CSS3", "jQuery", "Owl Carousel"],
			},
			{
				id: "pro-admin-dashboard",
				title: "لوحة تحكم المسؤول الاحترافية",
				description: "لوحة إدارة احترافية بواجهة Glassmorphism عصرية وتحليلات تفاعلية عبر Chart.js ومعمارية HTML5/CSS3 نظيفة ومتجاوبة بالكامل.",
				image: "/images/Projects/Dashboard.webp",
				github: "https://github.com/رشدى0/pro-admin-dashboard",
				demo: "/Projects/Dashboard/index.html",
				tech: ["HTML5", "CSS3", "jQuery", "Chart.js"],
			},
		],
	},
	contact: {
		titlePrefix: "تواصل",
		titleHighlight: "معي",
		cards: {
			emailAria: "راسلني عبر البريد الإلكتروني",
			emailTitle: "البريد الإلكتروني",
			phoneAria: "اتصل بي",
			phoneTitle: "رقم الهاتف",
			locationTitle: "الموقع",
			locationValue: "مصر، القاهرة",
		},
		social: {
			whatsappAria: "واتساب",
			githubAria: "جيت هاب",
			linkedinAria: "لينكد إن",
		},
		form: {
			ariaLabel: "نموذج التواصل",
			namePlaceholder: "الاسم الكامل",
			emailPlaceholder: "البريد الإلكتروني",
			subjectPlaceholder: "الموضوع",
			messagePlaceholder: "رسالتك",
			submitButton: "إرسال الرسالة",
			submitAria: "إرسال الرسالة",
		},
	},
	footer: {
		copyright: "© جميع الحقوق محفوظة.",
		poweredBy: "تطوير بواسطة",
		name: "رشدى",
		connector: "و",
		ai: "الذكاء الاصطناعي",
	},
	floatingButtons: {
		scrollTopTitle: "العودة للأعلى",
		scrollTopAria: "العودة إلى أعلى الصفحة",
	},
};
