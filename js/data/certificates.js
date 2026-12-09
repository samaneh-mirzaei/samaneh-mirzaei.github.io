// kind: "cert" | "course" | "achievement"
// Leave issuer / date / verifyUrl as null to show the dashed placeholders.
export const CERTIFICATES = [
	{
		title: "Kaggle — Python",
		titleKey: "d.cert.kagglePython",
		kind: "cert",
		image: {
			src: "assets/certificates/python-kaggle.png",
			alt: "Kaggle Python course certificate",
		},
		issuer: "Kaggle",
		date: null,
		verifyUrl: null,
	},
	{
		title: "Fakhra — Python to Industry",
		titleKey: "d.cert.fakhraPython",
		kind: "cert",
		image: {
			src: "assets/certificates/ai-dl-ml-bootcamp.jpg",
			alt: "Certificate for the Python To Industry course",
		},
		issuer: "Fakhra Science and Technology Ecosystem",
		date: null,
		verifyUrl: null,
	},
	{
		title: "Kaggle — Deep Learning",
		titleKey: "d.cert.kaggleDeepLearning",
		kind: "cert",
		image: {
			src: "assets/certificates/deep-learning-kaggle.png",
			alt: "Kaggle Deep Learning course certificate",
		},
		issuer: "Kaggle",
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
  {
    "title": "OpenAI Academy — Agents and Workflows",
    "titleKey": "d.badge.agentsWorkflows",
    "kind": "badge",
    "image": {
      "src": "assets/certificates/openai-agents-and-workflows.png",
      "alt": "OpenAI Academy Agents and Workflows badge awarded to Samaneh Mirzaei"
    },
    "issuer": "OpenAI Academy",
    "date": "2026-12-09",
    "expiresOn": "2027-06-09",
    "verifyUrl": "https://oaiacademy.credential.net/6e147f30-4a04-45bd-bde0-9440c6384c35"
  },
];

export const CERTIFICATE_KIND_KEYS = {
  badge: "d.l.badge",
	cert: "d.l.cert",
	course: "d.l.course",
	achievement: "d.l.ach",
};
