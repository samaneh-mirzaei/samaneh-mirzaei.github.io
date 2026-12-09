// kind: "cert" | "course" | "achievement"
// Leave issuer / date / verifyUrl as null to show the dashed placeholders.
export const CERTIFICATES = [
	{
		title: "Python Kaggle",
		kind: "cert",
		image: {
			src: "assets/certificates/python-kaggle.png",
			alt: "Kaggle Python course certificate",
		},
		issuer: null,
		date: null,
		verifyUrl: null,
	},
	{
		title: "Python To Industry",
		kind: "cert",
		image: {
			src: "assets/certificates/ai-dl-ml-bootcamp.jpg",
			alt: "Certificate for the Python To Industry course",
		},
		issuer: null,
		date: null,
		verifyUrl: null,
	},
	{
		title: "Deep Learning Kaggle",
		kind: "cert",
		image: {
			src: "assets/certificates/deep-learning-kaggle.png",
			alt: "Kaggle Deep Learning course certificate",
		},
		issuer: null,
		date: null,
		verifyUrl: null,
	},
  {
    title: "Anthropic — AI Fluency: Framework and foundations",
    titleKey: "d.badge.aiFluency",
    kind: "badge",
    image: { src: "assets/certificates/ai-fluency-framework-foundations.png", alt: "Anthropic Claude Academy AI Fluency course completion badge awarded to Samaneh Mirzaei" },
    issuer: "Anthropic · Claude Academy",
    date: "2026-12-09",
    documentUrl: "assets/certificates/ai-fluency-framework-foundations.pdf",
    verifyUrl: "https://academy.claude.com/verify/6f570d1ac2a7012d61b05d25b6f7ce0a",
  },
];

export const CERTIFICATE_KIND_KEYS = {
  badge: "d.l.badge",
	cert: "d.l.cert",
	course: "d.l.course",
	achievement: "d.l.ach",
};
