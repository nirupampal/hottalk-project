// import { useCallback, useEffect, useRef, useState } from "react";
// // import { authAPI, profileAPI, walletAPI, bankAPI, uploadAPI, setToken } from "./api.js";
// import {
//   authAPI,
//   profileAPI,
//   walletAPI,
//   bankAPI,
//   uploadAPI,
//   setToken,
// } from "./utils/api.js";
// import GiftPage from "./pages/GiftPage.jsx";
// import ChildrenMinorsPolicyPage from "./pages/ChildrenMinorsPolicyPage.jsx";
// import ContactUsPage from "./pages/ContactUsPage.jsx";
// import CommunityGuidelinesPage from "./pages/CommunityGuidelinesPage.jsx";
// import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
// import ShippingPolicyPage from "./pages/ShippingPolicyPage.jsx";
// import TermsConditionsPage from "./pages/TermsConditionsPage.jsx";
// import UsagePolicyPage from "./pages/UsagePolicyPage.jsx";
// import WelcomePage from "./pages/WelcomePage.jsx";
// import { useSharedBroadcastMessages } from "./sharedBroadcastMessages.js";
// import { useSharedPendingWithdrawRequest } from "./sharedWithdraw.js";
// import { useSharedWalletBalance } from "./sharedWallet.js";
// import { ROOT_NAVIGATE_EVENT } from "./rootNavigation.js";

// const LOADING_PAGE_DURATION_MS = 2600;
// const WITHDRAW_STATUS_DURATION_MS = 2200;
// const DOT_TICK_MS = 360;
// const DOT_STEPS = ["", ".", "..", "...", "..", "."];
// const MAX_UPLOAD_MB = 25;
// const MIN_UPLOAD_COUNT = 1;
// const MIN_DOC_COUNT = 2;
// const PROFILE_STORAGE_KEY = "demo-profile-card";
// const HOST_OTP_SESSION_KEY = "hottalkHostOtpSession";
// const HOST_OTP_LENGTH = 6;
// const HOST_OTP_RESEND_SECONDS = 30;
// const INITIAL_UPLOAD_STATUS = {
//   image: "Pending",
//   video: "Pending",
//   docs: "Pending",
//   audition: "Pending",
//   bank: "Pending",
// };
// const HOST_PRESENCE_DISABLED_PAGES = new Set([
//   "Loading_page",
//   "Log_in_page",
//   "Sign_up_page",
//   "Otp_verification_page",
//   "Forgot_password_page",
// ]);
// const HOST_AUTH_ENTRY_PAGES = new Set([
//   "Welcome_page",
//   "Loading_page",
//   "Log_in_page",
//   "Otp_verification_page",
//   "Forgot_password_page",
//   "Sign_up_page",
// ]);
// const HOST_AUTH_REQUIRED_PAGES = new Set([
//   "Homepage",
//   "Gift_page",
//   "ChatBot",
//   "Faqs_page",
//   "Wallet",
//   "Withdraw_status_page",
//   "Account_page",
//   "Profile_Edit_page",
//   "Upload_Image_page",
//   "Upload_Video_page",
//   "Upload_Document_page",
//   "Upload_adhaar_page",
//   "Upload_Voter_page",
//   "Upload_Pan_page",
//   "Upload_Audition_Video_page",
//   "Bank_details_page",
// ]);
// const FOOTER_BRAND = "@2026 HOTTALK";
// const FOOTER_RIGHTS = "All rights reserved";
// const createEmptyHostOtp = () => Array(HOST_OTP_LENGTH).fill("");

// const readStoredHostOtpSession = () => {
//   if (typeof window === "undefined") {
//     return null;
//   }

//   try {
//     const storedSession = window.sessionStorage.getItem(HOST_OTP_SESSION_KEY);
//     return storedSession ? JSON.parse(storedSession) : null;
//   } catch {
//     return null;
//   }
// };

// const storeHostOtpSession = (session) => {
//   if (typeof window === "undefined") {
//     return session || null;
//   }

//   if (!session?.otpSessionId) {
//     window.sessionStorage.removeItem(HOST_OTP_SESSION_KEY);
//     return null;
//   }

//   window.sessionStorage.setItem(HOST_OTP_SESSION_KEY, JSON.stringify(session));
//   return session;
// };

// const clearHostOtpSession = () => {
//   if (typeof window === "undefined") {
//     return;
//   }

//   window.sessionStorage.removeItem(HOST_OTP_SESSION_KEY);
// };

// const getHostOtpSecondsLeft = (resendAvailableAt) => {
//   if (!resendAvailableAt) {
//     return HOST_OTP_RESEND_SECONDS;
//   }

//   const difference = new Date(resendAvailableAt).getTime() - Date.now();
//   return Math.max(0, Math.ceil(difference / 1000));
// };

// const maskHostPhoneNumber = (phone) => {
//   const digits = String(phone || "")
//     .replace(/\D/g, "")
//     .slice(0, 10);

//   if (digits.length === 10) {
//     return `${digits.slice(0, 2)}xxxx${digits.slice(-4)}`;
//   }

//   return "91xxxx7896";
// };

// const buildHostIdFromPhone = (phone) => {
//   const digits = String(phone || "")
//     .replace(/\D/g, "")
//     .slice(0, 10);

//   if (digits.length < 4) {
//     return "";
//   }

//   return `HT24${digits.slice(-4)}`;
// };

// const getHostDisplayId = (user) =>
//   String(user?.username || "").trim() || buildHostIdFromPhone(user?.phone);

// const toFileEntry = (file) => ({ file, url: URL.createObjectURL(file) });
// const revokeEntry = (entry) => {
//   if (entry?.url) {
//     URL.revokeObjectURL(entry.url);
//   }
// };

// const INITIAL_SIGNUP_FORM = {
//   firstName: "",
//   lastName: "",
//   countryCode: "+91",
//   phone: "",
//   email: "",
//   dob: "",
//   gender: "",
//   agencyCode: "512364",
//   password: "",
//   confirmPassword: "",
// };
// const INITIAL_FORGOT_PASSWORD_FORM = {
//   phone: "",
//   newPassword: "",
//   confirmPassword: "",
// };

// const INITIAL_CHAT = [];
// const INITIAL_PROFILE = {
//   name: "",
//   bio: "",
//   hobbies: "",
//   username: "",
//   phone: "",
// };
// const INITIAL_BANK_FORM = {
//   holderName: "",
//   bankName: "",
//   accountNumber: "",
//   ifsc: "",
//   accountType: "",
//   passbook: null,
// };
// const LOGO_NAV_DISABLED_PAGES = new Set([
//   "Welcome_page",
//   "Loading_page",
//   "Log_in_page",
//   "Sign_up_page",
//   "Otp_verification_page",
//   "Forgot_password_page",
// ]);
// const FAQ_SECTIONS = [
//   {
//     title: "General Information",
//     count: 4,
//     questions: [
//       {
//         question: "What is Hot Talk Services?",
//         answer:
//           "Hot Talk Services is an online friendship and social networking platform strictly for users aged 18 years and above. We provide social networking and online friendship services to help people connect and interact.",
//       },
//       {
//         question: "Who can use this platform?",
//         answer:
//           "This platform is strictly intended only for individuals who are 18 years of age or older. Children and minors are not permitted to use this service.",
//       },
//       {
//         question: "What services do you offer?",
//         answer:
//           "We provide social networking and online friendship services. All services are online and virtual in nature. We do not sell, ship, or deliver any physical products.",
//       },
//       {
//         question: "Where is Hot Talk located?",
//         answer:
//           "We are located at Building No. Unit No. 11/W/2, Room No. 2, Road Street - Action Area II/04, Street No. 373, Manicasadona, Newtown, Kolkata, West Bengal - 700161, India.",
//       },
//     ],
//   },
//   {
//     title: "Age Restrictions",
//     count: 3,
//     questions: [
//       {
//         question: "Why is there an age restriction?",
//         answer:
//           "Our platform is designed for adult social networking and is strictly intended for individuals 18 years or older. This ensures a safe and appropriate environment for all users.",
//       },
//       {
//         question: "What happens if a minor is found using the platform?",
//         answer:
//           "Any account found to be operated by a minor (under 18 years) may be suspended or terminated without notice. We do not knowingly collect data from minors.",
//       },
//       {
//         question: "How do I confirm my age?",
//         answer:
//           "By registering or using the platform, you confirm that you are at least 18 years old and have the legal capacity to enter into this agreement.",
//       },
//     ],
//   },
//   {
//     title: "Account & Usage",
//     count: 4,
//     questions: [
//       {
//         question: "What are my responsibilities as a user?",
//         answer:
//           "Users are expected to: use the platform respectfully and lawfully, avoid harassment or inappropriate behavior, share accurate information, respect the privacy and consent of other members, and refrain from misleading or fraudulent activity.",
//       },
//       {
//         question: "What activities are prohibited?",
//         answer:
//           "Prohibited activities include: use by anyone under 18, posting illegal or offensive content, impersonation or scams, misuse of personal information, harassment or exploitation of other users, and any activity that violates applicable laws.",
//       },
//       {
//         question: "Can my account be suspended or terminated?",
//         answer:
//           "Yes. Accounts may be suspended or terminated for: violation of Terms & Conditions, false age or identity information, abusive or suspicious behavior, or legal/regulatory compliance.",
//       },
//       {
//         question: "How do I delete my account?",
//         answer:
//           "You can request account deletion by contacting customer support. We retain personal data only as long as necessary for providing services, legal compliance, and resolving disputes.",
//       },
//     ],
//   },
//   {
//     title: "Payments & Refunds",
//     count: 5,
//     questions: [
//       {
//         question: "Are there any paid features?",
//         answer:
//           "Certain features may require paid subscriptions or one-time payments. Prices are displayed clearly before purchase.",
//       },
//       {
//         question: "What is your refund policy?",
//         answer:
//           "All payments made on the platform are generally non-refundable, except where required by law. Refunds will not be provided for change of mind, inactivity, account violations, or dissatisfaction with interactions.",
//       },
//       {
//         question: "Can I get a refund for technical errors?",
//         answer:
//           "Refunds may be considered only if: a payment was deducted but service was not activated due to technical error, the issue is reported within 48 hours, and proof of payment is provided.",
//       },
//       {
//         question: "Can I cancel my subscription?",
//         answer:
//           "Yes, you may cancel subscriptions to avoid future charges. However, cancellation does not entitle you to a refund for the current billing period.",
//       },
//       {
//         question: "How long do refunds take to process?",
//         answer:
//           "If approved, refunds will be processed to the original payment method and may take 7-10 business days.",
//       },
//     ],
//   },
//   {
//     title: "Shipping & Delivery",
//     count: 2,
//     questions: [
//       {
//         question: "Do you ship physical products?",
//         answer:
//           "No. Hot Talk Services is a digital-only platform. We do not sell, ship, or deliver any physical products.",
//       },
//       {
//         question: "Is there a shipping policy?",
//         answer:
//           "There is no shipping policy, as no physical goods are offered or dispatched. All services provided are online and virtual in nature only.",
//       },
//     ],
//   },
//   {
//     title: "Privacy & Data Security",
//     count: 6,
//     questions: [
//       {
//         question: "What information do you collect?",
//         answer:
//           "We collect: Personal information (name, age, gender, email, phone, photos, location), Account & usage information (login details, messages, preferences, device info), and automatically collected information (cookies, log files, usage statistics).",
//       },
//       {
//         question: "How is my data used?",
//         answer:
//           "We use your information to: create and manage accounts, provide social networking features, enable user communication, improve platform functionality, ensure safety and fraud prevention, comply with legal requirements, and respond to support queries.",
//       },
//       {
//         question: "Do you share my data with third parties?",
//         answer:
//           "We do not sell or rent personal data to third parties. Information may be shared only with service providers, when required by law, to protect our legal rights, or with your consent.",
//       },
//       {
//         question: "How is my data protected?",
//         answer:
//           "We implement reasonable technical and organizational security measures to protect user data against unauthorized access, loss, misuse, and alteration.",
//       },
//       {
//         question: "What are my data rights?",
//         answer:
//           "You have the right to: access your personal data, update or correct information, request deletion of your account, and withdraw consent where applicable.",
//       },
//       {
//         question: "Do you use cookies?",
//         answer:
//           "Yes, we use cookies to maintain login sessions, improve site performance, and analyze user behavior. You may disable cookies in your browser, but some features may not function properly.",
//       },
//     ],
//   },
//   {
//     title: "Community Guidelines",
//     count: 3,
//     questions: [
//       {
//         question: "What content is allowed on the platform?",
//         answer:
//           "Users should share respectful, lawful content. You are solely responsible for the content you post or share. We reserve the right to remove any content that violates laws, morals, or platform guidelines.",
//       },
//       {
//         question: "How do I report inappropriate behavior?",
//         answer:
//           "For any concerns or complaints, contact customer support using the contact details provided. We take reports seriously and will investigate violations of our community guidelines.",
//       },
//       {
//         question: "What happens if I violate community guidelines?",
//         answer:
//           "Violation of community guidelines may result in account suspension or permanent termination without compensation.",
//       },
//     ],
//   },
//   {
//     title: "Contact & Support",
//     count: 3,
//     questions: [
//       {
//         question: "How can I contact customer support?",
//         answer:
//           "You can reach us at:\n\nEmail:\n- hottalksupport@gmail.com\n\nPhone: 7439529471",
//       },
//       {
//         question: "How do I submit a refund request?",
//         answer:
//           "Send refund requests to our customer care emails. Include transaction details and your registered email ID.",
//       },
//       {
//         question: "Who handles privacy concerns?",
//         answer:
//           "For privacy-related concerns, data requests, or grievances, contact us via our customer care email addresses.",
//       },
//     ],
//   },
//   {
//     title: "Legal & Compliance",
//     count: 4,
//     questions: [
//       {
//         question: "What laws govern this platform?",
//         answer:
//           "This platform is governed by the laws of India, including the Information Technology Act, 2000, and Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.",
//       },
//       {
//         question: "What is the jurisdiction for disputes?",
//         answer:
//           "Any disputes shall be subject to the jurisdiction of Kolkata, West Bengal courts.",
//       },
//       {
//         question: "Can the Terms & Conditions be modified?",
//         answer:
//           "Yes, we reserve the right to modify Terms & Conditions at any time. Continued use of the platform constitutes acceptance of updated terms.",
//       },
//       {
//         question: "What are the limitations of liability?",
//         answer:
//           "We are not responsible for user behavior, communications, or offline meetings. We do not guarantee uninterrupted, error-free service. Use of the platform is at your own risk.",
//       },
//     ],
//   },
//   {
//     title: "Usage Policy",
//     count: 10,
//     questions: [
//       {
//         question: "Introduction",
//         answer:
//           "This policy governs the access and use of the Hot Talk Website and related services operated by Hot Talk Services. By accessing or using our platform, users agree to comply with this policy and all applicable laws and regulations.",
//       },
//       {
//         question: "Eligibility",
//         answer:
//           "Users must be at least 18 years of age to register and use the platform.\n\nBy creating an account, users confirm that the information provided is accurate and truthful.",
//       },
//       {
//         question: "User Responsibilities",
//         answer:
//           "Users agree to:\n- Use the platform only for lawful and ethical purposes.\n- Respect other users and avoid abusive, defamatory, hateful, or misleading content.\n- Not post or share content that is obscene, harmful, threatening, or violates any law.\n- Not impersonate any individual, organization, or authority.\n- Maintain the confidentiality of their login credentials.",
//       },
//       {
//         question: "Prohibited Activities",
//         answer:
//           "The following activities are strictly prohibited:\n- Posting false, misleading, or fraudulent information.\n- Harassment, stalking, or bullying of other users.\n- Sharing content that promotes violence, discrimination, or illegal activities.\n- Uploading viruses, malware, or attempting to disrupt the website's functionality.\n- Unauthorized collection or misuse of personal data of other users.",
//       },
//       {
//         question: "Content Ownership and Rights",
//         answer:
//           "Users retain ownership of the content they post but grant Hot Talk services a non-exclusive right to display, distribute, and promote such content on the platform.\n\nThe platform reserves the right to remove any content that violates this policy without prior notice.",
//       },
//       {
//         question: "Privacy and Data Protection",
//         answer:
//           "User data will be handled in accordance with applicable data protection laws.\n\nPersonal information will not be shared with third parties without user consent, except where required by law.",
//       },
//       {
//         question: "Account Suspension or Termination",
//         answer:
//           "Hot Talk  reserves the right to suspend or terminate any account:\n- For violation of this policy\n- For providing false information\n- For engaging in activities harmful to the platform or its users\n\nSuch action may be taken without prior notice.",
//       },
//       {
//         question: "Limitation of Liability",
//         answer:
//           'The platform is provided on an "as-is" basis. Hot Talk Services shall not be responsible for:\n- User-generated content\n- Any loss, damage, or dispute arising from the use of the platform',
//       },
//       {
//         question: "Policy Updates",
//         answer:
//           "This policy may be updated or modified at any time. Continued use of the website after changes indicates acceptance of the revised policy.",
//       },
//       {
//         question: "Contact Information",
//         answer:
//           "For any queries, complaints, or support, please contact:\n\nHot Talk Services\nBuilding No. Unit No-11/W/2, Room 2\nRoad Street - Action Area II/04, Street No. 373\nManicasadona, Newtown\nKolkata, West Bengal - 700161\n\nEmail:\nhottalksupport@gmail.com\n\nPhone: 7439529471",
//       },
//     ],
//   },
// ];

// const normalizePathname = (pathname) => {
//   if (!pathname || pathname === "/") {
//     return "/";
//   }

//   return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
// };

// const PAGE_PATHS = {
//   Welcome_page: "/",
//   Loading_page: "/host",
//   Log_in_page: "/login",
//   Otp_verification_page: "/verify-otp",
//   Forgot_password_page: "/forgot-password",
//   Sign_up_page: "/signup",
//   Homepage: "/home",
//   Gift_page: "/gift",
//   ChatBot: "/chatbot",
//   Faqs_page: "/faqs",
//   Wallet: "/wallet",
//   Withdraw_status_page: "/withdraw-status",
//   Account_page: "/account",
//   Profile_Edit_page: "/profile-edit",
//   Upload_Image_page: "/upload-image",
//   Upload_Video_page: "/upload-video",
//   Upload_Document_page: "/upload-document",
//   Upload_adhaar_page: "/upload-aadhaar",
//   Upload_Voter_page: "/upload-voter",
//   Upload_Pan_page: "/upload-pan",
//   Upload_Audition_Video_page: "/upload-audition-video",
//   Bank_details_page: "/bank-details",
//   Privacy_policy_page: "/privacy-policy",
//   Terms_conditions_page: "/terms-and-conditions",
//   Community_guidelines_page: "/community-guidelines",
//   Children_minors_policy_page: "/children-minors-policy",
//   Shipping_policy_page: "/shipping-policy",
//   Usage_policy_page: "/usage-policy",
//   Contact_us_page: "/contact-us",
// };

// const PATH_PAGES = {
//   "/": "Welcome_page",
//   "/welcome": "Welcome_page",
//   "/host": "Loading_page",
//   "/login": "Log_in_page",
//   "/verify-otp": "Otp_verification_page",
//   "/forgot-password": "Forgot_password_page",
//   "/signup": "Sign_up_page",
//   "/home": "Homepage",
//   "/gift": "Gift_page",
//   "/chatbot": "ChatBot",
//   "/faqs": "Faqs_page",
//   "/wallet": "Wallet",
//   "/withdraw-status": "Withdraw_status_page",
//   "/account": "Account_page",
//   "/profile-edit": "Profile_Edit_page",
//   "/upload-image": "Upload_Image_page",
//   "/upload-video": "Upload_Video_page",
//   "/upload-document": "Upload_Document_page",
//   "/upload-aadhaar": "Upload_adhaar_page",
//   "/upload-voter": "Upload_Voter_page",
//   "/upload-pan": "Upload_Pan_page",
//   "/upload-audition-video": "Upload_Audition_Video_page",
//   "/bank-details": "Bank_details_page",
//   "/privacy-policy": "Privacy_policy_page",
//   "/terms-and-conditions": "Terms_conditions_page",
//   "/community-guidelines": "Community_guidelines_page",
//   "/children-minors-policy": "Children_minors_policy_page",
//   "/shipping-policy": "Shipping_policy_page",
//   "/usage-policy": "Usage_policy_page",
//   "/contact-us": "Contact_us_page",
// };

// const getPageForPath = (pathname) => {
//   const normalizedPath = normalizePathname(pathname);
//   return PATH_PAGES[normalizedPath] ?? "Welcome_page";
// };

// const getPathForPage = (page) => PAGE_PATHS[page] ?? "/";

// const isHostPresenceEnabledPage = (page) =>
//   !HOST_PRESENCE_DISABLED_PAGES.has(page);

// export default function App() {
//   const [currentPage, setCurrentPage] = useState(() =>
//     getPageForPath(window.location.pathname),
//   );
//   const [dotStep, setDotStep] = useState(0);
//   const [loadingLogoSrc, setLoadingLogoSrc] = useState("/logo_2.png");
//   const [loginLogoSrc, setLoginLogoSrc] = useState("/logo_2.png");
//   const [signupLogoSrc, setSignupLogoSrc] = useState("/logo_2.png");
//   const [showPassword, setShowPassword] = useState(false);
//   const [showSignupPassword, setShowSignupPassword] = useState(false);
//   const [showSignupConfirmPassword, setShowSignupConfirmPassword] =
//     useState(false);
//   const [credentials, setCredentials] = useState({ phone: "", password: "" });
//   const [agreements, setAgreements] = useState({
//     terms: false,
//     privacy: false,
//   });
//   const [signupForm, setSignupForm] = useState(INITIAL_SIGNUP_FORM);
//   const [forgotPasswordForm, setForgotPasswordForm] = useState(
//     INITIAL_FORGOT_PASSWORD_FORM,
//   );
//   const [signupError, setSignupError] = useState("");
//   const [loginError, setLoginError] = useState("");
//   const [loginMessage, setLoginMessage] = useState("");
//   const [forgotPasswordError, setForgotPasswordError] = useState("");
//   const [forgotPasswordMessage, setForgotPasswordMessage] = useState("");
//   const [isLoggingIn, setIsLoggingIn] = useState(false);
//   const [isSubmittingForgotPassword, setIsSubmittingForgotPassword] =
//     useState(false);
//   const [hostOtpSession, setHostOtpSession] = useState(() =>
//     readStoredHostOtpSession(),
//   );
//   const [otpCode, setOtpCode] = useState(() => createEmptyHostOtp());
//   const [otpError, setOtpError] = useState("");
//   const [otpMessage, setOtpMessage] = useState("");
//   const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
//   const [isResendingOtp, setIsResendingOtp] = useState(false);
//   const [showForgotNewPassword, setShowForgotNewPassword] = useState(false);
//   const [showForgotConfirmPassword, setShowForgotConfirmPassword] =
//     useState(false);
//   const [otpSecondsLeft, setOtpSecondsLeft] = useState(() =>
//     getHostOtpSecondsLeft(readStoredHostOtpSession()?.resendAvailableAt),
//   );
//   const [isSigningUp, setIsSigningUp] = useState(false);
//   const [authUser, setAuthUser] = useState(null);
//   const [users, setUsers] = useState([]);
//   const [chatMessages, setChatMessages] = useState(INITIAL_CHAT);
//   const [broadcastMessages] = useSharedBroadcastMessages();
//   const [chatInput, setChatInput] = useState("");
//   const chatbotBodyRef = useRef(null);
//   const [walletAmount, setWalletAmount] = useState("");
//   const [walletUpi, setWalletUpi] = useState("");
//   const [walletMessage, setWalletMessage] = useState("");
//   const [walletMessageType, setWalletMessageType] = useState("info");
//   const [walletBalance, setWalletBalance] = useSharedWalletBalance(authUser);
//   const [pendingWithdrawRequest, setPendingWithdrawRequest] =
//     useSharedPendingWithdrawRequest(authUser);
//   const [lastWithdrawUpi, setLastWithdrawUpi] = useState("userxxx@ybl");
//   const [lastWithdrawAmount, setLastWithdrawAmount] = useState("");
//   const otpInputRefs = useRef([]);
//   const visibleChatMessages = [
//     ...chatMessages,
//     ...broadcastMessages.map((message) => ({
//       id: message.id,
//       role: message.source,
//       text: message.text,
//       createdAt: message.createdAt,
//     })),
//   ].sort((left, right) => left.createdAt - right.createdAt);
//   const [profile, setProfile] = useState(INITIAL_PROFILE);
//   const [showProfileCard, setShowProfileCard] = useState(false);
//   const [uploadFiles, setUploadFiles] = useState([]);
//   const [uploadError, setUploadError] = useState("");
//   const [uploadVideoFiles, setUploadVideoFiles] = useState([]);
//   const [uploadVideoError, setUploadVideoError] = useState("");
//   const [uploadDocFiles, setUploadDocFiles] = useState([]);
//   const [uploadDocError, setUploadDocError] = useState("");
//   const [docUploading, setDocUploading] = useState(false);
//   const [aadhaarFront, setAadhaarFront] = useState(null);
//   const [aadhaarBack, setAadhaarBack] = useState(null);
//   const [aadhaarError, setAadhaarError] = useState("");
//   const [aadhaarFrontUploadId, setAadhaarFrontUploadId] = useState(null);
//   const [aadhaarBackUploadId, setAadhaarBackUploadId] = useState(null);
//   const [voterFront, setVoterFront] = useState(null);
//   const [voterBack, setVoterBack] = useState(null);
//   const [voterError, setVoterError] = useState("");
//   const [voterFrontUploadId, setVoterFrontUploadId] = useState(null);
//   const [voterBackUploadId, setVoterBackUploadId] = useState(null);
//   const [panFront, setPanFront] = useState(null);
//   const [panBack, setPanBack] = useState(null);
//   const [panError, setPanError] = useState("");
//   const [panFrontUploadId, setPanFrontUploadId] = useState(null);
//   const [panBackUploadId, setPanBackUploadId] = useState(null);
//   const [aadhaarUploaded, setAadhaarUploaded] = useState(false);
//   const [voterUploaded, setVoterUploaded] = useState(false);
//   const [panUploaded, setPanUploaded] = useState(false);
//   const [docsBundleUploaded, setDocsBundleUploaded] = useState(false);
//   const resetDocumentsState = useCallback(() => {
//     revokeEntry(aadhaarFront);
//     revokeEntry(aadhaarBack);
//     revokeEntry(voterFront);
//     revokeEntry(voterBack);
//     revokeEntry(panFront);
//     revokeEntry(panBack);
//     setAadhaarFront(null);
//     setAadhaarBack(null);
//     setVoterFront(null);
//     setVoterBack(null);
//     setPanFront(null);
//     setPanBack(null);
//     setAadhaarError("");
//     setVoterError("");
//     setPanError("");
//     setAadhaarUploaded(false);
//     setVoterUploaded(false);
//     setPanUploaded(false);
//     setAadhaarFrontUploadId(null);
//     setAadhaarBackUploadId(null);
//     setVoterFrontUploadId(null);
//     setVoterBackUploadId(null);
//     setPanFrontUploadId(null);
//     setPanBackUploadId(null);
//     setDocsBundleUploaded(false);
//     uploadDocFiles.forEach((item) => revokeEntry(item));
//     setUploadDocFiles([]);
//     setUploadDocError("");
//     setDocUploading(false);
//     setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
//   }, [
//     aadhaarBack,
//     aadhaarFront,
//     panBack,
//     panFront,
//     uploadDocFiles,
//     voterBack,
//     voterFront,
//   ]);
//   const updateDocsStatus = useCallback(
//     (next = {}) => {
//       const a =
//         "aadhaarUploaded" in next ? next.aadhaarUploaded : aadhaarUploaded;
//       const v = "voterUploaded" in next ? next.voterUploaded : voterUploaded;
//       const p = "panUploaded" in next ? next.panUploaded : panUploaded;
//       const bundle =
//         "docsBundleUploaded" in next
//           ? next.docsBundleUploaded
//           : docsBundleUploaded;
//       // Show "Uploaded" only when bulk docs are uploaded OR all three cards are uploaded
//       const status = bundle || (a && v && p) ? "Uploaded" : "Pending";
//       setUploadStatus((prev) => ({ ...prev, docs: status }));
//     },
//     [aadhaarUploaded, docsBundleUploaded, panUploaded, voterUploaded],
//   );
//   const [auditionFiles, setAuditionFiles] = useState([]);
//   const [auditionError, setAuditionError] = useState("");
//   const [bankForm, setBankForm] = useState(INITIAL_BANK_FORM);
//   const [bankFileError, setBankFileError] = useState("");
//   const [openFaqSection, setOpenFaqSection] = useState(null);
//   const [openFaqQuestions, setOpenFaqQuestions] = useState(() => new Set());
//   const [uploadStatus, setUploadStatus] = useState(() => ({
//     ...INITIAL_UPLOAD_STATUS,
//   }));
//   const [avatarUrl, setAvatarUrl] = useState("");
//   const [avatarUploading, setAvatarUploading] = useState(false);
//   const [imageUploading, setImageUploading] = useState(false);
//   const [videoUploading, setVideoUploading] = useState(false);
//   const avatarInputRef = useRef(null);
//   const otpCodeValue = otpCode.join("");

//   const formatSentence = useCallback((value, fallback) => {
//     const trimmed = value?.trim();
//     if (!trimmed) return fallback;
//     return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
//   }, []);

//   const displayName = formatSentence(profile.name, "Demo Account");
//   const displayBio = profile.bio || "";
//   const displayHobbies = profile.hobbies || "";
//   const currentHostDisplayId = getHostDisplayId({
//     username: authUser?.username || profile.username,
//     phone: authUser?.phone || profile.phone || credentials.phone,
//   });
//   const isProfileComplete = [
//     "image",
//     "video",
//     "docs",
//     "audition",
//     "bank",
//   ].every(
//     (key) =>
//       String(uploadStatus[key] || "")
//         .trim()
//         .toLowerCase() === "uploaded",
//   );

//   const renderDocLink = (entry, key, onDelete) =>
//     entry ? (
//       <div
//         key={key}
//         style={{ display: "flex", gap: "10px", alignItems: "center" }}
//       >
//         <button
//           type="button"
//           className="upload-file upload-file-inline"
//           onClick={() =>
//             window.open(entry.url, "_blank", "noopener,noreferrer")
//           }
//         >
//           <span className="upload-file-icon" aria-hidden="true" />
//           <span className="upload-file-name">{entry.file.name}</span>
//         </button>
//         {onDelete ? (
//           <button
//             type="button"
//             className="upload-file upload-file-inline"
//             onClick={onDelete}
//           >
//             Delete
//           </button>
//         ) : null}
//       </div>
//     ) : null;

//   const navigateTo = useCallback((page, options = {}) => {
//     const { push = true } = options;
//     setCurrentPage(page);
//     const state = { page };
//     const path = getPathForPage(page);
//     if (push) {
//       window.history.pushState(state, "", path);
//     } else {
//       window.history.replaceState(state, "", path);
//     }
//   }, []);

//   const navigateRoot = useCallback((path) => {
//     window.dispatchEvent(
//       new CustomEvent(ROOT_NAVIGATE_EVENT, {
//         detail: { path },
//       }),
//     );
//   }, []);

//   const syncHostUserState = useCallback((user) => {
//     if (!user) {
//       return;
//     }

//     const nextName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
//     const nextProfile = {
//       name: nextName || "",
//       bio: user.bio ?? "",
//       hobbies: user.hobbies ?? "",
//       username: user.username || buildHostIdFromPhone(user.phone),
//       phone: user.phone ?? "",
//     };

//     setAuthUser(user);
//     setProfile((prev) => ({
//       ...prev,
//       ...nextProfile,
//     }));
//     setAvatarUrl(user.avatar || "");
//     setUploadStatus({
//       ...INITIAL_UPLOAD_STATUS,
//       ...(user.uploadStatus || {}),
//     });

//     try {
//       window.localStorage.setItem(
//         PROFILE_STORAGE_KEY,
//         JSON.stringify(nextProfile),
//       );
//     } catch {}
//   }, []);

//   const applyHostAuthSession = useCallback(
//     (data, options = {}) => {
//       const { nextPage = "Homepage", push = true } = options;
//       resetDocumentsState();
//       clearHostOtpSession();
//       setHostOtpSession(null);
//       setOtpCode(createEmptyHostOtp());
//       setOtpError("");
//       setOtpMessage("");
//       setLoginError("");
//       setLoginMessage("");
//       setOtpSecondsLeft(HOST_OTP_RESEND_SECONDS);
//       setToken(data.token);
//       if (data.user) {
//         syncHostUserState(data.user);
//       }

//       if (nextPage) {
//         navigateTo(nextPage, { push });
//       }
//     },
//     [navigateTo, resetDocumentsState, syncHostUserState],
//   );

//   const logoutHost = useCallback(
//     async ({ push = true } = {}) => {
//       try {
//         await authAPI.logout();
//       } catch {}

//       resetDocumentsState();
//       clearHostOtpSession();
//       setHostOtpSession(null);
//       setOtpCode(createEmptyHostOtp());
//       setOtpError("");
//       setOtpMessage("");
//       setLoginMessage("");
//       setForgotPasswordError("");
//       setForgotPasswordMessage("");
//       setForgotPasswordForm(INITIAL_FORGOT_PASSWORD_FORM);
//       setOtpSecondsLeft(HOST_OTP_RESEND_SECONDS);
//       setToken(null);
//       setAuthUser(null);
//       setProfile(INITIAL_PROFILE);
//       setAvatarUrl("");
//       setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
//       setShowProfileCard(false);
//       try {
//         window.localStorage.removeItem(PROFILE_STORAGE_KEY);
//       } catch {}
//       navigateTo("Log_in_page", { push });
//     },
//     [navigateTo, resetDocumentsState],
//   );

//   const onLogoClick = useCallback(() => {
//     if (LOGO_NAV_DISABLED_PAGES.has(currentPage)) {
//       return;
//     }
//     navigateTo("Homepage");
//   }, [currentPage, navigateTo]);

//   const onAvatarClick = useCallback(() => {
//     if (currentPage === "Account_page") {
//       setShowProfileCard((prev) => !prev);
//       return;
//     }
//     navigateTo("Account_page");
//   }, [currentPage, navigateTo]);

//   const onGiftCardClick = useCallback(() => {
//     navigateTo("Gift_page");
//   }, [navigateTo]);

//   const onFaqSectionToggle = useCallback((sectionTitle) => {
//     setOpenFaqSection((prev) => (prev === sectionTitle ? null : sectionTitle));
//     setOpenFaqQuestions(new Set());
//   }, []);

//   const onFaqQuestionToggle = useCallback((questionId) => {
//     setOpenFaqQuestions((prev) => {
//       const next = new Set(prev);
//       if (next.has(questionId)) {
//         next.delete(questionId);
//       } else {
//         next.add(questionId);
//       }
//       return next;
//     });
//   }, []);

//   const renderBottomNav = (activePage = currentPage) => {
//     const isHomePage = activePage === "Homepage";
//     const isWalletPage = activePage === "Wallet";
//     const isAccountPage = activePage === "Account_page";

//     return (
//       <nav className="home-nav home-nav-bottom" aria-label="Primary navigation">
//         <button
//           type="button"
//           className={`home-link${isHomePage ? " home-link-active" : ""}`}
//           onClick={() => navigateTo("Homepage")}
//           disabled={isHomePage}
//           aria-current={isHomePage ? "page" : undefined}
//         >
//           <span className="home-icon" aria-hidden="true">
//             <svg viewBox="0 0 24 24" width="22" height="22">
//               <path
//                 fill="currentColor"
//                 d="M12 3l9 7h-3v10h-5v-6H11v6H6V10H3l9-7z"
//               />
//             </svg>
//           </span>
//           <span className="home-label">Home</span>
//         </button>
//         <button
//           type="button"
//           className={`home-link${isWalletPage ? " home-link-active" : ""}`}
//           onClick={() => navigateTo("Wallet")}
//           disabled={isWalletPage}
//           aria-current={isWalletPage ? "page" : undefined}
//         >
//           <span className="home-icon" aria-hidden="true">
//             <svg viewBox="0 0 24 24" width="22" height="22">
//               <path
//                 fill="currentColor"
//                 d="M4 7h14a3 3 0 0 1 3 3v1h-5a3 3 0 0 0 0 6h5v1a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zm12 6a1 1 0 0 0 0 2h4v-2h-4z"
//               />
//             </svg>
//           </span>
//           <span className="home-label">Wallet</span>
//         </button>
//         <button
//           type="button"
//           className={`home-link${isAccountPage ? " home-link-active" : ""}`}
//           onClick={() => navigateTo("Account_page")}
//           disabled={isAccountPage}
//           aria-current={isAccountPage ? "page" : undefined}
//         >
//           <span className="home-icon" aria-hidden="true">
//             <svg viewBox="0 0 24 24" width="22" height="22">
//               <path
//                 fill="currentColor"
//                 d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4z"
//               />
//             </svg>
//           </span>
//           <span className="home-label">Account</span>
//         </button>
//       </nav>
//     );
//   };

//   useEffect(() => {
//     const initialPage = getPageForPath(window.location.pathname);
//     setCurrentPage(initialPage);
//     window.history.replaceState(
//       { page: initialPage },
//       "",
//       getPathForPage(initialPage),
//     );
//     const onPopState = (event) => {
//       const nextPage =
//         event.state?.page ?? getPageForPath(window.location.pathname);
//       setCurrentPage(nextPage);
//     };
//     window.addEventListener("popstate", onPopState);
//     return () => window.removeEventListener("popstate", onPopState);
//   }, []);

//   useEffect(() => {
//     if (currentPage === "Log_in_page") {
//       try {
//         const blockedMessage = localStorage.getItem("hottalk_blocked_message");
//         if (blockedMessage) {
//           setLoginError(blockedMessage);
//           localStorage.removeItem("hottalk_blocked_message");
//         }
//       } catch {}
//     }

//     if (currentPage !== "Loading_page") {
//       return undefined;
//     }

//     const interval = window.setInterval(() => {
//       setDotStep((prev) => (prev + 1) % DOT_STEPS.length);
//     }, DOT_TICK_MS);

//     return () => window.clearInterval(interval);
//   }, [currentPage]);

//   useEffect(() => {
//     if (currentPage !== "Otp_verification_page") {
//       return;
//     }

//     if (!hostOtpSession?.otpSessionId) {
//       navigateTo("Log_in_page", { push: false });
//     }
//   }, [currentPage, hostOtpSession?.otpSessionId, navigateTo]);

//   useEffect(() => {
//     if (currentPage !== "Otp_verification_page") {
//       return undefined;
//     }

//     const frameId = window.requestAnimationFrame(() => {
//       otpInputRefs.current[0]?.focus();
//       otpInputRefs.current[0]?.select();
//     });

//     return () => window.cancelAnimationFrame(frameId);
//   }, [currentPage, hostOtpSession?.otpSessionId]);

//   useEffect(() => {
//     setOtpSecondsLeft(getHostOtpSecondsLeft(hostOtpSession?.resendAvailableAt));
//   }, [hostOtpSession?.resendAvailableAt]);

//   useEffect(() => {
//     if (currentPage !== "Otp_verification_page" || otpSecondsLeft <= 0) {
//       return undefined;
//     }

//     const timer = window.setInterval(() => {
//       setOtpSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
//     }, 1000);

//     return () => window.clearInterval(timer);
//   }, [currentPage, otpSecondsLeft]);

//   useEffect(() => {
//     if (currentPage !== "Loading_page") {
//       return undefined;
//     }

//     // Check for Google OAuth token in URL
//     const urlParams = new URLSearchParams(window.location.search);
//     const tokenFromUrl = urlParams.get("token");
//     const storedToken =
//       tokenFromUrl || window.localStorage.getItem("hottalk_token");
//     if (storedToken) {
//       if (tokenFromUrl) {
//         setToken(tokenFromUrl);
//       }
//       window.history.replaceState({}, "", window.location.pathname);

//       authAPI
//         .getMe()
//         .then((data) => {
//           if (data.success && data.user) {
//             applyHostAuthSession(
//               {
//                 token: storedToken,
//                 user: data.user,
//               },
//               {
//                 nextPage: "Homepage",
//                 push: false,
//               },
//             );
//           } else {
//             setToken(null);
//             try {
//               window.localStorage.removeItem(PROFILE_STORAGE_KEY);
//             } catch {}
//             navigateTo("Log_in_page", { push: false });
//           }
//         })
//         .catch(() => {
//           setToken(null);
//           try {
//             window.localStorage.removeItem(PROFILE_STORAGE_KEY);
//           } catch {}
//           navigateTo("Log_in_page", { push: false });
//         });
//       return undefined;
//     }

//     // `/host` should always continue to login unless it is a fresh OAuth callback.
//     setToken(null);
//     setAuthUser(null);
//     setProfile(INITIAL_PROFILE);
//     setAvatarUrl("");
//     setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
//     try {
//       window.localStorage.removeItem(PROFILE_STORAGE_KEY);
//     } catch {}
//     authAPI.logout().catch(() => {});

//     const timer = window.setTimeout(() => {
//       navigateTo("Log_in_page", { push: false });
//     }, LOADING_PAGE_DURATION_MS);

//     return () => window.clearTimeout(timer);
//   }, [applyHostAuthSession, currentPage, navigateTo]);

//   useEffect(() => {
//     if (currentPage === "Loading_page" || authUser) {
//       return undefined;
//     }

//     const savedToken = window.localStorage.getItem("hottalk_token");

//     if (!savedToken) {
//       if (HOST_AUTH_REQUIRED_PAGES.has(currentPage)) {
//         setProfile(INITIAL_PROFILE);
//         setAvatarUrl("");
//         setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
//         try {
//           window.localStorage.removeItem(PROFILE_STORAGE_KEY);
//         } catch {}
//         navigateTo("Log_in_page", { push: false });
//       }
//       return undefined;
//     }

//     let isCancelled = false;

//     authAPI
//       .getMe()
//       .then((data) => {
//         if (isCancelled) {
//           return;
//         }

//         if (data.success && data.user) {
//           applyHostAuthSession(
//             {
//               token: savedToken,
//               user: data.user,
//             },
//             {
//               nextPage: HOST_AUTH_ENTRY_PAGES.has(currentPage)
//                 ? "Homepage"
//                 : currentPage,
//               push: false,
//             },
//           );
//           return;
//         }

//         throw new Error("Unable to restore host session.");
//       })
//       .catch((error) => {
//         if (isCancelled) {
//           return;
//         }

//         console.error("Failed to restore host session:", error);
//         setToken(null);
//         setAuthUser(null);
//         setProfile(INITIAL_PROFILE);
//         setAvatarUrl("");
//         setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
//         try {
//           window.localStorage.removeItem(PROFILE_STORAGE_KEY);
//         } catch {}

//         if (HOST_AUTH_REQUIRED_PAGES.has(currentPage)) {
//           navigateTo("Log_in_page", { push: false });
//         }
//       });

//     return () => {
//       isCancelled = true;
//     };
//   }, [applyHostAuthSession, authUser, currentPage, navigateTo]);

//   useEffect(() => {
//     if (!authUser || !isHostPresenceEnabledPage(currentPage)) {
//       return undefined;
//     }

//     const syncPresence = () => {
//       authAPI.heartbeatPresence().catch(() => {});
//     };

//     syncPresence();

//     const handleVisibilityChange = () => {
//       if (document.visibilityState === "visible") {
//         syncPresence();
//       }
//     };

//     document.addEventListener("visibilitychange", handleVisibilityChange);

//     return () => {
//       document.removeEventListener("visibilitychange", handleVisibilityChange);
//     };
//   }, [authUser, currentPage]);

//   useEffect(() => {
//     const loadUsers = async () => {
//       try {
//         const data = await profileAPI.getAllUsers();
//         console.log("ALL USERS:", data);

//         if (data.success) {
//           setUsers(data.users);
//         }
//       } catch (err) {
//         console.error("Failed to load users", err);
//       }
//     };

//     loadUsers();
//   }, []);

//   useEffect(() => {
//     const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
//     if (!savedProfile) {
//       return undefined;
//     }
//     try {
//       const parsed = JSON.parse(savedProfile);
//       setProfile((prev) => ({ ...prev, ...parsed }));
//     } catch (error) {
//       console.warn("Failed to parse saved profile", error);
//     }
//     return undefined;
//   }, []);

//   useEffect(() => {
//     if (currentPage !== "Account_page") {
//       setShowProfileCard(false);
//     }
//     if (currentPage === "Bank_details_page") {
//       bankAPI
//         .get()
//         .then((data) => {
//           if (data.success && data.bank) {
//             setBankForm((prev) => ({
//               ...prev,
//               holderName: data.bank.holderName || "",
//               bankName: data.bank.bankName || "",
//               accountNumber: data.bank.accountNumber || "",
//               ifsc: data.bank.ifsc || "",
//               accountType: data.bank.accountType || "",
//             }));
//           }
//         })
//         .catch((err) => console.error("Failed to load bank details", err));
//     }
//   }, [currentPage]);

//   useEffect(() => {
//     walletAPI
//       .get()
//       .then((data) => {
//         const balanceValue = data?.wallet?.balance ?? data?.balance;
//         if (data?.success && typeof balanceValue === "number") {
//           setWalletBalance(balanceValue);
//         } else if (balanceValue != null) {
//           const parsed = Number(balanceValue);
//           if (Number.isFinite(parsed)) setWalletBalance(parsed);
//         }
//       })
//       .catch((err) => {
//         console.error("Failed to load wallet balance", err);
//       });
//   }, []);

//   useEffect(() => {
//     if (currentPage !== "Withdraw_status_page") {
//       return undefined;
//     }
//     const timer = window.setTimeout(() => {
//       navigateTo("Homepage", { push: false });
//     }, WITHDRAW_STATUS_DURATION_MS);
//     return () => window.clearTimeout(timer);
//   }, [currentPage, navigateTo]);

//   useEffect(() => {
//     if (currentPage !== "ChatBot") {
//       return;
//     }

//     const container = chatbotBodyRef.current;
//     if (!container) {
//       return;
//     }

//     window.requestAnimationFrame(() => {
//       container.scrollTo({
//         top: container.scrollHeight,
//         behavior: "smooth",
//       });
//     });
//   }, [visibleChatMessages, currentPage]);

//   const onInputChange = (event) => {
//     const { name, value } = event.target;
//     setCredentials((prev) => ({
//       ...prev,
//       [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
//     }));
//     setLoginError("");
//     setLoginMessage("");
//   };

//   const onAgreementChange = (event) => {
//     const { name, checked } = event.target;
//     setAgreements((prev) => ({ ...prev, [name]: checked }));
//   };

//   const returnToHostLogin = useCallback(() => {
//     clearHostOtpSession();
//     setHostOtpSession(null);
//     setOtpCode(createEmptyHostOtp());
//     setOtpError("");
//     setOtpMessage("");
//     setForgotPasswordError("");
//     setForgotPasswordMessage("");
//     setForgotPasswordForm(INITIAL_FORGOT_PASSWORD_FORM);
//     setOtpSecondsLeft(HOST_OTP_RESEND_SECONDS);
//     navigateTo("Log_in_page");
//   }, [navigateTo]);

//   const onForgotPasswordInputChange = (event) => {
//     const { name, value } = event.target;
//     setForgotPasswordForm((prev) => ({
//       ...prev,
//       [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
//     }));
//     setForgotPasswordError("");
//     setForgotPasswordMessage("");
//   };

//   const onOtpDigitChange = useCallback((index, event) => {
//     const digits = event.target.value.replace(/\D/g, "");

//     setOtpError("");

//     if (!digits) {
//       setOtpCode((prev) => {
//         const next = [...prev];
//         next[index] = "";
//         return next;
//       });
//       return;
//     }

//     setOtpCode((prev) => {
//       const next = [...prev];
//       let cursor = index;

//       for (const digit of digits) {
//         if (cursor >= HOST_OTP_LENGTH) {
//           break;
//         }
//         next[cursor] = digit;
//         cursor += 1;
//       }

//       return next;
//     });

//     const nextFocusIndex = Math.min(index + digits.length, HOST_OTP_LENGTH - 1);
//     window.requestAnimationFrame(() => {
//       otpInputRefs.current[nextFocusIndex]?.focus();
//       otpInputRefs.current[nextFocusIndex]?.select();
//     });
//   }, []);

//   const onOtpDigitKeyDown = useCallback(
//     (index, event) => {
//       if (event.key === "Backspace") {
//         event.preventDefault();
//         setOtpError("");

//         if (otpCode[index]) {
//           setOtpCode((prev) => {
//             const next = [...prev];
//             next[index] = "";
//             return next;
//           });
//           return;
//         }

//         if (index > 0) {
//           setOtpCode((prev) => {
//             const next = [...prev];
//             next[index - 1] = "";
//             return next;
//           });

//           window.requestAnimationFrame(() => {
//             otpInputRefs.current[index - 1]?.focus();
//             otpInputRefs.current[index - 1]?.select();
//           });
//         }

//         return;
//       }

//       if (event.key === "Delete") {
//         event.preventDefault();
//         setOtpError("");
//         setOtpCode((prev) => {
//           const next = [...prev];
//           next[index] = "";
//           return next;
//         });
//         return;
//       }

//       if (event.key === "ArrowLeft" && index > 0) {
//         event.preventDefault();
//         otpInputRefs.current[index - 1]?.focus();
//         otpInputRefs.current[index - 1]?.select();
//         return;
//       }

//       if (event.key === "ArrowRight" && index < HOST_OTP_LENGTH - 1) {
//         event.preventDefault();
//         otpInputRefs.current[index + 1]?.focus();
//         otpInputRefs.current[index + 1]?.select();
//       }
//     },
//     [otpCode],
//   );

//   const onOtpPaste = useCallback((event) => {
//     const pastedDigits = event.clipboardData
//       .getData("text")
//       .replace(/\D/g, "")
//       .slice(0, HOST_OTP_LENGTH);

//     if (!pastedDigits) {
//       return;
//     }

//     event.preventDefault();
//     setOtpError("");

//     const nextOtp = createEmptyHostOtp();
//     pastedDigits.split("").forEach((digit, index) => {
//       nextOtp[index] = digit;
//     });

//     setOtpCode(nextOtp);

//     window.requestAnimationFrame(() => {
//       const focusIndex = Math.min(pastedDigits.length, HOST_OTP_LENGTH - 1);
//       otpInputRefs.current[focusIndex]?.focus();
//       otpInputRefs.current[focusIndex]?.select();
//     });
//   }, []);

//   const onResendHostOtp = useCallback(async () => {
//     if (!hostOtpSession?.otpSessionId || isResendingOtp) {
//       return;
//     }

//     setOtpError("");
//     setOtpMessage("");
//     setIsResendingOtp(true);

//     try {
//       const response = await authAPI.sendOtp(hostOtpSession.otpSessionId);
//       const nextOtpSession = storeHostOtpSession({
//         ...hostOtpSession,
//         ...response,
//       });

//       setHostOtpSession(nextOtpSession);
//       setOtpCode(createEmptyHostOtp());
//       setOtpSecondsLeft(getHostOtpSecondsLeft(response.resendAvailableAt));
//       setOtpMessage(response.message || "OTP sent successfully.");
//     } catch (error) {
//       setOtpError(error.message || "Could not resend OTP.");
//     } finally {
//       setIsResendingOtp(false);
//     }
//   }, [hostOtpSession, isResendingOtp]);

//   const onVerifyHostOtp = useCallback(
//     async (event) => {
//       event.preventDefault();

//       if (!hostOtpSession?.otpSessionId || isVerifyingOtp) {
//         return;
//       }

//       if (otpCodeValue.length !== HOST_OTP_LENGTH) {
//         setOtpError("OTP must be 6 digits.");
//         return;
//       }

//       setOtpError("");
//       setOtpMessage("");
//       setIsVerifyingOtp(true);

//       try {
//         if (hostOtpSession?.purpose === "password_reset") {
//           const response = await authAPI.verifyForgotPasswordOtp(
//             hostOtpSession.otpSessionId,
//             otpCodeValue,
//           );

//           clearHostOtpSession();
//           setHostOtpSession(null);
//           setOtpCode(createEmptyHostOtp());
//           setOtpMessage("");
//           setOtpError("");
//           setCredentials({
//             phone: hostOtpSession.phone || credentials.phone,
//             password: "",
//           });
//           setForgotPasswordForm(INITIAL_FORGOT_PASSWORD_FORM);
//           setForgotPasswordError("");
//           setForgotPasswordMessage("");
//           setLoginError("");
//           setLoginMessage(
//             response.message ||
//               "Password updated successfully. Please login with your new password.",
//           );
//           navigateTo("Log_in_page");
//           return;
//         }

//         const response = await authAPI.verifyOtp(
//           hostOtpSession.otpSessionId,
//           otpCodeValue,
//         );
//         applyHostAuthSession(response);
//       } catch (error) {
//         setOtpError(error.message || "Could not verify OTP.");
//       } finally {
//         setIsVerifyingOtp(false);
//       }
//     },
//     [
//       applyHostAuthSession,
//       credentials.phone,
//       hostOtpSession?.otpSessionId,
//       hostOtpSession?.phone,
//       hostOtpSession?.purpose,
//       isVerifyingOtp,
//       navigateTo,
//       otpCodeValue,
//     ],
//   );

//   const onForgotPasswordSubmit = useCallback(
//     async (event) => {
//       event.preventDefault();

//       if (isSubmittingForgotPassword) {
//         return;
//       }

//       if (forgotPasswordForm.phone.length !== 10) {
//         setForgotPasswordError("Phone number must be exactly 10 digits.");
//         return;
//       }

//       if (
//         !forgotPasswordForm.newPassword ||
//         !forgotPasswordForm.confirmPassword
//       ) {
//         setForgotPasswordError("Please fill out all fields.");
//         return;
//       }

//       if (
//         forgotPasswordForm.newPassword !== forgotPasswordForm.confirmPassword
//       ) {
//         setForgotPasswordError("New password and confirm password must match.");
//         return;
//       }

//       setIsSubmittingForgotPassword(true);
//       setForgotPasswordError("");
//       setForgotPasswordMessage("");

//       try {
//         const response = await authAPI.sendForgotPasswordOtp(
//           forgotPasswordForm.phone,
//           forgotPasswordForm.newPassword,
//           forgotPasswordForm.confirmPassword,
//         );
//         const nextOtpSession = storeHostOtpSession({
//           ...response,
//           phone: forgotPasswordForm.phone,
//         });

//         setHostOtpSession(nextOtpSession);
//         setOtpCode(createEmptyHostOtp());
//         setOtpError("");
//         setOtpMessage(response.message || "OTP sent successfully.");
//         setOtpSecondsLeft(
//           getHostOtpSecondsLeft(nextOtpSession?.resendAvailableAt),
//         );
//         navigateTo("Otp_verification_page");
//       } catch (error) {
//         setForgotPasswordError(error.message || "Could not send OTP.");
//       } finally {
//         setIsSubmittingForgotPassword(false);
//       }
//     },
//     [forgotPasswordForm, isSubmittingForgotPassword, navigateTo],
//   );

//   const onSignupInputChange = (event) => {
//     const { name, value } = event.target;
//     if (name === "phone") {
//       // Allow only digits and cap at 10 characters
//       const digits = value.replace(/\D/g, "").slice(0, 10);
//       setSignupForm((prev) => ({ ...prev, phone: digits }));
//     } else {
//       setSignupForm((prev) => ({ ...prev, [name]: value }));
//     }
//     setSignupError("");
//   };

//   const onSignupGenderChange = (event) => {
//     setSignupForm((prev) => ({ ...prev, gender: event.target.value }));
//     setSignupError("");
//   };

//   const onProfileChange = (event) => {
//     const { name, value } = event.target;
//     setProfile((prev) => ({ ...prev, [name]: value }));
//   };

//   const onProfileSave = useCallback(() => {
//     try {
//       window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
//     } catch (error) {
//       console.warn("Unable to persist profile to localStorage", error);
//     }
//     // Also save to backend if logged in
//     const token = localStorage.getItem("hottalk_token");
//     if (token) {
//       const nameParts = (profile.name || "").trim().split(/\s+/);
//       const firstName = nameParts[0] || "";
//       const lastName = nameParts.slice(1).join(" ") || "";
//       profileAPI
//         .update({
//           firstName,
//           lastName,
//           bio: profile.bio,
//           hobbies: profile.hobbies,
//         })
//         .catch(() => {});
//     }
//     navigateTo("Account_page");
//   }, [navigateTo, profile]);

//   const onAvatarFileChange = useCallback((event) => {
//     const file = event.target.files?.[0];
//     if (!file) return;
//     // Only allow images
//     if (!file.type.startsWith("image/")) {
//       alert("Please select an image file.");
//       return;
//     }
//     // Max 5MB
//     if (file.size > 5 * 1024 * 1024) {
//       alert("Image must be smaller than 5MB.");
//       return;
//     }
//     const reader = new FileReader();
//     reader.onload = async (e) => {
//       const dataUri = e.target.result;
//       setAvatarUrl(dataUri); // Show preview immediately
//       setAvatarUploading(true);
//       try {
//         const result = await profileAPI.uploadAvatar(dataUri);
//         if (result.success && result.avatar) {
//           setAvatarUrl(result.avatar);
//         }
//       } catch (err) {
//         console.error("Avatar upload failed:", err);
//         alert("Failed to upload profile photo. Please try again.");
//       } finally {
//         setAvatarUploading(false);
//       }
//     };
//     reader.readAsDataURL(file);
//     // Reset file input
//     event.target.value = "";
//   }, []);

//   const getBotReply = (text) => {
//     const normalized = text.trim().toLowerCase();
//     if (!normalized) return "Please type a question.";
//     if (normalized.includes("hello") || normalized.includes("hi")) {
//       return "Hi! Ask me about accounts, wallets, or how to use the app.";
//     }
//     if (normalized.includes("account")) {
//       return "You can manage your account details from the Account tab in the home screen.";
//     }
//     if (normalized.includes("wallet") || normalized.includes("payment")) {
//       return "Wallet balance and transactions are available under Wallet. Let me know if you need help.";
//     }
//     if (normalized.includes("password") || normalized.includes("login")) {
//       return "Use the Login page to sign in. If you forgot your password, choose 'Forget Password?'";
//     }
//     if (normalized.includes("signup") || normalized.includes("register")) {
//       return "Use the Sign Up page to create your account. Fill in your details and submit the form.";
//     }
//     if (normalized.includes("contact") || normalized.includes("support")) {
//       return "You can reach support via the Help section or by contacting the admin.";
//     }
//     return "Thanks! I’m here to help with app usage, accounts, and wallet questions.";
//   };

//   const onChatSubmit = (event) => {
//     event.preventDefault();
//     const trimmed = chatInput.trim();
//     if (!trimmed) return;
//     const userMessage = {
//       id: `user-${Date.now()}`,
//       role: "user",
//       text: trimmed,
//       createdAt: Date.now(),
//     };
//     setChatMessages((prev) => [...prev, userMessage]);
//     setChatInput("");
//   };

//   const onWithdraw = async () => {
//     const amountValue = Number.parseFloat(walletAmount);
//     if (!Number.isFinite(amountValue) || amountValue <= 0) {
//       setWalletMessageType("error");
//       setWalletMessage("Please enter a valid amount.");
//       return;
//     }
//     if (amountValue > walletBalance) {
//       setWalletMessageType("error");
//       setWalletMessage("Amount exceeds wallet balance.");
//       return;
//     }
//     if (!walletUpi.includes("@") || walletUpi.trim().length < 5) {
//       setWalletMessageType("error");
//       setWalletMessage("Please enter a valid UPI ID.");
//       return;
//     }
//     if (pendingWithdrawRequest) {
//       setWalletMessageType("error");
//       setWalletMessage(
//         "A withdraw request is already pending with the agency.",
//       );
//       return;
//     }

//     const trimmedUpi = walletUpi.trim();

//     try {
//       const result = await walletAPI.withdraw(amountValue, trimmedUpi);
//       if (result?.success && typeof result.newBalance === "number") {
//         setWalletBalance(result.newBalance);
//       }
//       setWalletMessage("");
//       setWalletMessageType("success");
//       setLastWithdrawUpi(trimmedUpi);
//       setLastWithdrawAmount(walletAmount);
//       setPendingWithdrawRequest({
//         amount: amountValue,
//         upiId: trimmedUpi,
//         createdAt: Date.now(),
//       });
//       setWalletAmount("");
//       setWalletUpi("");
//       navigateTo("Withdraw_status_page");
//     } catch (err) {
//       setWalletMessageType("error");
//       setWalletMessage(err.message || "Withdraw failed.");
//     }
//   };

//   const onUploadFilesChange = (event) => {
//     const files = Array.from(event.target.files || []);
//     setUploadError("");
//     setUploadFiles((prev) => {
//       const existing = new Set(
//         prev.map((item) => `${item.file.name}-${item.file.size}`),
//       );
//       const nextItems = files
//         .filter((file) => !existing.has(`${file.name}-${file.size}`))
//         .map((file) => ({ file, url: URL.createObjectURL(file) }));
//       return [...prev, ...nextItems];
//     });
//     event.target.value = "";
//   };

//   const onUploadSubmit = async () => {
//     if (uploadFiles.length < MIN_UPLOAD_COUNT) {
//       setUploadError("Please select at least 1 image.");
//       return;
//     }
//     const tooLarge = uploadFiles.find(
//       (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
//     );
//     if (tooLarge) {
//       setUploadError("Each image must be 25MB or smaller.");
//       return;
//     }
//     setUploadError("");
//     setImageUploading(true);
//     try {
//       const files = uploadFiles.map((item) => item.file);
//       await uploadAPI.upload("image", files);
//       uploadFiles.forEach((item) => URL.revokeObjectURL(item.url));
//       setUploadFiles([]);
//       setUploadStatus((prev) => ({ ...prev, image: "Uploaded" }));
//       navigateTo("Account_page");
//     } catch (err) {
//       console.error("Image upload failed:", err);
//       setUploadError(
//         err.message || "Failed to upload images. Please try again.",
//       );
//     } finally {
//       setImageUploading(false);
//     }
//   };

//   const onPreviewFile = (item) => {
//     window.open(item.url, "_blank", "noopener,noreferrer");
//   };

//   const onUploadVideosChange = (event) => {
//     const files = Array.from(event.target.files || []);
//     setUploadVideoError("");
//     setUploadVideoFiles((prev) => {
//       const existing = new Set(
//         prev.map((item) => `${item.file.name}-${item.file.size}`),
//       );
//       const nextItems = files
//         .filter((file) => !existing.has(`${file.name}-${file.size}`))
//         .map((file) => ({ file, url: URL.createObjectURL(file) }));
//       return [...prev, ...nextItems];
//     });
//     event.target.value = "";
//   };

//   const onUploadVideosSubmit = async () => {
//     if (!uploadVideoFiles.length) {
//       setUploadVideoError("Please select a video to upload.");
//       return;
//     }
//     const tooLarge = uploadVideoFiles.find(
//       (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
//     );
//     if (tooLarge) {
//       setUploadVideoError("Each video must be 25MB or smaller.");
//       return;
//     }
//     setUploadVideoError("");
//     setVideoUploading(true);
//     try {
//       const files = uploadVideoFiles.map((item) => item.file);
//       await uploadAPI.upload("video", files);
//       uploadVideoFiles.forEach((item) => URL.revokeObjectURL(item.url));
//       setUploadVideoFiles([]);
//       setUploadStatus((prev) => ({ ...prev, video: "Uploaded" }));
//       navigateTo("Account_page");
//     } catch (err) {
//       console.error("Video upload failed:", err);
//       setUploadVideoError(
//         err.message || "Failed to upload videos. Please try again.",
//       );
//     } finally {
//       setVideoUploading(false);
//     }
//   };

//   const onPreviewVideo = (item) => {
//     window.open(item.url, "_blank", "noopener,noreferrer");
//   };

//   const onUploadDocsChange = (event) => {
//     const files = Array.from(event.target.files || []);
//     setUploadDocError("");
//     setUploadDocFiles((prev) => {
//       const existing = new Set(
//         prev.map((item) => `${item.file.name}-${item.file.size}`),
//       );
//       const nextItems = files
//         .filter((file) => !existing.has(`${file.name}-${file.size}`))
//         .map((file) => ({ file, url: URL.createObjectURL(file) }));
//       return [...prev, ...nextItems];
//     });
//     event.target.value = "";
//   };

//   const onUploadDocsSubmit = async () => {
//     const uploadedCardCount = [
//       aadhaarUploaded,
//       voterUploaded,
//       panUploaded,
//     ].filter(Boolean).length;
//     const totalDocumentCount = uploadDocFiles.length + uploadedCardCount;

//     if (totalDocumentCount < MIN_DOC_COUNT) {
//       setUploadDocError(`Please upload at least ${MIN_DOC_COUNT} documents.`);
//       return;
//     }
//     const tooLarge = uploadDocFiles.find(
//       (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
//     );
//     if (tooLarge) {
//       setUploadDocError("Each document must be 25MB or smaller.");
//       return;
//     }
//     setUploadDocError("");
//     setDocUploading(true);

//     try {
//       const files = uploadDocFiles.map((item) => item.file);

//       if (files.length) {
//         await uploadAPI.upload("document", files);
//       } else {
//         profileAPI.updateUploadStatus("docs", "Uploaded").catch(() => {});
//       }

//       uploadDocFiles.forEach((item) => revokeEntry(item));
//       setUploadDocFiles([]);
//       setDocsBundleUploaded(true);
//       setUploadStatus((prev) => ({ ...prev, docs: "Uploaded" }));
//       updateDocsStatus({ docsBundleUploaded: true });
//       navigateTo("Account_page");
//     } catch (err) {
//       console.error("Document upload failed:", err);
//       setUploadDocError(
//         err.message || "Failed to upload documents. Please try again.",
//       );
//     } finally {
//       setDocUploading(false);
//     }
//   };

//   const onPreviewDoc = (item) => {
//     window.open(item.url, "_blank", "noopener,noreferrer");
//   };

//   const onAadhaarFrontChange = (event) => {
//     if (aadhaarUploaded) return;
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setAadhaarError("Each image must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     setAadhaarError("");
//     revokeEntry(aadhaarFront);
//     setAadhaarFront(file ? toFileEntry(file) : null);
//   };

//   const onAadhaarBackChange = (event) => {
//     if (aadhaarUploaded) return;
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setAadhaarError("Each image must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     setAadhaarError("");
//     revokeEntry(aadhaarBack);
//     setAadhaarBack(file ? toFileEntry(file) : null);
//   };

//   const onAadhaarSubmit = async () => {
//     if (aadhaarUploaded) return;
//     if (!aadhaarFront || !aadhaarBack) {
//       setAadhaarError("Please upload both front and back images.");
//       return;
//     }
//     setAadhaarError("");
//     try {
//       const frontRes = await uploadAPI.upload("aadhaar_front", [
//         aadhaarFront.file,
//       ]);
//       const backRes = await uploadAPI.upload("aadhaar_back", [
//         aadhaarBack.file,
//       ]);
//       setAadhaarFrontUploadId(frontRes?.uploads?.[0]?._id || null);
//       setAadhaarBackUploadId(backRes?.uploads?.[0]?._id || null);
//       setAadhaarUploaded(true);
//       updateDocsStatus({ aadhaarUploaded: true });
//       navigateTo("Upload_Document_page");
//     } catch (err) {
//       console.error("Aadhaar upload failed:", err);
//       setAadhaarError(err.message || "Failed to upload Aadhaar images.");
//     }
//   };

//   const onVoterFrontChange = (event) => {
//     if (voterUploaded) return;
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setVoterError("Each image must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     setVoterError("");
//     revokeEntry(voterFront);
//     setVoterFront(file ? toFileEntry(file) : null);
//   };

//   const onVoterBackChange = (event) => {
//     if (voterUploaded) return;
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setVoterError("Each image must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     setVoterError("");
//     revokeEntry(voterBack);
//     setVoterBack(file ? toFileEntry(file) : null);
//   };

//   const onVoterSubmit = async () => {
//     if (voterUploaded) return;
//     if (!voterFront || !voterBack) {
//       setVoterError("Please upload both front and back images.");
//       return;
//     }
//     setVoterError("");
//     try {
//       const frontRes = await uploadAPI.upload("voter_front", [voterFront.file]);
//       const backRes = await uploadAPI.upload("voter_back", [voterBack.file]);
//       setVoterFrontUploadId(frontRes?.uploads?.[0]?._id || null);
//       setVoterBackUploadId(backRes?.uploads?.[0]?._id || null);
//       setVoterUploaded(true);
//       updateDocsStatus({ voterUploaded: true });
//       navigateTo("Upload_Document_page");
//     } catch (err) {
//       console.error("Voter upload failed:", err);
//       setVoterError(err.message || "Failed to upload Voter images.");
//     }
//   };

//   const onPanFrontChange = (event) => {
//     if (panUploaded) return;
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setPanError("Each image must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     setPanError("");
//     revokeEntry(panFront);
//     setPanFront(file ? toFileEntry(file) : null);
//   };

//   const onPanBackChange = (event) => {
//     if (panUploaded) return;
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setPanError("Each image must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     setPanError("");
//     revokeEntry(panBack);
//     setPanBack(file ? toFileEntry(file) : null);
//   };

//   const onPanSubmit = async () => {
//     if (panUploaded) return;
//     if (!panFront || !panBack) {
//       setPanError("Please upload both front and back images.");
//       return;
//     }
//     setPanError("");
//     try {
//       const frontRes = await uploadAPI.upload("pan_front", [panFront.file]);
//       const backRes = await uploadAPI.upload("pan_back", [panBack.file]);
//       setPanFrontUploadId(frontRes?.uploads?.[0]?._id || null);
//       setPanBackUploadId(backRes?.uploads?.[0]?._id || null);
//       setPanUploaded(true);
//       updateDocsStatus({ panUploaded: true });
//       navigateTo("Upload_Document_page");
//     } catch (err) {
//       console.error("PAN upload failed:", err);
//       setPanError(err.message || "Failed to upload PAN images.");
//     }
//   };

//   const deleteUploadById = async (id) => {
//     if (!id) return false;
//     try {
//       await uploadAPI.delete(id);
//       return true;
//     } catch (err) {
//       console.error("Delete upload failed:", err);
//       return false;
//     }
//   };

//   const onDeleteAadhaarFront = async () => {
//     const ok = await deleteUploadById(aadhaarFrontUploadId);
//     if (!ok) return;
//     revokeEntry(aadhaarFront);
//     setAadhaarFront(null);
//     setAadhaarFrontUploadId(null);
//     setAadhaarUploaded(false);
//     updateDocsStatus({ aadhaarUploaded: false });
//   };

//   const onDeleteAadhaarBack = async () => {
//     const ok = await deleteUploadById(aadhaarBackUploadId);
//     if (!ok) return;
//     revokeEntry(aadhaarBack);
//     setAadhaarBack(null);
//     setAadhaarBackUploadId(null);
//     setAadhaarUploaded(false);
//     updateDocsStatus({ aadhaarUploaded: false });
//   };

//   const onDeleteVoterFront = async () => {
//     const ok = await deleteUploadById(voterFrontUploadId);
//     if (!ok) return;
//     revokeEntry(voterFront);
//     setVoterFront(null);
//     setVoterFrontUploadId(null);
//     setVoterUploaded(false);
//     updateDocsStatus({ voterUploaded: false });
//   };

//   const onDeleteVoterBack = async () => {
//     const ok = await deleteUploadById(voterBackUploadId);
//     if (!ok) return;
//     revokeEntry(voterBack);
//     setVoterBack(null);
//     setVoterBackUploadId(null);
//     setVoterUploaded(false);
//     updateDocsStatus({ voterUploaded: false });
//   };

//   const onDeletePanFront = async () => {
//     const ok = await deleteUploadById(panFrontUploadId);
//     if (!ok) return;
//     revokeEntry(panFront);
//     setPanFront(null);
//     setPanFrontUploadId(null);
//     setPanUploaded(false);
//     updateDocsStatus({ panUploaded: false });
//   };

//   const onDeletePanBack = async () => {
//     const ok = await deleteUploadById(panBackUploadId);
//     if (!ok) return;
//     revokeEntry(panBack);
//     setPanBack(null);
//     setPanBackUploadId(null);
//     setPanUploaded(false);
//     updateDocsStatus({ panUploaded: false });
//   };

//   const onAuditionChange = (event) => {
//     const files = Array.from(event.target.files || []);
//     setAuditionError("");
//     setAuditionFiles((prev) => {
//       const existing = new Set(
//         prev.map((item) => `${item.file.name}-${item.file.size}`),
//       );
//       const nextItems = files
//         .filter((file) => !existing.has(`${file.name}-${file.size}`))
//         .map((file) => ({ file, url: URL.createObjectURL(file) }));
//       return [...prev, ...nextItems];
//     });
//     event.target.value = "";
//   };

//   const onAuditionSubmit = async () => {
//     if (!auditionFiles.length) {
//       setAuditionError("Please select a video to upload.");
//       return;
//     }
//     const tooLarge = auditionFiles.find(
//       (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
//     );
//     if (tooLarge) {
//       setAuditionError("Each video must be 25MB or smaller.");
//       return;
//     }
//     setAuditionError("");
//     try {
//       const files = auditionFiles.map((item) => item.file);
//       await uploadAPI.upload("audition", files);
//       auditionFiles.forEach((item) => URL.revokeObjectURL(item.url));
//       setAuditionFiles([]);
//       setUploadStatus((prev) => ({ ...prev, audition: "Uploaded" }));
//       navigateTo("Account_page");
//     } catch (err) {
//       console.error("Audition upload failed:", err);
//       setAuditionError(err.message || "Failed to upload audition video.");
//     }
//   };

//   const onPreviewAudition = (item) => {
//     window.open(item.url, "_blank", "noopener,noreferrer");
//   };

//   const onPreviewPassbook = () => {
//     if (!bankForm.passbook) return;
//     window.open(bankForm.passbook.url, "_blank", "noopener,noreferrer");
//   };

//   const onBankInputChange = (event) => {
//     const { name, value } = event.target;
//     setBankForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const onBankFileChange = (event) => {
//     const file = event.target.files?.[0] || null;
//     if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
//       setBankFileError("File must be 25MB or smaller.");
//       event.target.value = "";
//       return;
//     }
//     if (file && file.type !== "application/pdf") {
//       setBankFileError("Only PDF files are allowed.");
//       event.target.value = "";
//       return;
//     }
//     setBankFileError("");
//     setBankForm((prev) => {
//       revokeEntry(prev.passbook);
//       return { ...prev, passbook: file ? toFileEntry(file) : null };
//     });
//   };

//   const onSaveBankDetails = async () => {
//     try {
//       const { holderName, bankName, accountNumber, ifsc, accountType } =
//         bankForm;
//       if (!holderName || !bankName || !accountNumber || !ifsc || !accountType) {
//         setBankFileError("All bank details (except passbook) are required.");
//         return;
//       }
//       setBankFileError("");
//       const res = await bankAPI.save({
//         holderName,
//         bankName,
//         accountNumber,
//         ifsc,
//         accountType,
//       });
//       if (res.success) {
//         if (bankForm.passbook?.file) {
//           try {
//             await uploadAPI.upload("passbook", [bankForm.passbook.file]);
//           } catch (err) {
//             console.error("Passbook upload failed:", err);
//             setBankFileError(err.message || "Failed to upload passbook.");
//             return;
//           }
//         }
//         alert("Bank details saved successfully!");
//         setUploadStatus((prev) => ({ ...prev, bank: "Uploaded" }));
//         navigateTo("Account_page");
//       } else {
//         setBankFileError(res.message || "Failed to save bank details.");
//       }
//     } catch (err) {
//       console.error("Failed to save bank details:", err);
//       setBankFileError(err.message || "Failed to save bank details.");
//     }
//   };

//   const isSignupFormComplete = (() => {
//     const requiredFields = [
//       "firstName",
//       "lastName",
//       "countryCode",
//       "phone",
//       "email",
//       "dob",
//       "gender",
//       "agencyCode",
//       "password",
//       "confirmPassword",
//     ];
//     const hasAllFields = requiredFields.every((key) => {
//       const value = signupForm[key];
//       if (typeof value === "string") {
//         return value.trim().length > 0;
//       }
//       return Boolean(value);
//     });
//     const passwordsMatch = signupForm.password === signupForm.confirmPassword;
//     return hasAllFields && passwordsMatch && signupForm.phone.length === 10;
//   })();
//   const hostOtpPurpose = hostOtpSession?.purpose || "login";

//   return (
//     <main className={`page ${currentPage}`}>
//       {currentPage === "Welcome_page" && (
//         <WelcomePage
//           onContinue={() => navigateRoot("/user/login")}
//           onOpenUser={() => navigateRoot("/user/login")}
//           onOpenPrivacyPolicy={() => navigateTo("Privacy_policy_page")}
//           onOpenTermsConditions={() => navigateTo("Terms_conditions_page")}
//           onOpenCommunityGuidelines={() =>
//             navigateTo("Community_guidelines_page")
//           }
//           onOpenChildrenMinorsPolicy={() =>
//             navigateTo("Children_minors_policy_page")
//           }
//           onOpenShippingPolicy={() => navigateTo("Shipping_policy_page")}
//           onOpenUsagePolicy={() => navigateTo("Usage_policy_page")}
//           onOpenContactUs={() => navigateTo("Contact_us_page")}
//         />
//       )}

//       {currentPage === "Privacy_policy_page" && (
//         <PrivacyPolicyPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Terms_conditions_page" && (
//         <TermsConditionsPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Community_guidelines_page" && (
//         <CommunityGuidelinesPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Children_minors_policy_page" && (
//         <ChildrenMinorsPolicyPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Shipping_policy_page" && (
//         <ShippingPolicyPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Usage_policy_page" && (
//         <UsagePolicyPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Contact_us_page" && (
//         <ContactUsPage
//           onBack={() => navigateTo("Welcome_page", { push: false })}
//         />
//       )}

//       {currentPage === "Loading_page" && (
//         <section
//           className="loading-screen"
//           aria-live="polite"
//           aria-label="Page 2 loading"
//         >
//           <img
//             className="club-logo"
//             src={loadingLogoSrc}
//             alt="Biswa Bangla Social Networking Club logo"
//             onError={() => setLoadingLogoSrc("/logo.png")}
//             onClick={onLogoClick}
//           />
//           <h1 className="club-title">HOT TALK</h1>
//           <p className="loading-text">
//             Loading<span className="loading-dots">{DOT_STEPS[dotStep]}</span>
//           </p>
//           <p className="copyright">
//             {FOOTER_BRAND}
//             <br />
//             {FOOTER_RIGHTS}
//           </p>
//         </section>
//       )}

//       {/* login page */}

//       {currentPage === "Log_in_page" && (
//         <section className="login-screen-wrapper" aria-label="Page 3 login">
//           <div className="login-screen">
//             <img
//               className={`login-top-logo ${
//                 LOGO_NAV_DISABLED_PAGES.has(currentPage) ? "" : "clickable-logo"
//               }`}
//               src={loginLogoSrc}
//               alt="Biswa Bangla Social Networking Club logo"
//               onError={() => setLoginLogoSrc("/logo.png")}
//               onClick={onLogoClick}
//             />
//             <h1 className="welcome-title">Welcome</h1>

//             <div className="login-card">
//               <h2 className="login-title">Login</h2>

//               <form
//                 className="login-form"
//                 onSubmit={async (event) => {
//                   event.preventDefault();
//                   if (!agreements.terms || !agreements.privacy) {
//                     setLoginError(
//                       "Please accept Terms & Privacy Policy to continue.",
//                     );
//                     return;
//                   }
//                   if (credentials.phone.length !== 10) {
//                     setLoginError("Phone number must be exactly 10 digits.");
//                     return;
//                   }
//                   if (!credentials.password) {
//                     setLoginError("Password is required.");
//                     return;
//                   }
//                   setIsLoggingIn(true);
//                   setLoginError("");
//                   setLoginMessage("");
//                   try {
//                     const loginResponse = await authAPI.login(
//                       credentials.phone,
//                       credentials.password,
//                     );
//                     const otpResponse = await authAPI.sendOtp(
//                       loginResponse.otpSessionId,
//                     );
//                     const nextOtpSession = storeHostOtpSession({
//                       ...loginResponse,
//                       ...otpResponse,
//                       phone: credentials.phone,
//                     });

//                     setHostOtpSession(nextOtpSession);
//                     setOtpCode(createEmptyHostOtp());
//                     setOtpError("");
//                     setOtpMessage(
//                       otpResponse.message || "OTP sent successfully.",
//                     );
//                     setOtpSecondsLeft(
//                       getHostOtpSecondsLeft(nextOtpSession?.resendAvailableAt),
//                     );
//                     navigateTo("Otp_verification_page");
//                   } catch (err) {
//                     setLoginError(err.message || "Could not send OTP.");
//                   } finally {
//                     setIsLoggingIn(false);
//                   }
//                 }}
//               >
//                 <label className="sr-only" htmlFor="phone-input">
//                   Phone number
//                 </label>
//                 <input
//                   id="phone-input"
//                   name="phone"
//                   type="tel"
//                   inputMode="numeric"
//                   autoComplete="tel"
//                   className="input-field input-username"
//                   placeholder="Phone number"
//                   value={credentials.phone}
//                   onChange={onInputChange}
//                 />

//                 <label className="sr-only" htmlFor="login-password-input">
//                   Password
//                 </label>
//                 <div className="password-wrap input-password-wrap">
//                   <input
//                     id="login-password-input"
//                     name="password"
//                     type={showPassword ? "text" : "password"}
//                     className="input-field password-field"
//                     placeholder="Password"
//                     value={credentials.password}
//                     onChange={onInputChange}
//                   />
//                   <button
//                     type="button"
//                     className="toggle-visibility"
//                     onClick={() => setShowPassword((prev) => !prev)}
//                     aria-label={
//                       showPassword ? "Hide password" : "Show password"
//                     }
//                   >
//                     <svg
//                       viewBox="0 0 24 24"
//                       width="16"
//                       height="16"
//                       aria-hidden="true"
//                     >
//                       <path
//                         fill="currentColor"
//                         d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
//                       />
//                     </svg>
//                   </button>
//                 </div>

//                 <button
//                   type="button"
//                   className="forgot-password forgot-password-btn"
//                   onClick={() => {
//                     setForgotPasswordForm({
//                       phone: credentials.phone,
//                       newPassword: "",
//                       confirmPassword: "",
//                     });
//                     setForgotPasswordError("");
//                     setForgotPasswordMessage("");
//                     navigateTo("Forgot_password_page");
//                   }}
//                 >
//                   Forget Password ?
//                 </button>

//                 <label className="check-row check-row-terms">
//                   <input
//                     type="checkbox"
//                     name="terms"
//                     checked={agreements.terms}
//                     onChange={onAgreementChange}
//                   />
//                   <span>
//                     I agree to me Terms &amp; Condition and RefundPolicy
//                   </span>
//                 </label>

//                 <label className="check-row check-row-privacy">
//                   <input
//                     type="checkbox"
//                     name="privacy"
//                     checked={agreements.privacy}
//                     onChange={onAgreementChange}
//                   />
//                   <span>I agree to the Privacy Policy</span>
//                 </label>

//                 <button
//                   className="btn btn-signin"
//                   type="submit"
//                   disabled={
//                     !agreements.terms || !agreements.privacy || isLoggingIn
//                   }
//                 >
//                   {isLoggingIn ? "Sending OTP..." : "Sign in"}
//                 </button>

//                 {loginMessage ? (
//                   <p className="otp-success-message">{loginMessage}</p>
//                 ) : null}
//                 {loginError ? (
//                   <p className="login-error">{loginError}</p>
//                 ) : null}
//               </form>
//             </div>

//             <p className="login-signup-prompt">
//               Don't have an account?{" "}
//               <button
//                 type="button"
//                 className="login-signup-link login-signup-link-large"
//                 onClick={() => navigateTo("Sign_up_page")}
//               >
//                 Sign up
//               </button>
//             </p>

//             {/* add  */}

//             <p className="login-signup-prompt">
//               Login for?{" "}
//               <button
//                 type="button"
//                 className="login-signup-link"
//                 onClick={() => navigateRoot("/admin")}
//               >
//                 Admin
//               </button>
//             </p>

//             <p className="login-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {currentPage === "Forgot_password_page" && (
//         <section
//           className="login-screen-wrapper forgot-password-screen-wrapper"
//           aria-label="Host forgot password"
//         >
//           <div className="login-screen forgot-password-screen">
//             <div className="login-card forgot-password-card">
//               <img
//                 className="forgot-password-logo"
//                 src={loginLogoSrc}
//                 alt="Biswa Bangla Social Networking Club logo"
//                 onError={() => setLoginLogoSrc("/logo.png")}
//               />

//               <h2 className="login-title forgot-password-title">
//                 Forget Password
//               </h2>

//               <form
//                 className="login-form forgot-password-form"
//                 onSubmit={onForgotPasswordSubmit}
//               >
//                 <label className="sr-only" htmlFor="forgot-phone-input">
//                   Phone number
//                 </label>
//                 <input
//                   id="forgot-phone-input"
//                   name="phone"
//                   type="tel"
//                   inputMode="numeric"
//                   autoComplete="tel"
//                   className="input-field input-username forgot-password-input"
//                   placeholder="Phone number"
//                   value={forgotPasswordForm.phone}
//                   onChange={onForgotPasswordInputChange}
//                 />

//                 <div className="password-wrap input-password-wrap">
//                   <label
//                     className="sr-only"
//                     htmlFor="forgot-new-password-input"
//                   >
//                     Enter new password
//                   </label>
//                   <input
//                     id="forgot-new-password-input"
//                     name="newPassword"
//                     type={showForgotNewPassword ? "text" : "password"}
//                     className="input-field password-field"
//                     placeholder="Enter new password"
//                     value={forgotPasswordForm.newPassword}
//                     onChange={onForgotPasswordInputChange}
//                   />
//                   <button
//                     type="button"
//                     className="toggle-visibility"
//                     onClick={() => setShowForgotNewPassword((prev) => !prev)}
//                     aria-label={
//                       showForgotNewPassword ? "Hide password" : "Show password"
//                     }
//                   >
//                     <svg
//                       viewBox="0 0 24 24"
//                       width="16"
//                       height="16"
//                       aria-hidden="true"
//                     >
//                       <path
//                         fill="currentColor"
//                         d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
//                       />
//                     </svg>
//                   </button>
//                 </div>

//                 <div className="password-wrap input-password-wrap">
//                   <label
//                     className="sr-only"
//                     htmlFor="forgot-confirm-password-input"
//                   >
//                     Confirm password
//                   </label>
//                   <input
//                     id="forgot-confirm-password-input"
//                     name="confirmPassword"
//                     type={showForgotConfirmPassword ? "text" : "password"}
//                     className="input-field password-field"
//                     placeholder="Confirm password"
//                     value={forgotPasswordForm.confirmPassword}
//                     onChange={onForgotPasswordInputChange}
//                   />
//                   <button
//                     type="button"
//                     className="toggle-visibility"
//                     onClick={() =>
//                       setShowForgotConfirmPassword((prev) => !prev)
//                     }
//                     aria-label={
//                       showForgotConfirmPassword
//                         ? "Hide password"
//                         : "Show password"
//                     }
//                   >
//                     <svg
//                       viewBox="0 0 24 24"
//                       width="16"
//                       height="16"
//                       aria-hidden="true"
//                     >
//                       <path
//                         fill="currentColor"
//                         d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
//                       />
//                     </svg>
//                   </button>
//                 </div>

//                 <button
//                   className="btn btn-signin forgot-password-submit"
//                   type="submit"
//                   disabled={isSubmittingForgotPassword}
//                 >
//                   {isSubmittingForgotPassword
//                     ? "Sending OTP..."
//                     : "Update Password"}
//                 </button>

//                 {forgotPasswordMessage ? (
//                   <p className="otp-success-message">{forgotPasswordMessage}</p>
//                 ) : null}
//                 {forgotPasswordError ? (
//                   <p className="login-error">{forgotPasswordError}</p>
//                 ) : null}
//               </form>

//               <p className="login-footer forgot-password-footer">
//                 {FOOTER_BRAND}
//                 <br />
//                 All rights reserved
//               </p>
//             </div>
//           </div>
//         </section>
//       )}

//       {currentPage === "Otp_verification_page" && (
//         <section
//           className="login-screen-wrapper"
//           aria-label="Page 3 OTP verification"
//         >
//           <div className="login-screen">
//             <img
//               className={`login-top-logo ${
//                 LOGO_NAV_DISABLED_PAGES.has(currentPage) ? "" : "clickable-logo"
//               }`}
//               src={loginLogoSrc}
//               alt="Biswa Bangla Social Networking Club logo"
//               onError={() => setLoginLogoSrc("/logo.png")}
//               onClick={onLogoClick}
//             />
//             <h1 className="welcome-title">Welcome</h1>

//             <div className="login-card">
//               <h2 className="login-title otp-page-title">
//                 {hostOtpPurpose === "password_reset"
//                   ? "Reset Password"
//                   : "Verify OTP"}
//               </h2>
//               <p className="otp-helper-text">
//                 Enter the 6-digit OTP sent to{" "}
//                 <strong>
//                   {hostOtpSession?.maskedPhone ||
//                     maskHostPhoneNumber(credentials.phone)}
//                 </strong>
//               </p>

//               <form className="login-form" onSubmit={onVerifyHostOtp}>
//                 <label className="sr-only" htmlFor="host-otp-input-0">
//                   OTP
//                 </label>
//                 <div className="otp-input-grid" onPaste={onOtpPaste}>
//                   {Array.from({ length: HOST_OTP_LENGTH }, (_, index) => (
//                     <input
//                       key={index}
//                       id={`host-otp-input-${index}`}
//                       ref={(element) => {
//                         otpInputRefs.current[index] = element;
//                       }}
//                       type="text"
//                       inputMode="numeric"
//                       autoComplete={index === 0 ? "one-time-code" : "off"}
//                       className="otp-digit-input"
//                       aria-label={`OTP digit ${index + 1}`}
//                       value={otpCode[index] || ""}
//                       onChange={(event) => onOtpDigitChange(index, event)}
//                       onKeyDown={(event) => onOtpDigitKeyDown(index, event)}
//                     />
//                   ))}
//                 </div>

//                 <div className="otp-resend-row-host">
//                   {otpSecondsLeft > 0 ? (
//                     <span className="otp-resend-timer-host">
//                       Resend OTP in {otpSecondsLeft}s
//                     </span>
//                   ) : (
//                     <button
//                       type="button"
//                       className="otp-resend-btn-host"
//                       onClick={onResendHostOtp}
//                       disabled={isResendingOtp}
//                     >
//                       {isResendingOtp ? "Sending..." : "Resend OTP"}
//                     </button>
//                   )}
//                 </div>

//                 <button
//                   className="btn btn-signin"
//                   type="submit"
//                   disabled={
//                     otpCodeValue.length !== HOST_OTP_LENGTH || isVerifyingOtp
//                   }
//                 >
//                   {isVerifyingOtp ? "Verifying..." : "Verify OTP"}
//                 </button>

//                 {otpMessage ? (
//                   <p className="otp-success-message">{otpMessage}</p>
//                 ) : null}
//                 {otpError ? <p className="login-error">{otpError}</p> : null}
//               </form>
//             </div>

//             <p className="login-signup-prompt">
//               {hostOtpPurpose === "password_reset"
//                 ? "Need to edit details? "
//                 : "Wrong number? "}
//               <button
//                 type="button"
//                 className="login-signup-link"
//                 onClick={() =>
//                   hostOtpPurpose === "password_reset"
//                     ? navigateTo("Forgot_password_page")
//                     : returnToHostLogin()
//                 }
//               >
//                 {hostOtpPurpose === "password_reset"
//                   ? "Back to forgot password"
//                   : "Back to login"}
//               </button>
//             </p>

//             <p className="login-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {currentPage === "Sign_up_page" && (
//         <section className="signup-screen-wrapper" aria-label="Page 4 sign up">
//           <div className="signup-screen">
//             <img
//               className={`signup-logo ${
//                 LOGO_NAV_DISABLED_PAGES.has(currentPage) ? "" : "clickable-logo"
//               }`}
//               src={signupLogoSrc}
//               alt="Biswa Bangla Social Networking Club logo"
//               onError={() => setSignupLogoSrc("/logo.png")}
//               onClick={onLogoClick}
//             />

//             <h1 className="signup-main-title">Sign Up</h1>
//             <p className="signup-tagline">Join us to find your partner</p>

//             <h2 className="signup-heading">Create Account</h2>
//             <p className="signup-subnote">Sign up to find your order</p>

//             <form
//               className="signup-form"
//               onSubmit={async (event) => {
//                 event.preventDefault();
//                 if (!isSignupFormComplete) {
//                   setSignupError(
//                     signupForm.phone.length !== 10
//                       ? "Phone number must be exactly 10 digits."
//                       : signupForm.password !== signupForm.confirmPassword
//                         ? "Passwords do not match."
//                         : "Please fill out all fields to sign up.",
//                   );
//                   return;
//                 }
//                 setIsSigningUp(true);
//                 setSignupError("");
//                 try {
//                   const data = await authAPI.register({
//                     firstName: signupForm.firstName,
//                     lastName: signupForm.lastName,
//                     email: signupForm.email,
//                     password: signupForm.password,
//                     phone: signupForm.phone,
//                     countryCode: signupForm.countryCode,
//                     dob: signupForm.dob,
//                     gender: signupForm.gender,
//                     agencyCode: signupForm.agencyCode,
//                   });
//                   if (data.success) {
//                     setCredentials({ phone: signupForm.phone, password: "" });
//                     setSignupForm(INITIAL_SIGNUP_FORM);
//                     logoutHost({ push: false });
//                   }
//                 } catch (err) {
//                   setSignupError(err.message || "Could not create account.");
//                 } finally {
//                   setIsSigningUp(false);
//                 }
//               }}
//             >
//               <div className="signup-row">
//                 <input
//                   name="firstName"
//                   className="signup-input"
//                   placeholder="First Name"
//                   value={signupForm.firstName}
//                   onChange={onSignupInputChange}
//                 />
//                 <input
//                   name="lastName"
//                   className="signup-input"
//                   placeholder="Last Name"
//                   value={signupForm.lastName}
//                   onChange={onSignupInputChange}
//                 />
//               </div>

//               <div className="signup-row signup-row-contact">
//                 <input
//                   name="countryCode"
//                   className="signup-input signup-input-code"
//                   value={signupForm.countryCode}
//                   onChange={onSignupInputChange}
//                 />
//                 <input
//                   name="phone"
//                   type="tel"
//                   inputMode="numeric"
//                   maxLength={10}
//                   className="signup-input"
//                   placeholder="Phone"
//                   value={signupForm.phone}
//                   onChange={onSignupInputChange}
//                 />
//               </div>

//               <input
//                 name="email"
//                 className="signup-input signup-input-full"
//                 placeholder="Email Address"
//                 value={signupForm.email}
//                 onChange={onSignupInputChange}
//               />

//               <input
//                 name="dob"
//                 className="signup-input signup-input-full"
//                 placeholder="DD/MM/YYYY"
//                 value={signupForm.dob}
//                 onChange={onSignupInputChange}
//               />

//               <fieldset className="signup-gender-group">
//                 <label>
//                   <input
//                     type="radio"
//                     name="gender"
//                     value="male"
//                     checked={signupForm.gender === "male"}
//                     onChange={onSignupGenderChange}
//                   />
//                   <span>Male</span>
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     name="gender"
//                     value="female"
//                     checked={signupForm.gender === "female"}
//                     onChange={onSignupGenderChange}
//                   />
//                   <span>Female</span>
//                 </label>
//                 <label>
//                   <input
//                     type="radio"
//                     name="gender"
//                     value="others"
//                     checked={signupForm.gender === "others"}
//                     onChange={onSignupGenderChange}
//                   />
//                   <span>Others</span>
//                 </label>
//               </fieldset>

//               <p className="signup-code-label">Primium / Agency Code ?</p>

//               <input
//                 name="agencyCode"
//                 className="signup-input signup-input-full"
//                 value={signupForm.agencyCode}
//                 onChange={onSignupInputChange}
//               />

//               <div className="signup-password-wrap">
//                 <input
//                   name="password"
//                   type={showSignupPassword ? "text" : "password"}
//                   className="signup-input signup-input-full"
//                   placeholder="Password"
//                   value={signupForm.password}
//                   onChange={onSignupInputChange}
//                 />
//                 <button
//                   type="button"
//                   className="toggle-visibility signup-eye"
//                   onClick={() => setShowSignupPassword((prev) => !prev)}
//                   aria-label={
//                     showSignupPassword ? "Hide password" : "Show password"
//                   }
//                 >
//                   <svg
//                     viewBox="0 0 24 24"
//                     width="14"
//                     height="14"
//                     aria-hidden="true"
//                   >
//                     <path
//                       fill="currentColor"
//                       d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
//                     />
//                   </svg>
//                 </button>
//               </div>

//               <div className="signup-password-wrap">
//                 <input
//                   name="confirmPassword"
//                   type={showSignupConfirmPassword ? "text" : "password"}
//                   className="signup-input signup-input-full"
//                   placeholder="Re-Enter Password"
//                   value={signupForm.confirmPassword}
//                   onChange={onSignupInputChange}
//                 />
//                 <button
//                   type="button"
//                   className="toggle-visibility signup-eye"
//                   onClick={() => setShowSignupConfirmPassword((prev) => !prev)}
//                   aria-label={
//                     showSignupConfirmPassword
//                       ? "Hide password"
//                       : "Show password"
//                   }
//                 >
//                   <svg
//                     viewBox="0 0 24 24"
//                     width="14"
//                     height="14"
//                     aria-hidden="true"
//                   >
//                     <path
//                       fill="currentColor"
//                       d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
//                     />
//                   </svg>
//                 </button>
//               </div>

//               <button
//                 type="submit"
//                 className="signup-submit-btn"
//                 disabled={!isSignupFormComplete}
//               >
//                 <span>CREATE ACCOUNT</span>
//               </button>

//               {signupError ? (
//                 <p className="signup-error">{signupError}</p>
//               ) : null}
//             </form>

//             <p className="signup-login-prompt">
//               Already have an account?{" "}
//               <button
//                 type="button"
//                 className="login-signup-link"
//                 onClick={() => navigateTo("Log_in_page")}
//               >
//                 Sign In
//               </button>
//             </p>

//             <p className="signup-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* Home page section */}

//       {currentPage === "Homepage" && (
//         <section className="home-screen" aria-label="Page 5 home">
//           <header className="home-header">
//             <img
//               className="home-logo clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />

//             {/* ✅ NEW USER SECTION (profile + name + logout) */}
//             <div className="home-user-section">
//               {!isProfileComplete ? (
//                 <button
//                   type="button"
//                   className="home-profile-reminder"
//                   onClick={() => navigateTo("Account_page")}
//                   aria-label="Open account page to complete your profile"
//                 >
//                   <span className="home-profile-reminder-copy">
//                     Complete your profile
//                   </span>
//                 </button>
//               ) : null}

//               <button
//                 type="button"
//                 className="home-gift-card"
//                 onClick={onGiftCardClick}
//                 aria-label="Open gift card page"
//               >
//                 <span className="home-gift-icon" aria-hidden="true">
//                   <svg viewBox="0 0 24 24">
//                     <path
//                       fill="currentColor"
//                       d="M19 7h-1.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.96.54-2.5 1.35A2.99 2.99 0 0 0 10 3C8.34 3 7 4.34 7 6c0 .35.07.69.18 1H6c-1.1 0-2 .9-2 2v2c0 .74.4 1.38 1 1.73V19c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-6.27c.6-.35 1-.99 1-1.73V9c0-1.1-.9-2-2-2Zm-4-2c.55 0 1 .45 1 1s-.45 1-1 1h-2V6c0-.55.45-1 1-1Zm-5 0c.55 0 1 .45 1 1v1H9c-.55 0-1-.45-1-1s.45-1 1-1Zm-3 6V9h4v2H7Zm0 8v-6h4v6H7Zm6 0v-6h4v6h-4Zm5 0h-3v-6h4v6c0 .55-.45 1-1 1Zm1-8h-4V9h4v2Z"
//                     />
//                   </svg>
//                 </span>
//                 <span className="home-gift-label">Gift card</span>
//               </button>

//               {avatarUrl ? (
//                 <img
//                   className="home-user-avatar clickable-logo"
//                   src={avatarUrl}
//                   alt="User avatar"
//                   onClick={onAvatarClick}
//                 />
//               ) : (
//                 <div
//                   className="home-user-avatar empty-avatar"
//                   onClick={onAvatarClick}
//                 ></div>
//               )}

//               <div className="home-user-info">
//                 <span className="home-user-name">
//                   {profile.name || "Riya Sing"}
//                 </span>
//                 <button
//                   type="button"
//                   className="home-logout-top"
//                   onClick={() => logoutHost()}
//                   aria-label="Log out"
//                 >
//                   <span className="home-logout-label">Log out</span>
//                   <svg
//                     viewBox="0 0 24 24"
//                     width="22"
//                     height="22"
//                     aria-hidden="true"
//                   >
//                     <path
//                       fill="currentColor"
//                       d="M16 17v2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h12v2H4v10zm3-8 4 3-4 3v-2h-7v-2h7V9z"
//                     />
//                   </svg>
//                 </button>
//               </div>
//             </div>
//           </header>

//           <div className="home-content">
//             <div className="home-list">
//               {users.length === 0 ? (
//                 <p style={{ textAlign: "center" }}>No users found</p>
//               ) : (
//                 users.map((user) => (
//                   <div className="home-card" key={user._id}>
//                     {user.avatar ? (
//                       <img
//                         className="home-avatar"
//                         src={user.avatar}
//                         alt="User"
//                       />
//                     ) : (
//                       <div className="home-avatar empty-avatar"></div>
//                     )}

//                     <div className="home-info">
//                       <span className="home-name">
//                         {user.firstName} {user.lastName}
//                       </span>

//                       <span className="home-upi">
//                         Host ID: {getHostDisplayId(user) || "Unavailable"}
//                       </span>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div>
//             <p className="home-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>

//           <button
//             type="button"
//             className="home-chatbot-button"
//             onClick={() => navigateTo("ChatBot")}
//           >
//             <img className="home-chatbot" src="/logo_2.png" alt="Support" />
//             <span className="home-chatbot-label">Support &amp; Help ?</span>
//           </button>

//           {renderBottomNav()}
//         </section>
//       )}

//       {currentPage === "Gift_page" && (
//         <GiftPage
//           onBack={() => navigateTo("Homepage")}
//           onOpenFaq={() => navigateTo("Faqs_page")}
//           onOpenMessages={() => navigateTo("ChatBot")}
//           onLogout={() => logoutHost()}
//         />
//       )}

//       {/* chatbot section */}

//       {currentPage === "ChatBot" && (
//         <section className="chatbot-screen" aria-label="Page 6 chatbot">
//           <header className="chatbot-header">
//             <img
//               className="chatbot-logo"
//               src="/chatbot.png"
//               alt="Chatbot logo"
//             />
//             <h1 className="chatbot-title">Support</h1>
//           </header>

//           <div className="chatbot-body" ref={chatbotBodyRef}>
//             <img
//               className="chatbot-watermark"
//               src="/logo.png"
//               alt=""
//               aria-hidden="true"
//             />
//             <div className="chatbot-messages">
//               {visibleChatMessages.length ? (
//                 visibleChatMessages.map((message) => (
//                   <div
//                     key={message.id}
//                     className={`chatbot-message ${
//                       message.role === "user"
//                         ? "chatbot-user"
//                         : message.role === "admin"
//                           ? "chatbot-broadcast chatbot-broadcast-admin"
//                           : "chatbot-broadcast chatbot-broadcast-agency"
//                     }`}
//                   >
//                     {message.role !== "user" ? (
//                       <span className="chatbot-message-source">
//                         {message.role === "admin"
//                           ? "Admin message"
//                           : "Agency message"}
//                       </span>
//                     ) : null}
//                     {message.text}
//                   </div>
//                 ))
//               ) : (
//                 <div className="chatbot-empty-state">
//                   Send a message here, or wait for an update from admin or
//                   agency.
//                 </div>
//               )}
//             </div>
//           </div>

//           <form className="chatbot-input-bar" onSubmit={onChatSubmit}>
//             <input
//               className="chatbot-input"
//               type="text"
//               placeholder="Ask something..."
//               value={chatInput}
//               onChange={(event) => setChatInput(event.target.value)}
//             />
//             <button type="submit" className="chatbot-send">
//               Send
//             </button>
//           </form>
//         </section>
//       )}

//       {/* Faq section */}

//       {currentPage === "Faqs_page" && (
//         <section className="faq-screen" aria-label="Page 19 FAQs">
//           <header className="faq-topbar">
//             <button
//               type="button"
//               className="faq-back"
//               aria-label="Back to account"
//               onClick={() => navigateTo("Account_page")}
//             >
//               <span className="faq-back-icon" aria-hidden="true" />
//               <span className="faq-back-text">FAQs</span>
//             </button>
//           </header>

//           <div className="faq-body">
//             <h1 className="faq-title">Frequently Asked Questions</h1>
//             <p className="faq-subtitle">Hot Talk Services</p>
//             <p className="faq-note">For users 18 years and above only</p>

//             <div className="faq-list">
//               {FAQ_SECTIONS.map((item) => {
//                 const isExpandable =
//                   Array.isArray(item.questions) && item.questions.length > 0;
//                 const isOpen = isExpandable && openFaqSection === item.title;

//                 return (
//                   <div
//                     key={item.title}
//                     className={`faq-section ${isOpen ? "is-open" : ""}`}
//                   >
//                     {isExpandable ? (
//                       <button
//                         type="button"
//                         className={`faq-item faq-item-expandable ${isOpen ? "is-open" : ""}`}
//                         onClick={() => onFaqSectionToggle(item.title)}
//                         aria-expanded={isOpen}
//                       >
//                         <span className="faq-item-title">{item.title}</span>
//                         <span className="faq-item-meta">
//                           <span className="faq-count">{item.count}</span>
//                           <span className="faq-chevron" aria-hidden="true" />
//                         </span>
//                       </button>
//                     ) : (
//                       <div className="faq-item faq-item-static">
//                         <span className="faq-item-title">{item.title}</span>
//                         <span className="faq-item-meta">
//                           <span className="faq-count">{item.count}</span>
//                           <span className="faq-chevron" aria-hidden="true" />
//                         </span>
//                       </div>
//                     )}
//                     {isExpandable && isOpen ? (
//                       <div className="faq-questions">
//                         {item.questions.map((questionItem) => {
//                           const questionEntry =
//                             typeof questionItem === "string"
//                               ? { question: questionItem }
//                               : questionItem;
//                           const questionText = questionEntry.question;
//                           const hasAnswer = Boolean(questionEntry.answer);
//                           const questionId = `${item.title}::${questionText}`;
//                           const isQuestionOpen =
//                             hasAnswer && openFaqQuestions.has(questionId);

//                           return (
//                             <div
//                               key={questionText}
//                               className={`faq-question-block ${isQuestionOpen ? "is-open" : ""}`}
//                             >
//                               {hasAnswer ? (
//                                 <button
//                                   type="button"
//                                   className={`faq-question ${isQuestionOpen ? "is-open" : ""}`}
//                                   onClick={() =>
//                                     onFaqQuestionToggle(questionId)
//                                   }
//                                   aria-expanded={isQuestionOpen}
//                                 >
//                                   <span className="faq-question-text">
//                                     {questionText}
//                                   </span>
//                                   <span
//                                     className={`faq-question-chevron ${
//                                       isQuestionOpen ? "is-open" : ""
//                                     }`}
//                                     aria-hidden="true"
//                                   />
//                                 </button>
//                               ) : (
//                                 <div className="faq-question faq-question-static">
//                                   <span className="faq-question-text">
//                                     {questionText}
//                                   </span>
//                                   <span
//                                     className="faq-question-chevron"
//                                     aria-hidden="true"
//                                   />
//                                 </div>
//                               )}
//                               {hasAnswer && isQuestionOpen ? (
//                                 <div className="faq-answer">
//                                   <p className="faq-answer-text">
//                                     {questionEntry.answer}
//                                   </p>
//                                 </div>
//                               ) : null}
//                             </div>
//                           );
//                         })}
//                       </div>
//                     ) : null}
//                   </div>
//                 );
//               })}
//             </div>

//             <div className="faq-contact">
//               <h2 className="faq-contact-title">Still Have Questions?</h2>
//               <p className="faq-contact-sub">Contact Us:</p>
//               <p className="faq-contact-item">
//                 <span className="faq-contact-icon" aria-hidden="true">
//                   ✉
//                 </span>
//                 hottalksupport@gmail.com
//               </p>
//               <p className="faq-contact-item">
//                 <span className="faq-contact-icon" aria-hidden="true">
//                   ☎
//                 </span>
//                 Phone: 7439529471
//               </p>
//               <p className="faq-contact-address">
//                 Building No. Unit No. 11/W/2, Room No. 2
//                 <br />
//                 Manicasadona, Newtown, Kolkata, West Bengal - 700161
//               </p>
//               <p className="faq-contact-footer">
//                 Parent company : Biswa Bangla Social Networking Club.
//               </p>
//               <p className="faq-contact-footer">
//                 {FOOTER_BRAND}
//                 <br />
//                 {FOOTER_RIGHTS}
//               </p>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* wallet section */}

//       {currentPage === "Wallet" && (
//         <section className="wallet-screen" aria-label="Page 7 wallet">
//           <header className="wallet-header">
//             <img
//               className="wallet-logo clickable-logo"
//               src="/logo_2.png"
//               alt="Club logo"
//               onClick={onLogoClick}
//             />
//             <div className="wallet-balance">
//               <span className="wallet-currency">₹</span>
//               <span>{Number(walletBalance).toFixed(0)}</span>
//             </div>
//           </header>

//           <div className="wallet-body">
//             <h1>Withdraw Money</h1>

//             <input
//               className="wallet-input"
//               type="text"
//               inputMode="decimal"
//               placeholder="Enter amount to withdraw"
//               value={walletAmount}
//               onChange={(event) => {
//                 setWalletAmount(event.target.value);
//                 setWalletMessage("");
//               }}
//             />

//             <input
//               className="wallet-input"
//               type="text"
//               placeholder="Enter UPI ID ( e.g., user@ybl )"
//               value={walletUpi}
//               onChange={(event) => {
//                 setWalletUpi(event.target.value);
//                 setWalletMessage("");
//               }}
//             />

//             <div className="wallet-points">
//               <p>1 min = 1 point</p>
//               <p>1 point = 10</p>
//             </div>

//             <p className="wallet-note">
//               Note: If UPI ID is wrong or invalid, Biswa BanglaSocial Networking
//               Services club will not be responsible for any fund transfer
//             </p>

//             {walletMessage ? (
//               <p
//                 className={`wallet-message wallet-message-${walletMessageType}`}
//               >
//                 {walletMessage}
//               </p>
//             ) : null}

//             <button
//               className="wallet-withdraw"
//               type="button"
//               onClick={onWithdraw}
//             >
//               Withdraw
//             </button>

//             <p className="wallet-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>

//           {renderBottomNav()}
//         </section>
//       )}

//       {currentPage === "Withdraw_status_page" && (
//         <section
//           className="wallet-success"
//           aria-label="Page 8 withdraw success"
//         >
//           <header className="wallet-header">
//             <img
//               className="wallet-logo clickable-logo"
//               src="/logo_2.png"
//               alt="Club logo"
//               onClick={onLogoClick}
//             />
//           </header>
//           <div className="wallet-success-body">
//             <h1>Your request has been submitted successfully</h1>
//             <p>
//               Withdrawal request for{" "}
//               <span className="wallet-success-upi">
//                 ₹{lastWithdrawAmount || "0"}
//               </span>{" "}
//               to <span className="wallet-success-upi">{lastWithdrawUpi}</span>{" "}
//               is waiting for agency approval.
//             </p>
//           </div>
//           <p className="wallet-footer">
//             {FOOTER_BRAND}
//             <br />
//             All rights reserved
//           </p>
//         </section>
//       )}

//       {/* account section */}

//       {currentPage === "Account_page" && (
//         <section className="account-screen" aria-label="Page 9 account">
//           <header className="account-header">
//             <img
//               className="account-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             <div className="account-user">
//               <div className="account-user-avatar">
//                 {avatarUrl ? (
//                   <img
//                     className="clickable-logo"
//                     src={avatarUrl}
//                     alt="User avatar"
//                     onClick={onAvatarClick}
//                   />
//                 ) : (
//                   <div className="empty-avatar" onClick={onAvatarClick}></div>
//                 )}
//               </div>
//               {/* <div className="account-user-text">
//               <span className="account-user-name">{profile.name || "Riya Sing"}</span>
//               <span className="account-user-id">
//                 <button
//                   type="button"
//                   className="account-user-edit"
//                   aria-label="Edit username"
//                   onClick={() => navigateTo("Profile_Edit_page")}
//                 >
//                   ✎
//                 </button>
//                 <span>Username: 718641230</span>
//               </span>
//             </div> */}

//               <div className="account-user-text">
//                 <span className="account-user-name">
//                   {profile.name || "Riya Sing"}
//                 </span>

//                 <span className="account-user-id">
//                   <button
//                     type="button"
//                     className="account-user-edit"
//                     aria-label="Edit username"
//                     onClick={() => navigateTo("Profile_Edit_page")}
//                   >
//                     ✎
//                   </button>
//                   <span>Host ID: {currentHostDisplayId || "Unavailable"}</span>
//                 </span>
//               </div>
//             </div>
//             {showProfileCard ? (
//               <div
//                 className="account-avatar-card"
//                 role="dialog"
//                 aria-label="Profile summary"
//               >
//                 <p className="account-avatar-name">
//                   <span className="account-avatar-label">Name:</span>{" "}
//                   {displayName}
//                 </p>
//                 <p className="account-avatar-bio">
//                   <span className="account-avatar-label">Bio:</span>{" "}
//                   {displayBio}
//                 </p>
//                 <p className="account-avatar-hobbies">
//                   <span className="account-avatar-label">Hobbies:</span>{" "}
//                   {displayHobbies}
//                 </p>
//                 <button
//                   type="button"
//                   className="account-avatar-close"
//                   onClick={() => setShowProfileCard(false)}
//                 >
//                   Close
//                 </button>
//               </div>
//             ) : null}
//           </header>

//           <div className="account-content">
//             <section className="account-balance">
//               <h2>Earning Balance</h2>
//               <p>{Number(walletBalance).toFixed(0)} ₹</p>
//             </section>

//             <section className="account-card">
//               <h3>Profile</h3>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Upload_Image_page")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Upload_Image_page");
//                   }
//                 }}
//               >
//                 <span className="account-icon">🖼️</span>
//                 <span className="account-label">Upload My Image</span>
//                 <span className="account-status">{uploadStatus.image}</span>
//               </div>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Upload_Video_page")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Upload_Video_page");
//                   }
//                 }}
//               >
//                 <span className="account-icon">▶️</span>
//                 <span className="account-label">Upload My Videos</span>
//                 <span className="account-status">{uploadStatus.video}</span>
//               </div>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Upload_Document_page")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Upload_Document_page");
//                   }
//                 }}
//               >
//                 <span className="account-icon">📄</span>
//                 <span className="account-label">Upload My Documents</span>
//                 <span className="account-status">{uploadStatus.docs}</span>
//               </div>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Upload_Audition_Video_page")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Upload_Audition_Video_page");
//                   }
//                 }}
//               >
//                 <span className="account-icon">🎬</span>
//                 <span className="account-label">Upload My Audition Video</span>
//                 <span className="account-status">{uploadStatus.audition}</span>
//               </div>
//             </section>

//             <section className="account-card">
//               <h3>Payment Details</h3>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Bank_details_page")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Bank_details_page");
//                   }
//                 }}
//               >
//                 <span className="account-icon">🏦</span>
//                 <span className="account-label">Bank Details</span>
//                 <span className="account-status">
//                   {uploadStatus.bank || "Pending"}
//                 </span>
//               </div>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Wallet")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Wallet");
//                   }
//                 }}
//               >
//                 <span className="account-icon">💵</span>
//                 <span className="account-label">Withdraw</span>
//                 <span className="account-status account-status-empty">
//                   Pending
//                 </span>
//               </div>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Wallet")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Wallet");
//                   }
//                 }}
//               >
//                 <span className="account-icon">⏱️</span>
//                 <span className="account-label">Withdrawal History</span>
//                 <span className="account-status account-status-empty">
//                   Pending
//                 </span>
//               </div>
//               <div
//                 className="account-row account-row-clickable"
//                 role="button"
//                 tabIndex={0}
//                 onClick={() => navigateTo("Faqs_page")}
//                 onKeyDown={(event) => {
//                   if (event.key === "Enter" || event.key === " ") {
//                     event.preventDefault();
//                     navigateTo("Faqs_page");
//                   }
//                 }}
//               >
//                 <span className="account-icon">❓</span>
//                 <span className="account-label">FAQ / Help ?</span>
//                 <span className="account-status account-status-empty">
//                   Pending
//                 </span>
//               </div>
//             </section>

//             <button
//               className="account-logout"
//               type="button"
//               onClick={() => logoutHost()}
//             >
//               Log Out
//             </button>

//             <p className="account-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>

//           {renderBottomNav()}
//         </section>
//       )}

//       {/* profile edit section  */}

//       {currentPage === "Profile_Edit_page" && (
//         <section
//           className="profile-edit-screen"
//           aria-label="Page 10 edit profile"
//         >
//           <header className="profile-edit-header">
//             <img
//               className="profile-edit-logo clickable-logo"
//               src="/logo_2.png"
//               alt="Club logo"
//               onClick={onLogoClick}
//             />
//           </header>

//           <div className="profile-edit-body">
//             <div className="profile-card">
//               <div className="profile-avatar-wrap">
//                 <div className="profile-avatar">
//                   {avatarUrl ? (
//                     <img
//                       className="clickable-logo"
//                       src={avatarUrl}
//                       alt="Profile avatar"
//                       onClick={onAvatarClick}
//                     />
//                   ) : (
//                     <div className="empty-avatar" onClick={onAvatarClick}></div>
//                   )}
//                 </div>
//                 <input
//                   type="file"
//                   accept="image/*"
//                   ref={avatarInputRef}
//                   style={{ display: "none" }}
//                   onChange={onAvatarFileChange}
//                 />
//                 <span
//                   className="profile-avatar-edit"
//                   style={{ cursor: "pointer" }}
//                   onClick={() => avatarInputRef.current?.click()}
//                   title="Change profile photo"
//                 >
//                   {avatarUploading ? "⏳" : "✎"}
//                 </span>
//               </div>

//               <h2>{profile.name || "Demo Account"}</h2>

//               <label className="profile-label" htmlFor="profile-name">
//                 Name
//               </label>
//               <div className="profile-input-wrap">
//                 <input
//                   id="profile-name"
//                   name="name"
//                   className="profile-input"
//                   value={profile.name}
//                   onChange={onProfileChange}
//                 />
//                 <span className="profile-input-edit">✎</span>
//               </div>

//               <label className="profile-label" htmlFor="profile-bio">
//                 Bio <span>*</span>
//               </label>
//               <div className="profile-input-wrap">
//                 <input
//                   id="profile-bio"
//                   name="bio"
//                   className="profile-input"
//                   value={profile.bio}
//                   onChange={onProfileChange}
//                 />
//                 <span className="profile-input-edit">✎</span>
//               </div>

//               <label className="profile-label" htmlFor="profile-hobbies">
//                 Hobbies <span>*</span>
//               </label>
//               <div className="profile-input-wrap">
//                 <input
//                   id="profile-hobbies"
//                   name="hobbies"
//                   className="profile-input"
//                   value={profile.hobbies}
//                   onChange={onProfileChange}
//                 />
//                 <span className="profile-input-edit">✎</span>
//               </div>

//               <button
//                 type="button"
//                 className="profile-save"
//                 onClick={onProfileSave}
//               >
//                 Save
//               </button>
//             </div>
//           </div>
//         </section>
//       )}

//       {/* upload image file */}

//       {currentPage === "Upload_Image_page" && (
//         <section className="upload-screen" aria-label="Page 11 upload image">
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Image</h1>
//             <label className="upload-dropzone">
//               <img
//                 className="upload-icon"
//                 src="/Vector.png"
//                 alt=""
//                 aria-hidden="true"
//               />
//               <span className="upload-text">
//                 Choose your file ( Max Size {MAX_UPLOAD_MB} MB <span>*</span> )
//               </span>
//               <input
//                 type="file"
//                 accept="image/*"
//                 multiple
//                 onChange={onUploadFilesChange}
//               />
//             </label>

//             {uploadFiles.length ? (
//               <div className="upload-list">
//                 {uploadFiles.map((item) => (
//                   <button
//                     key={`${item.file.name}-${item.file.size}`}
//                     type="button"
//                     className="upload-file"
//                     onClick={() => onPreviewFile(item)}
//                   >
//                     <span className="upload-file-icon" aria-hidden="true" />
//                     <span className="upload-file-name">{item.file.name}</span>
//                   </button>
//                 ))}
//               </div>
//             ) : null}

//             {uploadError ? <p className="upload-error">{uploadError}</p> : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onUploadSubmit}
//               disabled={imageUploading}
//             >
//               {imageUploading ? "Uploading..." : "Upload"}
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* upload  video file */}

//       {currentPage === "Upload_Video_page" && (
//         <section className="upload-screen" aria-label="Page 12 upload video">
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Videos</h1>

//             <label className="upload-dropzone">
//               <img
//                 className="upload-icon"
//                 src="/Vector.png"
//                 alt=""
//                 aria-hidden="true"
//               />
//               <span className="upload-text">
//                 Choose your file ( Max Size {MAX_UPLOAD_MB} MB <span>*</span> )
//               </span>
//               <input
//                 type="file"
//                 accept="video/*"
//                 multiple
//                 onChange={onUploadVideosChange}
//               />
//             </label>

//             {uploadVideoFiles.length ? (
//               <div className="upload-list">
//                 {uploadVideoFiles.map((item) => (
//                   <button
//                     key={`${item.file.name}-${item.file.size}`}
//                     type="button"
//                     className="upload-file"
//                     onClick={() => onPreviewVideo(item)}
//                   >
//                     <span className="upload-file-icon" aria-hidden="true" />
//                     <span className="upload-file-name">{item.file.name}</span>
//                   </button>
//                 ))}
//               </div>
//             ) : null}

//             {uploadVideoError ? (
//               <p className="upload-error">{uploadVideoError}</p>
//             ) : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onUploadVideosSubmit}
//               disabled={videoUploading}
//             >
//               {videoUploading ? "Uploading..." : "Upload"}
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/*  all documents select file */}

//       {currentPage === "Upload_Document_page" && (
//         <section
//           className="upload-screen upload-docs"
//           aria-label="Page 13 upload documents"
//         >
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Documents</h1>
//             <p className="upload-subtitle">
//               At Least {MIN_DOC_COUNT} Documents <span>*</span>
//             </p>

//             <div className="doc-select">
//               <label className="doc-select-header">
//                 <span>Select Documents</span>
//                 <input
//                   type="file"
//                   multiple
//                   onChange={onUploadDocsChange}
//                   accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
//                 />
//               </label>
//               <div className="doc-list">
//                 <button
//                   type="button"
//                   className="doc-row doc-action"
//                   style={{ pointerEvents: "auto" }}
//                   onClick={(event) => {
//                     event.preventDefault();
//                     event.stopPropagation();
//                     navigateTo("Upload_adhaar_page");
//                   }}
//                 >
//                   Aadhar Card {aadhaarUploaded ? "(Uploaded)" : ""}
//                 </button>
//                 <button
//                   type="button"
//                   className="doc-row doc-action"
//                   style={{ pointerEvents: "auto" }}
//                   onClick={(event) => {
//                     event.preventDefault();
//                     event.stopPropagation();
//                     navigateTo("Upload_Voter_page");
//                   }}
//                 >
//                   Voter Card {voterUploaded ? "(Uploaded)" : ""}
//                 </button>
//                 <button
//                   type="button"
//                   className="doc-row doc-action"
//                   style={{ pointerEvents: "auto" }}
//                   onClick={(event) => {
//                     event.preventDefault();
//                     event.stopPropagation();
//                     navigateTo("Upload_Pan_page");
//                   }}
//                 >
//                   Pan Card {panUploaded ? "(Uploaded)" : ""}
//                 </button>
//                 {uploadDocFiles.length
//                   ? uploadDocFiles.map((item) => (
//                       <button
//                         key={`${item.file.name}-${item.file.size}`}
//                         type="button"
//                         className="doc-row"
//                         onClick={() => onPreviewDoc(item)}
//                       >
//                         {item.file.name}
//                       </button>
//                     ))
//                   : null}
//               </div>
//             </div>

//             {uploadDocError ? (
//               <p className="upload-error">{uploadDocError}</p>
//             ) : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onUploadDocsSubmit}
//               disabled={docUploading}
//             >
//               {docUploading ? "Uploading..." : "Upload"}
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* adhaar file */}

//       {currentPage === "Upload_adhaar_page" && (
//         <section
//           className="upload-screen upload-doc-detail"
//           aria-label="Page 14 aadhaar upload"
//         >
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Documents</h1>
//             <p className="upload-subtitle">
//               At Least {MIN_DOC_COUNT} Documents <span>*</span>
//             </p>

//             <div className="doc-select doc-select-single">
//               <div className="doc-select-header">Aadhar CARD</div>
//             </div>

//             <div className="aadhaar-card">
//               <h2>Aadhar Card</h2>

//               <label className="aadhaar-row">
//                 <span className="aadhaar-icon" aria-hidden="true" />
//                 <span className="aadhaar-text">Upload Front side Image</span>
//                 <span className="aadhaar-cloud" aria-hidden="true" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={onAadhaarFrontChange}
//                   disabled={aadhaarUploaded}
//                 />
//               </label>
//               {renderDocLink(
//                 aadhaarFront,
//                 "aadhaar-front",
//                 aadhaarFrontUploadId ? onDeleteAadhaarFront : null,
//               )}

//               <label className="aadhaar-row">
//                 <span className="aadhaar-icon" aria-hidden="true" />
//                 <span className="aadhaar-text">Upload Back side Image</span>
//                 <span className="aadhaar-cloud" aria-hidden="true" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={onAadhaarBackChange}
//                   disabled={aadhaarUploaded}
//                 />
//               </label>
//               {renderDocLink(
//                 aadhaarBack,
//                 "aadhaar-back",
//                 aadhaarBackUploadId ? onDeleteAadhaarBack : null,
//               )}
//             </div>

//             {aadhaarError ? (
//               <p className="upload-error">{aadhaarError}</p>
//             ) : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onAadhaarSubmit}
//               disabled={aadhaarUploaded}
//             >
//               Upload
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* upload voter file */}

//       {currentPage === "Upload_Voter_page" && (
//         <section
//           className="upload-screen upload-doc-detail"
//           aria-label="Page 15 voter upload"
//         >
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Documents</h1>
//             <p className="upload-subtitle">
//               At Least {MIN_DOC_COUNT} Documents <span>*</span>
//             </p>

//             <div className="doc-select doc-select-single">
//               <div className="doc-select-header">Voter CARD</div>
//             </div>

//             <div className="aadhaar-card">
//               <h2>Voter Card</h2>

//               <label className="aadhaar-row">
//                 <span className="aadhaar-icon" aria-hidden="true" />
//                 <span className="aadhaar-text">Upload Front side Image</span>
//                 <span className="aadhaar-cloud" aria-hidden="true" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={onVoterFrontChange}
//                   disabled={voterUploaded}
//                 />
//               </label>
//               {renderDocLink(
//                 voterFront,
//                 "voter-front",
//                 voterFrontUploadId ? onDeleteVoterFront : null,
//               )}

//               <label className="aadhaar-row">
//                 <span className="aadhaar-icon" aria-hidden="true" />
//                 <span className="aadhaar-text">Upload Back side Image</span>
//                 <span className="aadhaar-cloud" aria-hidden="true" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={onVoterBackChange}
//                   disabled={voterUploaded}
//                 />
//               </label>
//               {renderDocLink(
//                 voterBack,
//                 "voter-back",
//                 voterBackUploadId ? onDeleteVoterBack : null,
//               )}
//             </div>

//             {voterError ? <p className="upload-error">{voterError}</p> : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onVoterSubmit}
//               disabled={voterUploaded}
//             >
//               Upload
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* pan card page */}
//       {currentPage === "Upload_Pan_page" && (
//         <section
//           className="upload-screen upload-doc-detail"
//           aria-label="Page 16 pan upload"
//         >
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Documents</h1>
//             <p className="upload-subtitle">
//               At Least {MIN_DOC_COUNT} Documents <span>*</span>
//             </p>

//             <div className="doc-select doc-select-single">
//               <div className="doc-select-header">Pan CARD</div>
//             </div>

//             <div className="aadhaar-card">
//               <h2>Pan Card</h2>

//               <label className="aadhaar-row">
//                 <span className="aadhaar-icon" aria-hidden="true" />
//                 <span className="aadhaar-text">Upload Front side Image</span>
//                 <span className="aadhaar-cloud" aria-hidden="true" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={onPanFrontChange}
//                   disabled={panUploaded}
//                 />
//               </label>
//               {renderDocLink(
//                 panFront,
//                 "pan-front",
//                 panFrontUploadId ? onDeletePanFront : null,
//               )}

//               <label className="aadhaar-row">
//                 <span className="aadhaar-icon" aria-hidden="true" />
//                 <span className="aadhaar-text">Upload Back side Image</span>
//                 <span className="aadhaar-cloud" aria-hidden="true" />
//                 <input
//                   type="file"
//                   accept="image/*"
//                   onChange={onPanBackChange}
//                   disabled={panUploaded}
//                 />
//               </label>
//               {renderDocLink(
//                 panBack,
//                 "pan-back",
//                 panBackUploadId ? onDeletePanBack : null,
//               )}
//             </div>

//             {panError ? <p className="upload-error">{panError}</p> : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onPanSubmit}
//               disabled={panUploaded}
//             >
//               Upload
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* audition video page */}

//       {currentPage === "Upload_Audition_Video_page" && (
//         <section className="upload-screen" aria-label="Page 17 audition upload">
//           <header className="upload-header">
//             <img
//               className="upload-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="upload-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="upload-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="upload-body">
//             <h1>Upload My Audition Video</h1>

//             <label className="upload-dropzone">
//               <img
//                 className="upload-icon"
//                 src="/Vector.png"
//                 alt=""
//                 aria-hidden="true"
//               />
//               <span className="upload-text">
//                 Choose your file ( Max Size {MAX_UPLOAD_MB} MB <span>*</span> )
//               </span>
//               <input
//                 type="file"
//                 accept="video/*"
//                 multiple
//                 onChange={onAuditionChange}
//               />
//             </label>

//             {auditionFiles.length ? (
//               <div className="upload-list">
//                 {auditionFiles.map((item) => (
//                   <button
//                     key={`${item.file.name}-${item.file.size}`}
//                     type="button"
//                     className="upload-file"
//                     onClick={() => onPreviewAudition(item)}
//                   >
//                     <span className="upload-file-icon" aria-hidden="true" />
//                     <span className="upload-file-name">{item.file.name}</span>
//                   </button>
//                 ))}
//               </div>
//             ) : null}

//             {auditionError ? (
//               <p className="upload-error">{auditionError}</p>
//             ) : null}

//             <button
//               type="button"
//               className="upload-submit"
//               onClick={onAuditionSubmit}
//             >
//               Upload
//             </button>

//             <p className="upload-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}

//       {/* bank details */}

//       {currentPage === "Bank_details_page" && (
//         <section className="bank-screen" aria-label="Page 18 bank details">
//           <header className="bank-header">
//             <img
//               className="bank-logo-left clickable-logo"
//               src="/logo.png"
//               alt="LiveCircle logo"
//               onClick={onLogoClick}
//             />
//             {avatarUrl ? (
//               <img
//                 className="bank-logo-right clickable-logo"
//                 src={avatarUrl}
//                 alt="User avatar"
//                 onClick={onAvatarClick}
//               />
//             ) : (
//               <div
//                 className="bank-logo-right empty-avatar"
//                 onClick={onAvatarClick}
//               ></div>
//             )}
//           </header>

//           <div className="bank-body">
//             <h1>Bank Details</h1>

//             <input
//               className="bank-input"
//               name="holderName"
//               placeholder="Account Holder Name *"
//               value={bankForm.holderName}
//               onChange={onBankInputChange}
//             />
//             <input
//               className="bank-input"
//               name="bankName"
//               placeholder="Bank Name *"
//               value={bankForm.bankName}
//               onChange={onBankInputChange}
//             />
//             <input
//               className="bank-input"
//               name="accountNumber"
//               placeholder="Account Number *"
//               value={bankForm.accountNumber}
//               onChange={onBankInputChange}
//             />
//             <input
//               className="bank-input"
//               name="ifsc"
//               placeholder="IFSC Code *"
//               value={bankForm.ifsc}
//               onChange={onBankInputChange}
//             />

//             <select
//               className="bank-input bank-select"
//               name="accountType"
//               value={bankForm.accountType}
//               onChange={onBankInputChange}
//             >
//               <option value="">Select Account Type</option>
//               <option value="savings">Savings</option>
//               <option value="current">Current</option>
//               <option value="salary">Salary</option>
//             </select>

//             <div className="bank-upload">
//               <p>Upload Passbook (Only PDF *)</p>
//               <label className="bank-file">
//                 <span>Choose File</span>
//                 <input
//                   type="file"
//                   accept="application/pdf"
//                   onChange={onBankFileChange}
//                 />
//               </label>
//               {bankForm.passbook ? (
//                 <button
//                   type="button"
//                   className="upload-file upload-file-inline"
//                   onClick={onPreviewPassbook}
//                 >
//                   <span className="upload-file-icon" aria-hidden="true" />
//                   <span className="upload-file-name">
//                     {bankForm.passbook.file.name}
//                   </span>
//                 </button>
//               ) : null}
//               {bankFileError ? (
//                 <p className="upload-error">{bankFileError}</p>
//               ) : null}
//             </div>

//             <button
//               type="button"
//               className="bank-save"
//               onClick={onSaveBankDetails}
//             >
//               Save Bank Details
//             </button>

//             <p className="bank-footer">
//               {FOOTER_BRAND}
//               <br />
//               All rights reserved
//             </p>
//           </div>
//         </section>
//       )}
//     </main>
//   );
// }

// // dashboard

//v2
import { useCallback, useEffect, useRef, useState } from "react";
// import { authAPI, profileAPI, walletAPI, bankAPI, uploadAPI, setToken } from "./api.js";
import {
  authAPI,
  profileAPI,
  userManagementAPI,
  walletAPI,
  bankAPI,
  uploadAPI,
  setToken,
} from "./utils/api.js";
import GiftPage from "./pages/GiftPage.jsx";
import ChildrenMinorsPolicyPage from "./pages/ChildrenMinorsPolicyPage.jsx";
import ContactUsPage from "./pages/ContactUsPage.jsx";
import CommunityGuidelinesPage from "./pages/CommunityGuidelinesPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
import ShippingPolicyPage from "./pages/ShippingPolicyPage.jsx";
import TermsConditionsPage from "./pages/TermsConditionsPage.jsx";
import UsagePolicyPage from "./pages/UsagePolicyPage.jsx";
import WelcomePage from "./pages/WelcomePage.jsx";
import { useSharedBroadcastMessages } from "./sharedBroadcastMessages.js";
import { useSharedPendingWithdrawRequest } from "./sharedWithdraw.js";
import { useSharedWalletBalance } from "./sharedWallet.js";
import { ROOT_NAVIGATE_EVENT } from "./rootNavigation.js";
import HostVideoCallListener from "./components/HostVideoCallListener.jsx";
import HostHomePage from "./components/HostHomePage.jsx";

const LOADING_PAGE_DURATION_MS = 2600;
const WITHDRAW_STATUS_DURATION_MS = 2200;
const DOT_TICK_MS = 360;
const DOT_STEPS = ["", ".", "..", "...", "..", "."];
const MAX_UPLOAD_MB = 25;
const MIN_UPLOAD_COUNT = 1;
const MIN_DOC_COUNT = 2;
const PROFILE_STORAGE_KEY = "demo-profile-card";
const HOST_OTP_SESSION_KEY = "hottalkHostOtpSession";
const HOST_OTP_LENGTH = 6;
const HOST_OTP_RESEND_SECONDS = 30;
const HOME_USERS_CACHE_KEY = "hottalkHomeUsersCache";
const HOME_USERS_CACHE_MAX_AGE_MS = 10 * 60 * 1000;
const HOME_USERS_FETCH_TIMEOUT_MS = 8 * 1000;
const HOME_USERS_REFRESH_INTERVAL_MS = 30 * 1000;
const INITIAL_UPLOAD_STATUS = {
  image: "Pending",
  video: "Pending",
  docs: "Pending",
  audition: "Pending",
  bank: "Pending",
};
const HOST_PRESENCE_DISABLED_PAGES = new Set([
  "Loading_page",
  "Log_in_page",
  "Sign_up_page",
  "Otp_verification_page",
  "Forgot_password_page",
]);
const HOST_AUTH_ENTRY_PAGES = new Set([
  "Welcome_page",
  "Loading_page",
  "Log_in_page",
  "Otp_verification_page",
  "Forgot_password_page",
  "Sign_up_page",
]);
const HOST_AUTH_REQUIRED_PAGES = new Set([
  "Homepage",
  "Gift_page",
  "ChatBot",
  "Faqs_page",
  "Wallet",
  "Withdraw_status_page",
  "Account_page",
  "Profile_Edit_page",
  "Upload_Image_page",
  "Upload_Video_page",
  "Upload_Document_page",
  "Upload_adhaar_page",
  "Upload_Voter_page",
  "Upload_Pan_page",
  "Upload_Audition_Video_page",
  "Bank_details_page",
]);
const FOOTER_BRAND = "@2026 HOTTALK";
const FOOTER_RIGHTS = "All rights reserved";
const createEmptyHostOtp = () => Array(HOST_OTP_LENGTH).fill("");

const readStoredHostOtpSession = () => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const storedSession = window.sessionStorage.getItem(HOST_OTP_SESSION_KEY);
    return storedSession ? JSON.parse(storedSession) : null;
  } catch {
    return null;
  }
};

const storeHostOtpSession = (session) => {
  if (typeof window === "undefined") {
    return session || null;
  }

  if (!session?.otpSessionId) {
    window.sessionStorage.removeItem(HOST_OTP_SESSION_KEY);
    return null;
  }

  window.sessionStorage.setItem(HOST_OTP_SESSION_KEY, JSON.stringify(session));
  return session;
};

const clearHostOtpSession = () => {
  if (typeof window === "undefined") {
    return;
  }

  window.sessionStorage.removeItem(HOST_OTP_SESSION_KEY);
};

const readCachedHomeUsers = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = window.localStorage.getItem(HOME_USERS_CACHE_KEY);
    if (!stored) {
      return [];
    }

    const parsed = JSON.parse(stored);
    const cachedAt = Number(parsed?.cachedAt);
    const users = Array.isArray(parsed?.users) ? parsed.users : [];

    if (!users.length) {
      return [];
    }

    if (!Number.isFinite(cachedAt) || Date.now() - cachedAt > HOME_USERS_CACHE_MAX_AGE_MS) {
      return [];
    }

    return users;
  } catch {
    return [];
  }
};

const persistCachedHomeUsers = (users) => {
  if (typeof window === "undefined") {
    return;
  }

  if (!Array.isArray(users) || !users.length) {
    return;
  }

  try {
    window.localStorage.setItem(
      HOME_USERS_CACHE_KEY,
      JSON.stringify({
        cachedAt: Date.now(),
        users,
      }),
    );
  } catch {
    // Ignore storage errors.
  }
};

const normalizeHomeUsers = (users) =>
  (Array.isArray(users) ? users : [])
    .map((user) => ({
      ...user,
      firstName: user.firstName || "",
      lastName: user.lastName || "",
      name:
        [user.firstName, user.lastName].filter(Boolean).join(" ").trim() ||
        user.name ||
        "HotTalk User",
    }))
    .filter((user) => user._id || user.id || user.userId || user.phone);

const getHostOtpSecondsLeft = (resendAvailableAt) => {
  if (!resendAvailableAt) {
    return HOST_OTP_RESEND_SECONDS;
  }

  const difference = new Date(resendAvailableAt).getTime() - Date.now();
  return Math.max(0, Math.ceil(difference / 1000));
};

const maskHostPhoneNumber = (phone) => {
  const digits = String(phone || "")
    .replace(/\D/g, "")
    .slice(0, 10);

  if (digits.length === 10) {
    return `${digits.slice(0, 2)}xxxx${digits.slice(-4)}`;
  }

  return "91xxxx7896";
};

const buildHostIdFromPhone = (phone) => {
  const digits = String(phone || "")
    .replace(/\D/g, "")
    .slice(0, 10);

  if (digits.length < 4) {
    return "";
  }

  return `HT24${digits.slice(-4)}`;
};

const getHostDisplayId = (user) =>
  String(user?.username || "").trim() || buildHostIdFromPhone(user?.phone);

const toFileEntry = (file) => ({ file, url: URL.createObjectURL(file) });
const revokeEntry = (entry) => {
  if (entry?.url) {
    URL.revokeObjectURL(entry.url);
  }
};

const INITIAL_SIGNUP_FORM = {
  firstName: "",
  lastName: "",
  countryCode: "+91",
  phone: "",
  email: "",
  dob: "",
  gender: "",
  agencyCode: "512364",
  password: "",
  confirmPassword: "",
};
const INITIAL_FORGOT_PASSWORD_FORM = {
  phone: "",
  newPassword: "",
  confirmPassword: "",
};

const INITIAL_CHAT = [];
const INITIAL_PROFILE = {
  name: "",
  bio: "",
  hobbies: "",
  username: "",
  phone: "",
};
const INITIAL_BANK_FORM = {
  holderName: "",
  bankName: "",
  accountNumber: "",
  ifsc: "",
  accountType: "",
  passbook: null,
};
const LOGO_NAV_DISABLED_PAGES = new Set([
  "Welcome_page",
  "Loading_page",
  "Log_in_page",
  "Sign_up_page",
  "Otp_verification_page",
  "Forgot_password_page",
]);
const FAQ_SECTIONS = [
  {
    title: "General Information",
    count: 4,
    questions: [
      {
        question: "What is Hot Talk Services?",
        answer:
          "Hot Talk Services is an online friendship and social networking platform strictly for users aged 18 years and above. We provide social networking and online friendship services to help people connect and interact.",
      },
      {
        question: "Who can use this platform?",
        answer:
          "This platform is strictly intended only for individuals who are 18 years of age or older. Children and minors are not permitted to use this service.",
      },
      {
        question: "What services do you offer?",
        answer:
          "We provide social networking and online friendship services. All services are online and virtual in nature. We do not sell, ship, or deliver any physical products.",
      },
      {
        question: "Where is Hot Talk located?",
        answer:
          "We are located at Building No. Unit No. 11/W/2, Room No. 2, Road Street - Action Area II/04, Street No. 373, Manicasadona, Newtown, Kolkata, West Bengal - 700161, India.",
      },
    ],
  },
  {
    title: "Age Restrictions",
    count: 3,
    questions: [
      {
        question: "Why is there an age restriction?",
        answer:
          "Our platform is designed for adult social networking and is strictly intended for individuals 18 years or older. This ensures a safe and appropriate environment for all users.",
      },
      {
        question: "What happens if a minor is found using the platform?",
        answer:
          "Any account found to be operated by a minor (under 18 years) may be suspended or terminated without notice. We do not knowingly collect data from minors.",
      },
      {
        question: "How do I confirm my age?",
        answer:
          "By registering or using the platform, you confirm that you are at least 18 years old and have the legal capacity to enter into this agreement.",
      },
    ],
  },
  {
    title: "Account & Usage",
    count: 4,
    questions: [
      {
        question: "What are my responsibilities as a user?",
        answer:
          "Users are expected to: use the platform respectfully and lawfully, avoid harassment or inappropriate behavior, share accurate information, respect the privacy and consent of other members, and refrain from misleading or fraudulent activity.",
      },
      {
        question: "What activities are prohibited?",
        answer:
          "Prohibited activities include: use by anyone under 18, posting illegal or offensive content, impersonation or scams, misuse of personal information, harassment or exploitation of other users, and any activity that violates applicable laws.",
      },
      {
        question: "Can my account be suspended or terminated?",
        answer:
          "Yes. Accounts may be suspended or terminated for: violation of Terms & Conditions, false age or identity information, abusive or suspicious behavior, or legal/regulatory compliance.",
      },
      {
        question: "How do I delete my account?",
        answer:
          "You can request account deletion by contacting customer support. We retain personal data only as long as necessary for providing services, legal compliance, and resolving disputes.",
      },
    ],
  },
  {
    title: "Payments & Refunds",
    count: 5,
    questions: [
      {
        question: "Are there any paid features?",
        answer:
          "Certain features may require paid subscriptions or one-time payments. Prices are displayed clearly before purchase.",
      },
      {
        question: "What is your refund policy?",
        answer:
          "All payments made on the platform are generally non-refundable, except where required by law. Refunds will not be provided for change of mind, inactivity, account violations, or dissatisfaction with interactions.",
      },
      {
        question: "Can I get a refund for technical errors?",
        answer:
          "Refunds may be considered only if: a payment was deducted but service was not activated due to technical error, the issue is reported within 48 hours, and proof of payment is provided.",
      },
      {
        question: "Can I cancel my subscription?",
        answer:
          "Yes, you may cancel subscriptions to avoid future charges. However, cancellation does not entitle you to a refund for the current billing period.",
      },
      {
        question: "How long do refunds take to process?",
        answer:
          "If approved, refunds will be processed to the original payment method and may take 7-10 business days.",
      },
    ],
  },
  {
    title: "Shipping & Delivery",
    count: 2,
    questions: [
      {
        question: "Do you ship physical products?",
        answer:
          "No. Hot Talk Services is a digital-only platform. We do not sell, ship, or deliver any physical products.",
      },
      {
        question: "Is there a shipping policy?",
        answer:
          "There is no shipping policy, as no physical goods are offered or dispatched. All services provided are online and virtual in nature only.",
      },
    ],
  },
  {
    title: "Privacy & Data Security",
    count: 6,
    questions: [
      {
        question: "What information do you collect?",
        answer:
          "We collect: Personal information (name, age, gender, email, phone, photos, location), Account & usage information (login details, messages, preferences, device info), and automatically collected information (cookies, log files, usage statistics).",
      },
      {
        question: "How is my data used?",
        answer:
          "We use your information to: create and manage accounts, provide social networking features, enable user communication, improve platform functionality, ensure safety and fraud prevention, comply with legal requirements, and respond to support queries.",
      },
      {
        question: "Do you share my data with third parties?",
        answer:
          "We do not sell or rent personal data to third parties. Information may be shared only with service providers, when required by law, to protect our legal rights, or with your consent.",
      },
      {
        question: "How is my data protected?",
        answer:
          "We implement reasonable technical and organizational security measures to protect user data against unauthorized access, loss, misuse, and alteration.",
      },
      {
        question: "What are my data rights?",
        answer:
          "You have the right to: access your personal data, update or correct information, request deletion of your account, and withdraw consent where applicable.",
      },
      {
        question: "Do you use cookies?",
        answer:
          "Yes, we use cookies to maintain login sessions, improve site performance, and analyze user behavior. You may disable cookies in your browser, but some features may not function properly.",
      },
    ],
  },
  {
    title: "Community Guidelines",
    count: 3,
    questions: [
      {
        question: "What content is allowed on the platform?",
        answer:
          "Users should share respectful, lawful content. You are solely responsible for the content you post or share. We reserve the right to remove any content that violates laws, morals, or platform guidelines.",
      },
      {
        question: "How do I report inappropriate behavior?",
        answer:
          "For any concerns or complaints, contact customer support using the contact details provided. We take reports seriously and will investigate violations of our community guidelines.",
      },
      {
        question: "What happens if I violate community guidelines?",
        answer:
          "Violation of community guidelines may result in account suspension or permanent termination without compensation.",
      },
    ],
  },
  {
    title: "Contact & Support",
    count: 3,
    questions: [
      {
        question: "How can I contact customer support?",
        answer:
          "You can reach us at:\n\nEmail:\n- hottalksupport@gmail.com\n\nPhone: 7439529471",
      },
      {
        question: "How do I submit a refund request?",
        answer:
          "Send refund requests to our customer care emails. Include transaction details and your registered email ID.",
      },
      {
        question: "Who handles privacy concerns?",
        answer:
          "For privacy-related concerns, data requests, or grievances, contact us via our customer care email addresses.",
      },
    ],
  },
  {
    title: "Legal & Compliance",
    count: 4,
    questions: [
      {
        question: "What laws govern this platform?",
        answer:
          "This platform is governed by the laws of India, including the Information Technology Act, 2000, and Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021.",
      },
      {
        question: "What is the jurisdiction for disputes?",
        answer:
          "Any disputes shall be subject to the jurisdiction of Kolkata, West Bengal courts.",
      },
      {
        question: "Can the Terms & Conditions be modified?",
        answer:
          "Yes, we reserve the right to modify Terms & Conditions at any time. Continued use of the platform constitutes acceptance of updated terms.",
      },
      {
        question: "What are the limitations of liability?",
        answer:
          "We are not responsible for user behavior, communications, or offline meetings. We do not guarantee uninterrupted, error-free service. Use of the platform is at your own risk.",
      },
    ],
  },
  {
    title: "Usage Policy",
    count: 10,
    questions: [
      {
        question: "Introduction",
        answer:
          "This policy governs the access and use of the Hot Talk Website and related services operated by Hot Talk Services. By accessing or using our platform, users agree to comply with this policy and all applicable laws and regulations.",
      },
      {
        question: "Eligibility",
        answer:
          "Users must be at least 18 years of age to register and use the platform.\n\nBy creating an account, users confirm that the information provided is accurate and truthful.",
      },
      {
        question: "User Responsibilities",
        answer:
          "Users agree to:\n- Use the platform only for lawful and ethical purposes.\n- Respect other users and avoid abusive, defamatory, hateful, or misleading content.\n- Not post or share content that is obscene, harmful, threatening, or violates any law.\n- Not impersonate any individual, organization, or authority.\n- Maintain the confidentiality of their login credentials.",
      },
      {
        question: "Prohibited Activities",
        answer:
          "The following activities are strictly prohibited:\n- Posting false, misleading, or fraudulent information.\n- Harassment, stalking, or bullying of other users.\n- Sharing content that promotes violence, discrimination, or illegal activities.\n- Uploading viruses, malware, or attempting to disrupt the website's functionality.\n- Unauthorized collection or misuse of personal data of other users.",
      },
      {
        question: "Content Ownership and Rights",
        answer:
          "Users retain ownership of the content they post but grant Hot Talk services a non-exclusive right to display, distribute, and promote such content on the platform.\n\nThe platform reserves the right to remove any content that violates this policy without prior notice.",
      },
      {
        question: "Privacy and Data Protection",
        answer:
          "User data will be handled in accordance with applicable data protection laws.\n\nPersonal information will not be shared with third parties without user consent, except where required by law.",
      },
      {
        question: "Account Suspension or Termination",
        answer:
          "Hot Talk  reserves the right to suspend or terminate any account:\n- For violation of this policy\n- For providing false information\n- For engaging in activities harmful to the platform or its users\n\nSuch action may be taken without prior notice.",
      },
      {
        question: "Limitation of Liability",
        answer:
          'The platform is provided on an "as-is" basis. Hot Talk Services shall not be responsible for:\n- User-generated content\n- Any loss, damage, or dispute arising from the use of the platform',
      },
      {
        question: "Policy Updates",
        answer:
          "This policy may be updated or modified at any time. Continued use of the website after changes indicates acceptance of the revised policy.",
      },
      {
        question: "Contact Information",
        answer:
          "For any queries, complaints, or support, please contact:\n\nHot Talk Services\nBuilding No. Unit No-11/W/2, Room 2\nRoad Street - Action Area II/04, Street No. 373\nManicasadona, Newtown\nKolkata, West Bengal - 700161\n\nEmail:\nhottalksupport@gmail.com\n\nPhone: 7439529471",
      },
    ],
  },
];

const normalizePathname = (pathname) => {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
};

const PAGE_PATHS = {
  Welcome_page: "/",
  Loading_page: "/host",
  Log_in_page: "/login",
  Otp_verification_page: "/verify-otp",
  Forgot_password_page: "/forgot-password",
  Sign_up_page: "/signup",
  Homepage: "/home",
  Gift_page: "/gift",
  ChatBot: "/chatbot",
  Faqs_page: "/faqs",
  Wallet: "/wallet",
  Withdraw_status_page: "/withdraw-status",
  Account_page: "/account",
  Profile_Edit_page: "/profile-edit",
  Upload_Image_page: "/upload-image",
  Upload_Video_page: "/upload-video",
  Upload_Document_page: "/upload-document",
  Upload_adhaar_page: "/upload-aadhaar",
  Upload_Voter_page: "/upload-voter",
  Upload_Pan_page: "/upload-pan",
  Upload_Audition_Video_page: "/upload-audition-video",
  Bank_details_page: "/bank-details",
  Privacy_policy_page: "/privacy-policy",
  Terms_conditions_page: "/terms-and-conditions",
  Community_guidelines_page: "/community-guidelines",
  Children_minors_policy_page: "/children-minors-policy",
  Shipping_policy_page: "/shipping-policy",
  Usage_policy_page: "/usage-policy",
  Contact_us_page: "/contact-us",
};

const PATH_PAGES = {
  "/": "Welcome_page",
  "/welcome": "Welcome_page",
  "/host": "Loading_page",
  "/login": "Log_in_page",
  "/verify-otp": "Otp_verification_page",
  "/forgot-password": "Forgot_password_page",
  "/signup": "Sign_up_page",
  "/home": "Homepage",
  "/gift": "Gift_page",
  "/chatbot": "ChatBot",
  "/faqs": "Faqs_page",
  "/wallet": "Wallet",
  "/withdraw-status": "Withdraw_status_page",
  "/account": "Account_page",
  "/profile-edit": "Profile_Edit_page",
  "/upload-image": "Upload_Image_page",
  "/upload-video": "Upload_Video_page",
  "/upload-document": "Upload_Document_page",
  "/upload-aadhaar": "Upload_adhaar_page",
  "/upload-voter": "Upload_Voter_page",
  "/upload-pan": "Upload_Pan_page",
  "/upload-audition-video": "Upload_Audition_Video_page",
  "/bank-details": "Bank_details_page",
  "/privacy-policy": "Privacy_policy_page",
  "/terms-and-conditions": "Terms_conditions_page",
  "/community-guidelines": "Community_guidelines_page",
  "/children-minors-policy": "Children_minors_policy_page",
  "/shipping-policy": "Shipping_policy_page",
  "/usage-policy": "Usage_policy_page",
  "/contact-us": "Contact_us_page",
};

const getPageForPath = (pathname) => {
  const normalizedPath = normalizePathname(pathname);
  return PATH_PAGES[normalizedPath] ?? "Welcome_page";
};

const getPathForPage = (page) => PAGE_PATHS[page] ?? "/";

const isHostPresenceEnabledPage = (page) =>
  !HOST_PRESENCE_DISABLED_PAGES.has(page);

export default function App() {
  const [currentPage, setCurrentPage] = useState(() =>
    getPageForPath(window.location.pathname),
  );
  const [dotStep, setDotStep] = useState(0);
  const [loadingLogoSrc, setLoadingLogoSrc] = useState("/logo_2.png");
  const [loginLogoSrc, setLoginLogoSrc] = useState("/logo_2.png");
  const [signupLogoSrc, setSignupLogoSrc] = useState("/logo_2.png");
  const [showPassword, setShowPassword] = useState(false);
  const [showSignupPassword, setShowSignupPassword] = useState(false);
  const [showSignupConfirmPassword, setShowSignupConfirmPassword] =
    useState(false);
  const [credentials, setCredentials] = useState({ phone: "", password: "" });
  const [agreements, setAgreements] = useState({
    terms: false,
    privacy: false,
  });
  const [signupForm, setSignupForm] = useState(INITIAL_SIGNUP_FORM);
  const [forgotPasswordForm, setForgotPasswordForm] = useState(
    INITIAL_FORGOT_PASSWORD_FORM,
  );
  const [signupError, setSignupError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginMessage, setLoginMessage] = useState("");
  const [forgotPasswordError, setForgotPasswordError] = useState("");
  const [forgotPasswordMessage, setForgotPasswordMessage] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isSubmittingForgotPassword, setIsSubmittingForgotPassword] =
    useState(false);
  const [hostOtpSession, setHostOtpSession] = useState(() =>
    readStoredHostOtpSession(),
  );
  const [otpCode, setOtpCode] = useState(() => createEmptyHostOtp());
  const [otpError, setOtpError] = useState("");
  const [otpMessage, setOtpMessage] = useState("");
  const [isVerifyingOtp, setIsVerifyingOtp] = useState(false);
  const [isResendingOtp, setIsResendingOtp] = useState(false);
  const [showForgotNewPassword, setShowForgotNewPassword] = useState(false);
  const [showForgotConfirmPassword, setShowForgotConfirmPassword] =
    useState(false);
  const [otpSecondsLeft, setOtpSecondsLeft] = useState(() =>
    getHostOtpSecondsLeft(readStoredHostOtpSession()?.resendAvailableAt),
  );
  const [isSigningUp, setIsSigningUp] = useState(false);
  const [authUser, setAuthUser] = useState(null);
  const [users, setUsers] = useState(() => readCachedHomeUsers());
  const [isLoadingUsers, setIsLoadingUsers] = useState(
    () => readCachedHomeUsers().length === 0,
  );
  const [chatMessages, setChatMessages] = useState(INITIAL_CHAT);
  const [broadcastMessages] = useSharedBroadcastMessages();
  const [chatInput, setChatInput] = useState("");
  const chatbotBodyRef = useRef(null);
  const [walletAmount, setWalletAmount] = useState("");
  const [walletUpi, setWalletUpi] = useState("");
  const [walletMessage, setWalletMessage] = useState("");
  const [walletMessageType, setWalletMessageType] = useState("info");
  const [walletBalance, setWalletBalance] = useSharedWalletBalance(authUser);
  const [pendingWithdrawRequest, setPendingWithdrawRequest] =
    useSharedPendingWithdrawRequest(authUser);
  const [lastWithdrawUpi, setLastWithdrawUpi] = useState("userxxx@ybl");
  const [lastWithdrawAmount, setLastWithdrawAmount] = useState("");
  const otpInputRefs = useRef([]);
  const visibleChatMessages = [
    ...chatMessages,
    ...broadcastMessages.map((message) => ({
      id: message.id,
      role: message.source,
      text: message.text,
      createdAt: message.createdAt,
    })),
  ].sort((left, right) => left.createdAt - right.createdAt);
  const [profile, setProfile] = useState(INITIAL_PROFILE);
  const [showProfileCard, setShowProfileCard] = useState(false);
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploadError, setUploadError] = useState("");
  const [uploadVideoFiles, setUploadVideoFiles] = useState([]);
  const [uploadVideoError, setUploadVideoError] = useState("");
  const [uploadDocFiles, setUploadDocFiles] = useState([]);
  const [uploadDocError, setUploadDocError] = useState("");
  const [docUploading, setDocUploading] = useState(false);
  const [aadhaarFront, setAadhaarFront] = useState(null);
  const [aadhaarBack, setAadhaarBack] = useState(null);
  const [aadhaarError, setAadhaarError] = useState("");
  const [aadhaarFrontUploadId, setAadhaarFrontUploadId] = useState(null);
  const [aadhaarBackUploadId, setAadhaarBackUploadId] = useState(null);
  const [voterFront, setVoterFront] = useState(null);
  const [voterBack, setVoterBack] = useState(null);
  const [voterError, setVoterError] = useState("");
  const [voterFrontUploadId, setVoterFrontUploadId] = useState(null);
  const [voterBackUploadId, setVoterBackUploadId] = useState(null);
  const [panFront, setPanFront] = useState(null);
  const [panBack, setPanBack] = useState(null);
  const [panError, setPanError] = useState("");
  const [panFrontUploadId, setPanFrontUploadId] = useState(null);
  const [panBackUploadId, setPanBackUploadId] = useState(null);
  const [aadhaarUploaded, setAadhaarUploaded] = useState(false);
  const [voterUploaded, setVoterUploaded] = useState(false);
  const [panUploaded, setPanUploaded] = useState(false);
  const [docsBundleUploaded, setDocsBundleUploaded] = useState(false);
  const resetDocumentsState = useCallback(() => {
    revokeEntry(aadhaarFront);
    revokeEntry(aadhaarBack);
    revokeEntry(voterFront);
    revokeEntry(voterBack);
    revokeEntry(panFront);
    revokeEntry(panBack);
    setAadhaarFront(null);
    setAadhaarBack(null);
    setVoterFront(null);
    setVoterBack(null);
    setPanFront(null);
    setPanBack(null);
    setAadhaarError("");
    setVoterError("");
    setPanError("");
    setAadhaarUploaded(false);
    setVoterUploaded(false);
    setPanUploaded(false);
    setAadhaarFrontUploadId(null);
    setAadhaarBackUploadId(null);
    setVoterFrontUploadId(null);
    setVoterBackUploadId(null);
    setPanFrontUploadId(null);
    setPanBackUploadId(null);
    setDocsBundleUploaded(false);
    uploadDocFiles.forEach((item) => revokeEntry(item));
    setUploadDocFiles([]);
    setUploadDocError("");
    setDocUploading(false);
    setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
  }, [
    aadhaarBack,
    aadhaarFront,
    panBack,
    panFront,
    uploadDocFiles,
    voterBack,
    voterFront,
  ]);
  const updateDocsStatus = useCallback(
    (next = {}) => {
      const a =
        "aadhaarUploaded" in next ? next.aadhaarUploaded : aadhaarUploaded;
      const v = "voterUploaded" in next ? next.voterUploaded : voterUploaded;
      const p = "panUploaded" in next ? next.panUploaded : panUploaded;
      const bundle =
        "docsBundleUploaded" in next
          ? next.docsBundleUploaded
          : docsBundleUploaded;
      // Show "Uploaded" only when bulk docs are uploaded OR all three cards are uploaded
      const status = bundle || (a && v && p) ? "Uploaded" : "Pending";
      setUploadStatus((prev) => ({ ...prev, docs: status }));
    },
    [aadhaarUploaded, docsBundleUploaded, panUploaded, voterUploaded],
  );
  const [auditionFiles, setAuditionFiles] = useState([]);
  const [auditionError, setAuditionError] = useState("");
  const [bankForm, setBankForm] = useState(INITIAL_BANK_FORM);
  const [bankFileError, setBankFileError] = useState("");
  const [openFaqSection, setOpenFaqSection] = useState(null);
  const [openFaqQuestions, setOpenFaqQuestions] = useState(() => new Set());
  const [uploadStatus, setUploadStatus] = useState(() => ({
    ...INITIAL_UPLOAD_STATUS,
  }));
  const [avatarUrl, setAvatarUrl] = useState("");
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);
  const [videoUploading, setVideoUploading] = useState(false);
  const avatarInputRef = useRef(null);
  const otpCodeValue = otpCode.join("");

  const formatSentence = useCallback((value, fallback) => {
    const trimmed = value?.trim();
    if (!trimmed) return fallback;
    return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  }, []);

  const displayName = formatSentence(profile.name, "Demo Account");
  const displayBio = profile.bio || "";
  const displayHobbies = profile.hobbies || "";
  const currentHostDisplayId = getHostDisplayId({
    username: authUser?.username || profile.username,
    phone: authUser?.phone || profile.phone || credentials.phone,
  });
  const isProfileComplete = [
    "image",
    "video",
    "docs",
    "audition",
    "bank",
  ].every(
    (key) =>
      String(uploadStatus[key] || "")
        .trim()
        .toLowerCase() === "uploaded",
  );

  const renderDocLink = (entry, key, onDelete) =>
    entry ? (
      <div
        key={key}
        style={{ display: "flex", gap: "10px", alignItems: "center" }}
      >
        <button
          type="button"
          className="upload-file upload-file-inline"
          onClick={() =>
            window.open(entry.url, "_blank", "noopener,noreferrer")
          }
        >
          <span className="upload-file-icon" aria-hidden="true" />
          <span className="upload-file-name">{entry.file.name}</span>
        </button>
        {onDelete ? (
          <button
            type="button"
            className="upload-file upload-file-inline"
            onClick={onDelete}
          >
            Delete
          </button>
        ) : null}
      </div>
    ) : null;

  const navigateTo = useCallback((page, options = {}) => {
    const { push = true } = options;
    setCurrentPage(page);
    const state = { page };
    const path = getPathForPage(page);
    if (push) {
      window.history.pushState(state, "", path);
    } else {
      window.history.replaceState(state, "", path);
    }
  }, []);

  const navigateRoot = useCallback((path) => {
    window.dispatchEvent(
      new CustomEvent(ROOT_NAVIGATE_EVENT, {
        detail: { path },
      }),
    );
  }, []);

  const syncHostUserState = useCallback((user) => {
    if (!user) {
      return;
    }

    const nextName = `${user.firstName || ""} ${user.lastName || ""}`.trim();
    const nextProfile = {
      name: nextName || "",
      bio: user.bio ?? "",
      hobbies: user.hobbies ?? "",
      username: user.username || buildHostIdFromPhone(user.phone),
      phone: user.phone ?? "",
    };

    setAuthUser(user);
    setProfile((prev) => ({
      ...prev,
      ...nextProfile,
    }));
    setAvatarUrl(user.avatar || "");
    setUploadStatus({
      ...INITIAL_UPLOAD_STATUS,
      ...(user.uploadStatus || {}),
    });

    try {
      window.localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(nextProfile),
      );
    } catch {}
  }, []);

  const applyHostAuthSession = useCallback(
    (data, options = {}) => {
      const { nextPage = "Homepage", push = true } = options;
      resetDocumentsState();
      clearHostOtpSession();
      setHostOtpSession(null);
      setOtpCode(createEmptyHostOtp());
      setOtpError("");
      setOtpMessage("");
      setLoginError("");
      setLoginMessage("");
      setOtpSecondsLeft(HOST_OTP_RESEND_SECONDS);
      setToken(data.token);
      if (data.user) {
        syncHostUserState(data.user);
      }

      if (nextPage) {
        navigateTo(nextPage, { push });
      }
    },
    [navigateTo, resetDocumentsState, syncHostUserState],
  );

  const logoutHost = useCallback(
    async ({ push = true } = {}) => {
      try {
        await authAPI.logout();
      } catch {}

      resetDocumentsState();
      clearHostOtpSession();
      setHostOtpSession(null);
      setOtpCode(createEmptyHostOtp());
      setOtpError("");
      setOtpMessage("");
      setLoginMessage("");
      setForgotPasswordError("");
      setForgotPasswordMessage("");
      setForgotPasswordForm(INITIAL_FORGOT_PASSWORD_FORM);
      setOtpSecondsLeft(HOST_OTP_RESEND_SECONDS);
      setToken(null);
      setAuthUser(null);
      setProfile(INITIAL_PROFILE);
      setAvatarUrl("");
      setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
      setShowProfileCard(false);
      try {
        window.localStorage.removeItem(PROFILE_STORAGE_KEY);
      } catch {}
      navigateTo("Log_in_page", { push });
    },
    [navigateTo, resetDocumentsState],
  );

  const onLogoClick = useCallback(() => {
    if (LOGO_NAV_DISABLED_PAGES.has(currentPage)) {
      return;
    }
    navigateTo("Homepage");
  }, [currentPage, navigateTo]);

  const onAvatarClick = useCallback(() => {
    if (currentPage === "Account_page") {
      setShowProfileCard((prev) => !prev);
      return;
    }
    navigateTo("Account_page");
  }, [currentPage, navigateTo]);

  const onGiftCardClick = useCallback(() => {
    navigateTo("Gift_page");
  }, [navigateTo]);

  const onFaqSectionToggle = useCallback((sectionTitle) => {
    setOpenFaqSection((prev) => (prev === sectionTitle ? null : sectionTitle));
    setOpenFaqQuestions(new Set());
  }, []);

  const onFaqQuestionToggle = useCallback((questionId) => {
    setOpenFaqQuestions((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) {
        next.delete(questionId);
      } else {
        next.add(questionId);
      }
      return next;
    });
  }, []);

  const renderBottomNav = (activePage = currentPage) => {
    const isHomePage = activePage === "Homepage";
    const isWalletPage = activePage === "Wallet";
    const isAccountPage = activePage === "Account_page";

    return (
      <nav className="home-nav home-nav-bottom" aria-label="Primary navigation">
        <button
          type="button"
          className={`home-link${isHomePage ? " home-link-active" : ""}`}
          onClick={() => navigateTo("Homepage")}
          disabled={isHomePage}
          aria-current={isHomePage ? "page" : undefined}
        >
          <span className="home-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                fill="currentColor"
                d="M12 3l9 7h-3v10h-5v-6H11v6H6V10H3l9-7z"
              />
            </svg>
          </span>
          <span className="home-label">Home</span>
        </button>
        <button
          type="button"
          className={`home-link${isWalletPage ? " home-link-active" : ""}`}
          onClick={() => navigateTo("Wallet")}
          disabled={isWalletPage}
          aria-current={isWalletPage ? "page" : undefined}
        >
          <span className="home-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                fill="currentColor"
                d="M4 7h14a3 3 0 0 1 3 3v1h-5a3 3 0 0 0 0 6h5v1a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3zm12 6a1 1 0 0 0 0 2h4v-2h-4z"
              />
            </svg>
          </span>
          <span className="home-label">Wallet</span>
        </button>
        <button
          type="button"
          className={`home-link${isAccountPage ? " home-link-active" : ""}`}
          onClick={() => navigateTo("Account_page")}
          disabled={isAccountPage}
          aria-current={isAccountPage ? "page" : undefined}
        >
          <span className="home-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                fill="currentColor"
                d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4zm0 2c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4z"
              />
            </svg>
          </span>
          <span className="home-label">Account</span>
        </button>
      </nav>
    );
  };

  useEffect(() => {
    const initialPage = getPageForPath(window.location.pathname);
    setCurrentPage(initialPage);
    window.history.replaceState(
      { page: initialPage },
      "",
      getPathForPage(initialPage),
    );
    const onPopState = (event) => {
      const nextPage =
        event.state?.page ?? getPageForPath(window.location.pathname);
      setCurrentPage(nextPage);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (currentPage === "Log_in_page") {
      try {
        const blockedMessage = localStorage.getItem("hottalk_blocked_message");
        if (blockedMessage) {
          setLoginError(blockedMessage);
          localStorage.removeItem("hottalk_blocked_message");
        }
      } catch {}
    }

    if (currentPage !== "Loading_page") {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setDotStep((prev) => (prev + 1) % DOT_STEPS.length);
    }, DOT_TICK_MS);

    return () => window.clearInterval(interval);
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== "Otp_verification_page") {
      return;
    }

    if (!hostOtpSession?.otpSessionId) {
      navigateTo("Log_in_page", { push: false });
    }
  }, [currentPage, hostOtpSession?.otpSessionId, navigateTo]);

  useEffect(() => {
    if (currentPage !== "Otp_verification_page") {
      return undefined;
    }

    const frameId = window.requestAnimationFrame(() => {
      otpInputRefs.current[0]?.focus();
      otpInputRefs.current[0]?.select();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [currentPage, hostOtpSession?.otpSessionId]);

  useEffect(() => {
    setOtpSecondsLeft(getHostOtpSecondsLeft(hostOtpSession?.resendAvailableAt));
  }, [hostOtpSession?.resendAvailableAt]);

  useEffect(() => {
    if (currentPage !== "Otp_verification_page" || otpSecondsLeft <= 0) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setOtpSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => window.clearInterval(timer);
  }, [currentPage, otpSecondsLeft]);

  useEffect(() => {
    if (currentPage !== "Loading_page") {
      return undefined;
    }

    // Check for Google OAuth token in URL
    const urlParams = new URLSearchParams(window.location.search);
    const tokenFromUrl = urlParams.get("token");
    const storedToken =
      tokenFromUrl || window.localStorage.getItem("hottalk_token");
    if (storedToken) {
      if (tokenFromUrl) {
        setToken(tokenFromUrl);
      }
      window.history.replaceState({}, "", window.location.pathname);

      authAPI
        .getMe()
        .then((data) => {
          if (data.success && data.user) {
            applyHostAuthSession(
              {
                token: storedToken,
                user: data.user,
              },
              {
                nextPage: "Homepage",
                push: false,
              },
            );
          } else {
            setToken(null);
            try {
              window.localStorage.removeItem(PROFILE_STORAGE_KEY);
            } catch {}
            navigateTo("Log_in_page", { push: false });
          }
        })
        .catch(() => {
          setToken(null);
          try {
            window.localStorage.removeItem(PROFILE_STORAGE_KEY);
          } catch {}
          navigateTo("Log_in_page", { push: false });
        });
      return undefined;
    }

    // `/host` should always continue to login unless it is a fresh OAuth callback.
    setToken(null);
    setAuthUser(null);
    setProfile(INITIAL_PROFILE);
    setAvatarUrl("");
    setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
    try {
      window.localStorage.removeItem(PROFILE_STORAGE_KEY);
    } catch {}
    authAPI.logout().catch(() => {});

    const timer = window.setTimeout(() => {
      navigateTo("Log_in_page", { push: false });
    }, LOADING_PAGE_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [applyHostAuthSession, currentPage, navigateTo]);

  useEffect(() => {
    if (currentPage === "Loading_page" || authUser) {
      return undefined;
    }

    const savedToken = window.localStorage.getItem("hottalk_token");

    if (!savedToken) {
      if (HOST_AUTH_REQUIRED_PAGES.has(currentPage)) {
        setProfile(INITIAL_PROFILE);
        setAvatarUrl("");
        setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
        try {
          window.localStorage.removeItem(PROFILE_STORAGE_KEY);
        } catch {}
        navigateTo("Log_in_page", { push: false });
      }
      return undefined;
    }

    let isCancelled = false;

    authAPI
      .getMe()
      .then((data) => {
        if (isCancelled) {
          return;
        }

        if (data.success && data.user) {
          applyHostAuthSession(
            {
              token: savedToken,
              user: data.user,
            },
            {
              nextPage: HOST_AUTH_ENTRY_PAGES.has(currentPage)
                ? "Homepage"
                : currentPage,
              push: false,
            },
          );
          return;
        }

        throw new Error("Unable to restore host session.");
      })
      .catch((error) => {
        if (isCancelled) {
          return;
        }

        console.error("Failed to restore host session:", error);
        setToken(null);
        setAuthUser(null);
        setProfile(INITIAL_PROFILE);
        setAvatarUrl("");
        setUploadStatus({ ...INITIAL_UPLOAD_STATUS });
        try {
          window.localStorage.removeItem(PROFILE_STORAGE_KEY);
        } catch {}

        if (HOST_AUTH_REQUIRED_PAGES.has(currentPage)) {
          navigateTo("Log_in_page", { push: false });
        }
      });

    return () => {
      isCancelled = true;
    };
  }, [applyHostAuthSession, authUser, currentPage, navigateTo]);

  useEffect(() => {
    if (!authUser || !isHostPresenceEnabledPage(currentPage)) {
      return undefined;
    }

    const syncPresence = () => {
      authAPI.heartbeatPresence().catch(() => {});
    };

    syncPresence();

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncPresence();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [authUser, currentPage]);

  useEffect(() => {
    let isMounted = true;

    const requestWithTimeout = async (requestFn) =>
      Promise.race([
        requestFn(),
        new Promise((_, reject) => {
          window.setTimeout(
            () => reject(new Error("Users fetch timeout")),
            HOME_USERS_FETCH_TIMEOUT_MS,
          );
        }),
      ]);

    const loadUsers = async () => {
      const cachedUsers = readCachedHomeUsers();

      if (isMounted && cachedUsers.length > 0) {
        setUsers(cachedUsers);
      }

      if (isMounted) {
        setIsLoadingUsers(cachedUsers.length === 0);
      }

      try {
        let data = null;

        try {
          data = await requestWithTimeout(() => userManagementAPI.getAllUsers());
        } catch (primaryError) {
          console.warn("Primary home users fetch failed, falling back.", primaryError);
          data = await requestWithTimeout(() => profileAPI.getAllUsers());
        }

        if (!isMounted || !data?.success) {
          return;
        }

        const nextUsers = normalizeHomeUsers(data.users);
        if (nextUsers.length > 0) {
          setUsers(nextUsers);
          persistCachedHomeUsers(nextUsers);
          setIsLoadingUsers(false);
          return;
        }

        if (cachedUsers.length > 0) {
          setUsers(cachedUsers);
          setIsLoadingUsers(false);
          return;
        }

        setUsers([]);
        setIsLoadingUsers(false);
      } catch (err) {
        if (!isMounted) {
          return;
        }

        if (cachedUsers.length > 0) {
          setUsers(cachedUsers);
          setIsLoadingUsers(false);
          return;
        }

        console.error("Failed to load users", err);
        setUsers([]);
        setIsLoadingUsers(false);
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        loadUsers();
      }
    };

    loadUsers();
    const intervalId = window.setInterval(loadUsers, HOME_USERS_REFRESH_INTERVAL_MS);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  useEffect(() => {
    const savedProfile = window.localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!savedProfile) {
      return undefined;
    }
    try {
      const parsed = JSON.parse(savedProfile);
      setProfile((prev) => ({ ...prev, ...parsed }));
    } catch (error) {
      console.warn("Failed to parse saved profile", error);
    }
    return undefined;
  }, []);

  useEffect(() => {
    if (currentPage !== "Account_page") {
      setShowProfileCard(false);
    }
    if (currentPage === "Bank_details_page") {
      bankAPI
        .get()
        .then((data) => {
          if (data.success && data.bank) {
            setBankForm((prev) => ({
              ...prev,
              holderName: data.bank.holderName || "",
              bankName: data.bank.bankName || "",
              accountNumber: data.bank.accountNumber || "",
              ifsc: data.bank.ifsc || "",
              accountType: data.bank.accountType || "",
            }));
          }
        })
        .catch((err) => console.error("Failed to load bank details", err));
    }
  }, [currentPage]);

  useEffect(() => {
    walletAPI
      .get()
      .then((data) => {
        const balanceValue = data?.wallet?.balance ?? data?.balance;
        if (data?.success && typeof balanceValue === "number") {
          setWalletBalance(balanceValue);
        } else if (balanceValue != null) {
          const parsed = Number(balanceValue);
          if (Number.isFinite(parsed)) setWalletBalance(parsed);
        }
      })
      .catch((err) => {
        console.error("Failed to load wallet balance", err);
      });
  }, []);

  useEffect(() => {
    if (currentPage !== "Withdraw_status_page") {
      return undefined;
    }
    const timer = window.setTimeout(() => {
      navigateTo("Homepage", { push: false });
    }, WITHDRAW_STATUS_DURATION_MS);
    return () => window.clearTimeout(timer);
  }, [currentPage, navigateTo]);

  useEffect(() => {
    if (currentPage !== "ChatBot") {
      return;
    }

    const container = chatbotBodyRef.current;
    if (!container) {
      return;
    }

    window.requestAnimationFrame(() => {
      container.scrollTo({
        top: container.scrollHeight,
        behavior: "smooth",
      });
    });
  }, [visibleChatMessages, currentPage]);

  const onInputChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
    }));
    setLoginError("");
    setLoginMessage("");
  };

  const onAgreementChange = (event) => {
    const { name, checked } = event.target;
    setAgreements((prev) => ({ ...prev, [name]: checked }));
  };

  const returnToHostLogin = useCallback(() => {
    clearHostOtpSession();
    setHostOtpSession(null);
    setOtpCode(createEmptyHostOtp());
    setOtpError("");
    setOtpMessage("");
    setForgotPasswordError("");
    setForgotPasswordMessage("");
    setForgotPasswordForm(INITIAL_FORGOT_PASSWORD_FORM);
    setOtpSecondsLeft(HOST_OTP_RESEND_SECONDS);
    navigateTo("Log_in_page");
  }, [navigateTo]);

  const onForgotPasswordInputChange = (event) => {
    const { name, value } = event.target;
    setForgotPasswordForm((prev) => ({
      ...prev,
      [name]: name === "phone" ? value.replace(/\D/g, "").slice(0, 10) : value,
    }));
    setForgotPasswordError("");
    setForgotPasswordMessage("");
  };

  const onOtpDigitChange = useCallback((index, event) => {
    const digits = event.target.value.replace(/\D/g, "");

    setOtpError("");

    if (!digits) {
      setOtpCode((prev) => {
        const next = [...prev];
        next[index] = "";
        return next;
      });
      return;
    }

    setOtpCode((prev) => {
      const next = [...prev];
      let cursor = index;

      for (const digit of digits) {
        if (cursor >= HOST_OTP_LENGTH) {
          break;
        }
        next[cursor] = digit;
        cursor += 1;
      }

      return next;
    });

    const nextFocusIndex = Math.min(index + digits.length, HOST_OTP_LENGTH - 1);
    window.requestAnimationFrame(() => {
      otpInputRefs.current[nextFocusIndex]?.focus();
      otpInputRefs.current[nextFocusIndex]?.select();
    });
  }, []);

  const onOtpDigitKeyDown = useCallback(
    (index, event) => {
      if (event.key === "Backspace") {
        event.preventDefault();
        setOtpError("");

        if (otpCode[index]) {
          setOtpCode((prev) => {
            const next = [...prev];
            next[index] = "";
            return next;
          });
          return;
        }

        if (index > 0) {
          setOtpCode((prev) => {
            const next = [...prev];
            next[index - 1] = "";
            return next;
          });

          window.requestAnimationFrame(() => {
            otpInputRefs.current[index - 1]?.focus();
            otpInputRefs.current[index - 1]?.select();
          });
        }

        return;
      }

      if (event.key === "Delete") {
        event.preventDefault();
        setOtpError("");
        setOtpCode((prev) => {
          const next = [...prev];
          next[index] = "";
          return next;
        });
        return;
      }

      if (event.key === "ArrowLeft" && index > 0) {
        event.preventDefault();
        otpInputRefs.current[index - 1]?.focus();
        otpInputRefs.current[index - 1]?.select();
        return;
      }

      if (event.key === "ArrowRight" && index < HOST_OTP_LENGTH - 1) {
        event.preventDefault();
        otpInputRefs.current[index + 1]?.focus();
        otpInputRefs.current[index + 1]?.select();
      }
    },
    [otpCode],
  );

  const onOtpPaste = useCallback((event) => {
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, HOST_OTP_LENGTH);

    if (!pastedDigits) {
      return;
    }

    event.preventDefault();
    setOtpError("");

    const nextOtp = createEmptyHostOtp();
    pastedDigits.split("").forEach((digit, index) => {
      nextOtp[index] = digit;
    });

    setOtpCode(nextOtp);

    window.requestAnimationFrame(() => {
      const focusIndex = Math.min(pastedDigits.length, HOST_OTP_LENGTH - 1);
      otpInputRefs.current[focusIndex]?.focus();
      otpInputRefs.current[focusIndex]?.select();
    });
  }, []);

  const onResendHostOtp = useCallback(async () => {
    if (!hostOtpSession?.otpSessionId || isResendingOtp) {
      return;
    }

    setOtpError("");
    setOtpMessage("");
    setIsResendingOtp(true);

    try {
      const response = await authAPI.sendOtp(hostOtpSession.otpSessionId);
      const nextOtpSession = storeHostOtpSession({
        ...hostOtpSession,
        ...response,
      });

      setHostOtpSession(nextOtpSession);
      setOtpCode(createEmptyHostOtp());
      setOtpSecondsLeft(getHostOtpSecondsLeft(response.resendAvailableAt));
      setOtpMessage(response.message || "OTP sent successfully.");
    } catch (error) {
      setOtpError(error.message || "Could not resend OTP.");
    } finally {
      setIsResendingOtp(false);
    }
  }, [hostOtpSession, isResendingOtp]);

  const onVerifyHostOtp = useCallback(
    async (event) => {
      event.preventDefault();

      if (!hostOtpSession?.otpSessionId || isVerifyingOtp) {
        return;
      }

      if (otpCodeValue.length !== HOST_OTP_LENGTH) {
        setOtpError("OTP must be 6 digits.");
        return;
      }

      setOtpError("");
      setOtpMessage("");
      setIsVerifyingOtp(true);

      try {
        if (hostOtpSession?.purpose === "password_reset") {
          const response = await authAPI.verifyForgotPasswordOtp(
            hostOtpSession.otpSessionId,
            otpCodeValue,
          );

          clearHostOtpSession();
          setHostOtpSession(null);
          setOtpCode(createEmptyHostOtp());
          setOtpMessage("");
          setOtpError("");
          setCredentials({
            phone: hostOtpSession.phone || credentials.phone,
            password: "",
          });
          setForgotPasswordForm(INITIAL_FORGOT_PASSWORD_FORM);
          setForgotPasswordError("");
          setForgotPasswordMessage("");
          setLoginError("");
          setLoginMessage(
            response.message ||
              "Password updated successfully. Please login with your new password.",
          );
          navigateTo("Log_in_page");
          return;
        }

        const response = await authAPI.verifyOtp(
          hostOtpSession.otpSessionId,
          otpCodeValue,
        );
        applyHostAuthSession(response);
      } catch (error) {
        setOtpError(error.message || "Could not verify OTP.");
      } finally {
        setIsVerifyingOtp(false);
      }
    },
    [
      applyHostAuthSession,
      credentials.phone,
      hostOtpSession?.otpSessionId,
      hostOtpSession?.phone,
      hostOtpSession?.purpose,
      isVerifyingOtp,
      navigateTo,
      otpCodeValue,
    ],
  );

  const onForgotPasswordSubmit = useCallback(
    async (event) => {
      event.preventDefault();

      if (isSubmittingForgotPassword) {
        return;
      }

      if (forgotPasswordForm.phone.length !== 10) {
        setForgotPasswordError("Phone number must be exactly 10 digits.");
        return;
      }

      if (
        !forgotPasswordForm.newPassword ||
        !forgotPasswordForm.confirmPassword
      ) {
        setForgotPasswordError("Please fill out all fields.");
        return;
      }

      if (
        forgotPasswordForm.newPassword !== forgotPasswordForm.confirmPassword
      ) {
        setForgotPasswordError("New password and confirm password must match.");
        return;
      }

      setIsSubmittingForgotPassword(true);
      setForgotPasswordError("");
      setForgotPasswordMessage("");

      try {
        const response = await authAPI.sendForgotPasswordOtp(
          forgotPasswordForm.phone,
          forgotPasswordForm.newPassword,
          forgotPasswordForm.confirmPassword,
        );
        const nextOtpSession = storeHostOtpSession({
          ...response,
          phone: forgotPasswordForm.phone,
        });

        setHostOtpSession(nextOtpSession);
        setOtpCode(createEmptyHostOtp());
        setOtpError("");
        setOtpMessage(response.message || "OTP sent successfully.");
        setOtpSecondsLeft(
          getHostOtpSecondsLeft(nextOtpSession?.resendAvailableAt),
        );
        navigateTo("Otp_verification_page");
      } catch (error) {
        setForgotPasswordError(error.message || "Could not send OTP.");
      } finally {
        setIsSubmittingForgotPassword(false);
      }
    },
    [forgotPasswordForm, isSubmittingForgotPassword, navigateTo],
  );

  const onSignupInputChange = (event) => {
    const { name, value } = event.target;
    if (name === "phone") {
      // Allow only digits and cap at 10 characters
      const digits = value.replace(/\D/g, "").slice(0, 10);
      setSignupForm((prev) => ({ ...prev, phone: digits }));
    } else {
      setSignupForm((prev) => ({ ...prev, [name]: value }));
    }
    setSignupError("");
  };

  const onSignupGenderChange = (event) => {
    setSignupForm((prev) => ({ ...prev, gender: event.target.value }));
    setSignupError("");
  };

  const onProfileChange = (event) => {
    const { name, value } = event.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const onProfileSave = useCallback(() => {
    try {
      window.localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch (error) {
      console.warn("Unable to persist profile to localStorage", error);
    }
    // Also save to backend if logged in
    const token = localStorage.getItem("hottalk_token");
    if (token) {
      const nameParts = (profile.name || "").trim().split(/\s+/);
      const firstName = nameParts[0] || "";
      const lastName = nameParts.slice(1).join(" ") || "";
      profileAPI
        .update({
          firstName,
          lastName,
          bio: profile.bio,
          hobbies: profile.hobbies,
        })
        .catch(() => {});
    }
    navigateTo("Account_page");
  }, [navigateTo, profile]);

  const onAvatarFileChange = useCallback((event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    // Only allow images
    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }
    // Max 5MB
    if (file.size > 5 * 1024 * 1024) {
      alert("Image must be smaller than 5MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUri = e.target.result;
      setAvatarUrl(dataUri); // Show preview immediately
      setAvatarUploading(true);
      try {
        const result = await profileAPI.uploadAvatar(dataUri);
        if (result.success && result.avatar) {
          setAvatarUrl(result.avatar);
        }
      } catch (err) {
        console.error("Avatar upload failed:", err);
        alert("Failed to upload profile photo. Please try again.");
      } finally {
        setAvatarUploading(false);
      }
    };
    reader.readAsDataURL(file);
    // Reset file input
    event.target.value = "";
  }, []);

  const getBotReply = (text) => {
    const normalized = text.trim().toLowerCase();
    if (!normalized) return "Please type a question.";
    if (normalized.includes("hello") || normalized.includes("hi")) {
      return "Hi! Ask me about accounts, wallets, or how to use the app.";
    }
    if (normalized.includes("account")) {
      return "You can manage your account details from the Account tab in the home screen.";
    }
    if (normalized.includes("wallet") || normalized.includes("payment")) {
      return "Wallet balance and transactions are available under Wallet. Let me know if you need help.";
    }
    if (normalized.includes("password") || normalized.includes("login")) {
      return "Use the Login page to sign in. If you forgot your password, choose 'Forget Password?'";
    }
    if (normalized.includes("signup") || normalized.includes("register")) {
      return "Use the Sign Up page to create your account. Fill in your details and submit the form.";
    }
    if (normalized.includes("contact") || normalized.includes("support")) {
      return "You can reach support via the Help section or by contacting the admin.";
    }
    return "Thanks! I’m here to help with app usage, accounts, and wallet questions.";
  };

  const onChatSubmit = (event) => {
    event.preventDefault();
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
      createdAt: Date.now(),
    };
    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");
  };

  const onWithdraw = async () => {
    const amountValue = Number.parseFloat(walletAmount);
    if (!Number.isFinite(amountValue) || amountValue <= 0) {
      setWalletMessageType("error");
      setWalletMessage("Please enter a valid amount.");
      return;
    }
    if (amountValue > walletBalance) {
      setWalletMessageType("error");
      setWalletMessage("Amount exceeds wallet balance.");
      return;
    }
    if (!walletUpi.includes("@") || walletUpi.trim().length < 5) {
      setWalletMessageType("error");
      setWalletMessage("Please enter a valid UPI ID.");
      return;
    }
    if (pendingWithdrawRequest) {
      setWalletMessageType("error");
      setWalletMessage(
        "A withdraw request is already pending with the agency.",
      );
      return;
    }

    const trimmedUpi = walletUpi.trim();

    try {
      const result = await walletAPI.withdraw(amountValue, trimmedUpi);
      if (result?.success && typeof result.newBalance === "number") {
        setWalletBalance(result.newBalance);
      }
      setWalletMessage("");
      setWalletMessageType("success");
      setLastWithdrawUpi(trimmedUpi);
      setLastWithdrawAmount(walletAmount);
      setPendingWithdrawRequest({
        amount: amountValue,
        upiId: trimmedUpi,
        createdAt: Date.now(),
      });
      setWalletAmount("");
      setWalletUpi("");
      navigateTo("Withdraw_status_page");
    } catch (err) {
      setWalletMessageType("error");
      setWalletMessage(err.message || "Withdraw failed.");
    }
  };

  const onUploadFilesChange = (event) => {
    const files = Array.from(event.target.files || []);
    setUploadError("");
    setUploadFiles((prev) => {
      const existing = new Set(
        prev.map((item) => `${item.file.name}-${item.file.size}`),
      );
      const nextItems = files
        .filter((file) => !existing.has(`${file.name}-${file.size}`))
        .map((file) => ({ file, url: URL.createObjectURL(file) }));
      return [...prev, ...nextItems];
    });
    event.target.value = "";
  };

  const onUploadSubmit = async () => {
    if (uploadFiles.length < MIN_UPLOAD_COUNT) {
      setUploadError("Please select at least 1 image.");
      return;
    }
    const tooLarge = uploadFiles.find(
      (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
    );
    if (tooLarge) {
      setUploadError("Each image must be 25MB or smaller.");
      return;
    }
    setUploadError("");
    setImageUploading(true);
    try {
      const files = uploadFiles.map((item) => item.file);
      await uploadAPI.upload("image", files);
      uploadFiles.forEach((item) => URL.revokeObjectURL(item.url));
      setUploadFiles([]);
      setUploadStatus((prev) => ({ ...prev, image: "Uploaded" }));
      navigateTo("Account_page");
    } catch (err) {
      console.error("Image upload failed:", err);
      setUploadError(
        err.message || "Failed to upload images. Please try again.",
      );
    } finally {
      setImageUploading(false);
    }
  };

  const onPreviewFile = (item) => {
    window.open(item.url, "_blank", "noopener,noreferrer");
  };

  const onUploadVideosChange = (event) => {
    const files = Array.from(event.target.files || []);
    setUploadVideoError("");
    setUploadVideoFiles((prev) => {
      const existing = new Set(
        prev.map((item) => `${item.file.name}-${item.file.size}`),
      );
      const nextItems = files
        .filter((file) => !existing.has(`${file.name}-${file.size}`))
        .map((file) => ({ file, url: URL.createObjectURL(file) }));
      return [...prev, ...nextItems];
    });
    event.target.value = "";
  };

  const onUploadVideosSubmit = async () => {
    if (!uploadVideoFiles.length) {
      setUploadVideoError("Please select a video to upload.");
      return;
    }
    const tooLarge = uploadVideoFiles.find(
      (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
    );
    if (tooLarge) {
      setUploadVideoError("Each video must be 25MB or smaller.");
      return;
    }
    setUploadVideoError("");
    setVideoUploading(true);
    try {
      const files = uploadVideoFiles.map((item) => item.file);
      await uploadAPI.upload("video", files);
      uploadVideoFiles.forEach((item) => URL.revokeObjectURL(item.url));
      setUploadVideoFiles([]);
      setUploadStatus((prev) => ({ ...prev, video: "Uploaded" }));
      navigateTo("Account_page");
    } catch (err) {
      console.error("Video upload failed:", err);
      setUploadVideoError(
        err.message || "Failed to upload videos. Please try again.",
      );
    } finally {
      setVideoUploading(false);
    }
  };

  const onPreviewVideo = (item) => {
    window.open(item.url, "_blank", "noopener,noreferrer");
  };

  const onUploadDocsChange = (event) => {
    const files = Array.from(event.target.files || []);
    setUploadDocError("");
    setUploadDocFiles((prev) => {
      const existing = new Set(
        prev.map((item) => `${item.file.name}-${item.file.size}`),
      );
      const nextItems = files
        .filter((file) => !existing.has(`${file.name}-${file.size}`))
        .map((file) => ({ file, url: URL.createObjectURL(file) }));
      return [...prev, ...nextItems];
    });
    event.target.value = "";
  };

  const onUploadDocsSubmit = async () => {
    const uploadedCardCount = [
      aadhaarUploaded,
      voterUploaded,
      panUploaded,
    ].filter(Boolean).length;
    const totalDocumentCount = uploadDocFiles.length + uploadedCardCount;

    if (totalDocumentCount < MIN_DOC_COUNT) {
      setUploadDocError(`Please upload at least ${MIN_DOC_COUNT} documents.`);
      return;
    }
    const tooLarge = uploadDocFiles.find(
      (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
    );
    if (tooLarge) {
      setUploadDocError("Each document must be 25MB or smaller.");
      return;
    }
    setUploadDocError("");
    setDocUploading(true);

    try {
      const files = uploadDocFiles.map((item) => item.file);

      if (files.length) {
        await uploadAPI.upload("document", files);
      } else {
        profileAPI.updateUploadStatus("docs", "Uploaded").catch(() => {});
      }

      uploadDocFiles.forEach((item) => revokeEntry(item));
      setUploadDocFiles([]);
      setDocsBundleUploaded(true);
      setUploadStatus((prev) => ({ ...prev, docs: "Uploaded" }));
      updateDocsStatus({ docsBundleUploaded: true });
      navigateTo("Account_page");
    } catch (err) {
      console.error("Document upload failed:", err);
      setUploadDocError(
        err.message || "Failed to upload documents. Please try again.",
      );
    } finally {
      setDocUploading(false);
    }
  };

  const onPreviewDoc = (item) => {
    window.open(item.url, "_blank", "noopener,noreferrer");
  };

  const onAadhaarFrontChange = (event) => {
    if (aadhaarUploaded) return;
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setAadhaarError("Each image must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    setAadhaarError("");
    revokeEntry(aadhaarFront);
    setAadhaarFront(file ? toFileEntry(file) : null);
  };

  const onAadhaarBackChange = (event) => {
    if (aadhaarUploaded) return;
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setAadhaarError("Each image must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    setAadhaarError("");
    revokeEntry(aadhaarBack);
    setAadhaarBack(file ? toFileEntry(file) : null);
  };

  const onAadhaarSubmit = async () => {
    if (aadhaarUploaded) return;
    if (!aadhaarFront || !aadhaarBack) {
      setAadhaarError("Please upload both front and back images.");
      return;
    }
    setAadhaarError("");
    try {
      const frontRes = await uploadAPI.upload("aadhaar_front", [
        aadhaarFront.file,
      ]);
      const backRes = await uploadAPI.upload("aadhaar_back", [
        aadhaarBack.file,
      ]);
      setAadhaarFrontUploadId(frontRes?.uploads?.[0]?._id || null);
      setAadhaarBackUploadId(backRes?.uploads?.[0]?._id || null);
      setAadhaarUploaded(true);
      updateDocsStatus({ aadhaarUploaded: true });
      navigateTo("Upload_Document_page");
    } catch (err) {
      console.error("Aadhaar upload failed:", err);
      setAadhaarError(err.message || "Failed to upload Aadhaar images.");
    }
  };

  const onVoterFrontChange = (event) => {
    if (voterUploaded) return;
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setVoterError("Each image must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    setVoterError("");
    revokeEntry(voterFront);
    setVoterFront(file ? toFileEntry(file) : null);
  };

  const onVoterBackChange = (event) => {
    if (voterUploaded) return;
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setVoterError("Each image must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    setVoterError("");
    revokeEntry(voterBack);
    setVoterBack(file ? toFileEntry(file) : null);
  };

  const onVoterSubmit = async () => {
    if (voterUploaded) return;
    if (!voterFront || !voterBack) {
      setVoterError("Please upload both front and back images.");
      return;
    }
    setVoterError("");
    try {
      const frontRes = await uploadAPI.upload("voter_front", [voterFront.file]);
      const backRes = await uploadAPI.upload("voter_back", [voterBack.file]);
      setVoterFrontUploadId(frontRes?.uploads?.[0]?._id || null);
      setVoterBackUploadId(backRes?.uploads?.[0]?._id || null);
      setVoterUploaded(true);
      updateDocsStatus({ voterUploaded: true });
      navigateTo("Upload_Document_page");
    } catch (err) {
      console.error("Voter upload failed:", err);
      setVoterError(err.message || "Failed to upload Voter images.");
    }
  };

  const onPanFrontChange = (event) => {
    if (panUploaded) return;
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setPanError("Each image must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    setPanError("");
    revokeEntry(panFront);
    setPanFront(file ? toFileEntry(file) : null);
  };

  const onPanBackChange = (event) => {
    if (panUploaded) return;
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setPanError("Each image must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    setPanError("");
    revokeEntry(panBack);
    setPanBack(file ? toFileEntry(file) : null);
  };

  const onPanSubmit = async () => {
    if (panUploaded) return;
    if (!panFront || !panBack) {
      setPanError("Please upload both front and back images.");
      return;
    }
    setPanError("");
    try {
      const frontRes = await uploadAPI.upload("pan_front", [panFront.file]);
      const backRes = await uploadAPI.upload("pan_back", [panBack.file]);
      setPanFrontUploadId(frontRes?.uploads?.[0]?._id || null);
      setPanBackUploadId(backRes?.uploads?.[0]?._id || null);
      setPanUploaded(true);
      updateDocsStatus({ panUploaded: true });
      navigateTo("Upload_Document_page");
    } catch (err) {
      console.error("PAN upload failed:", err);
      setPanError(err.message || "Failed to upload PAN images.");
    }
  };

  const deleteUploadById = async (id) => {
    if (!id) return false;
    try {
      await uploadAPI.delete(id);
      return true;
    } catch (err) {
      console.error("Delete upload failed:", err);
      return false;
    }
  };

  const onDeleteAadhaarFront = async () => {
    const ok = await deleteUploadById(aadhaarFrontUploadId);
    if (!ok) return;
    revokeEntry(aadhaarFront);
    setAadhaarFront(null);
    setAadhaarFrontUploadId(null);
    setAadhaarUploaded(false);
    updateDocsStatus({ aadhaarUploaded: false });
  };

  const onDeleteAadhaarBack = async () => {
    const ok = await deleteUploadById(aadhaarBackUploadId);
    if (!ok) return;
    revokeEntry(aadhaarBack);
    setAadhaarBack(null);
    setAadhaarBackUploadId(null);
    setAadhaarUploaded(false);
    updateDocsStatus({ aadhaarUploaded: false });
  };

  const onDeleteVoterFront = async () => {
    const ok = await deleteUploadById(voterFrontUploadId);
    if (!ok) return;
    revokeEntry(voterFront);
    setVoterFront(null);
    setVoterFrontUploadId(null);
    setVoterUploaded(false);
    updateDocsStatus({ voterUploaded: false });
  };

  const onDeleteVoterBack = async () => {
    const ok = await deleteUploadById(voterBackUploadId);
    if (!ok) return;
    revokeEntry(voterBack);
    setVoterBack(null);
    setVoterBackUploadId(null);
    setVoterUploaded(false);
    updateDocsStatus({ voterUploaded: false });
  };

  const onDeletePanFront = async () => {
    const ok = await deleteUploadById(panFrontUploadId);
    if (!ok) return;
    revokeEntry(panFront);
    setPanFront(null);
    setPanFrontUploadId(null);
    setPanUploaded(false);
    updateDocsStatus({ panUploaded: false });
  };

  const onDeletePanBack = async () => {
    const ok = await deleteUploadById(panBackUploadId);
    if (!ok) return;
    revokeEntry(panBack);
    setPanBack(null);
    setPanBackUploadId(null);
    setPanUploaded(false);
    updateDocsStatus({ panUploaded: false });
  };

  const onAuditionChange = (event) => {
    const files = Array.from(event.target.files || []);
    setAuditionError("");
    setAuditionFiles((prev) => {
      const existing = new Set(
        prev.map((item) => `${item.file.name}-${item.file.size}`),
      );
      const nextItems = files
        .filter((file) => !existing.has(`${file.name}-${file.size}`))
        .map((file) => ({ file, url: URL.createObjectURL(file) }));
      return [...prev, ...nextItems];
    });
    event.target.value = "";
  };

  const onAuditionSubmit = async () => {
    if (!auditionFiles.length) {
      setAuditionError("Please select a video to upload.");
      return;
    }
    const tooLarge = auditionFiles.find(
      (item) => item.file.size > MAX_UPLOAD_MB * 1024 * 1024,
    );
    if (tooLarge) {
      setAuditionError("Each video must be 25MB or smaller.");
      return;
    }
    setAuditionError("");
    try {
      const files = auditionFiles.map((item) => item.file);
      await uploadAPI.upload("audition", files);
      auditionFiles.forEach((item) => URL.revokeObjectURL(item.url));
      setAuditionFiles([]);
      setUploadStatus((prev) => ({ ...prev, audition: "Uploaded" }));
      navigateTo("Account_page");
    } catch (err) {
      console.error("Audition upload failed:", err);
      setAuditionError(err.message || "Failed to upload audition video.");
    }
  };

  const onPreviewAudition = (item) => {
    window.open(item.url, "_blank", "noopener,noreferrer");
  };

  const onPreviewPassbook = () => {
    if (!bankForm.passbook) return;
    window.open(bankForm.passbook.url, "_blank", "noopener,noreferrer");
  };

  const onBankInputChange = (event) => {
    const { name, value } = event.target;
    setBankForm((prev) => ({ ...prev, [name]: value }));
  };

  const onBankFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    if (file && file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setBankFileError("File must be 25MB or smaller.");
      event.target.value = "";
      return;
    }
    if (file && file.type !== "application/pdf") {
      setBankFileError("Only PDF files are allowed.");
      event.target.value = "";
      return;
    }
    setBankFileError("");
    setBankForm((prev) => {
      revokeEntry(prev.passbook);
      return { ...prev, passbook: file ? toFileEntry(file) : null };
    });
  };

  const onSaveBankDetails = async () => {
    try {
      const { holderName, bankName, accountNumber, ifsc, accountType } =
        bankForm;
      if (!holderName || !bankName || !accountNumber || !ifsc || !accountType) {
        setBankFileError("All bank details (except passbook) are required.");
        return;
      }
      setBankFileError("");
      const res = await bankAPI.save({
        holderName,
        bankName,
        accountNumber,
        ifsc,
        accountType,
      });
      if (res.success) {
        if (bankForm.passbook?.file) {
          try {
            await uploadAPI.upload("passbook", [bankForm.passbook.file]);
          } catch (err) {
            console.error("Passbook upload failed:", err);
            setBankFileError(err.message || "Failed to upload passbook.");
            return;
          }
        }
        alert("Bank details saved successfully!");
        setUploadStatus((prev) => ({ ...prev, bank: "Uploaded" }));
        navigateTo("Account_page");
      } else {
        setBankFileError(res.message || "Failed to save bank details.");
      }
    } catch (err) {
      console.error("Failed to save bank details:", err);
      setBankFileError(err.message || "Failed to save bank details.");
    }
  };

  const isSignupFormComplete = (() => {
    const requiredFields = [
      "firstName",
      "lastName",
      "countryCode",
      "phone",
      "email",
      "dob",
      "gender",
      "agencyCode",
      "password",
      "confirmPassword",
    ];
    const hasAllFields = requiredFields.every((key) => {
      const value = signupForm[key];
      if (typeof value === "string") {
        return value.trim().length > 0;
      }
      return Boolean(value);
    });
    const passwordsMatch = signupForm.password === signupForm.confirmPassword;
    return hasAllFields && passwordsMatch && signupForm.phone.length === 10;
  })();
  const hostOtpPurpose = hostOtpSession?.purpose || "login";

  return (
    <main className={`page ${currentPage}`}>
      {currentPage === "Welcome_page" && (
        <WelcomePage
          onContinue={() => navigateRoot("/user/login")}
          onOpenUser={() => navigateRoot("/user/login")}
          onOpenPrivacyPolicy={() => navigateTo("Privacy_policy_page")}
          onOpenTermsConditions={() => navigateTo("Terms_conditions_page")}
          onOpenCommunityGuidelines={() =>
            navigateTo("Community_guidelines_page")
          }
          onOpenChildrenMinorsPolicy={() =>
            navigateTo("Children_minors_policy_page")
          }
          onOpenShippingPolicy={() => navigateTo("Shipping_policy_page")}
          onOpenUsagePolicy={() => navigateTo("Usage_policy_page")}
          onOpenContactUs={() => navigateTo("Contact_us_page")}
        />
      )}

      {currentPage === "Privacy_policy_page" && (
        <PrivacyPolicyPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Terms_conditions_page" && (
        <TermsConditionsPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Community_guidelines_page" && (
        <CommunityGuidelinesPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Children_minors_policy_page" && (
        <ChildrenMinorsPolicyPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Shipping_policy_page" && (
        <ShippingPolicyPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Usage_policy_page" && (
        <UsagePolicyPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Contact_us_page" && (
        <ContactUsPage
          onBack={() => navigateTo("Welcome_page", { push: false })}
        />
      )}

      {currentPage === "Loading_page" && (
        <section
          className="loading-screen"
          aria-live="polite"
          aria-label="Page 2 loading"
        >
          <img
            className="club-logo"
            src={loadingLogoSrc}
            alt="Biswa Bangla Social Networking Club logo"
            onError={() => setLoadingLogoSrc("/logo.png")}
            onClick={onLogoClick}
          />
          <h1 className="club-title">HOT TALK</h1>
          <p className="loading-text">
            Loading<span className="loading-dots">{DOT_STEPS[dotStep]}</span>
          </p>
          <p className="copyright">
            {FOOTER_BRAND}
            <br />
            {FOOTER_RIGHTS}
          </p>
        </section>
      )}

      {/* login page */}

      {currentPage === "Log_in_page" && (
        <section className="login-screen-wrapper" aria-label="Page 3 login">
          <div className="login-screen">
            <img
              className={`login-top-logo ${
                LOGO_NAV_DISABLED_PAGES.has(currentPage) ? "" : "clickable-logo"
              }`}
              src={loginLogoSrc}
              alt="Biswa Bangla Social Networking Club logo"
              onError={() => setLoginLogoSrc("/logo.png")}
              onClick={onLogoClick}
            />
            <h1 className="welcome-title">Welcome</h1>

            <div className="login-card">
              <h2 className="login-title">Login</h2>

              <form
                className="login-form"
                onSubmit={async (event) => {
                  event.preventDefault();
                  if (!agreements.terms || !agreements.privacy) {
                    setLoginError(
                      "Please accept Terms & Privacy Policy to continue.",
                    );
                    return;
                  }
                  if (credentials.phone.length !== 10) {
                    setLoginError("Phone number must be exactly 10 digits.");
                    return;
                  }
                  if (!credentials.password) {
                    setLoginError("Password is required.");
                    return;
                  }
                  setIsLoggingIn(true);
                  setLoginError("");
                  setLoginMessage("");
                  try {
                    const loginResponse = await authAPI.login(
                      credentials.phone,
                      credentials.password,
                    );
                    const otpResponse = await authAPI.sendOtp(
                      loginResponse.otpSessionId,
                    );
                    const nextOtpSession = storeHostOtpSession({
                      ...loginResponse,
                      ...otpResponse,
                      phone: credentials.phone,
                    });

                    setHostOtpSession(nextOtpSession);
                    setOtpCode(createEmptyHostOtp());
                    setOtpError("");
                    setOtpMessage(
                      otpResponse.message || "OTP sent successfully.",
                    );
                    setOtpSecondsLeft(
                      getHostOtpSecondsLeft(nextOtpSession?.resendAvailableAt),
                    );
                    navigateTo("Otp_verification_page");
                  } catch (err) {
                    setLoginError(err.message || "Could not send OTP.");
                  } finally {
                    setIsLoggingIn(false);
                  }
                }}
              >
                <label className="sr-only" htmlFor="phone-input">
                  Phone number
                </label>
                <input
                  id="phone-input"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  className="input-field input-username"
                  placeholder="Phone number"
                  value={credentials.phone}
                  onChange={onInputChange}
                />

                <label className="sr-only" htmlFor="login-password-input">
                  Password
                </label>
                <div className="password-wrap input-password-wrap">
                  <input
                    id="login-password-input"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    className="input-field password-field"
                    placeholder="Password"
                    value={credentials.password}
                    onChange={onInputChange}
                  />
                  <button
                    type="button"
                    className="toggle-visibility"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
                      />
                    </svg>
                  </button>
                </div>

                <button
                  type="button"
                  className="forgot-password forgot-password-btn"
                  onClick={() => {
                    setForgotPasswordForm({
                      phone: credentials.phone,
                      newPassword: "",
                      confirmPassword: "",
                    });
                    setForgotPasswordError("");
                    setForgotPasswordMessage("");
                    navigateTo("Forgot_password_page");
                  }}
                >
                  Forget Password ?
                </button>

                <label className="check-row check-row-terms">
                  <input
                    type="checkbox"
                    name="terms"
                    checked={agreements.terms}
                    onChange={onAgreementChange}
                  />
                  <span>
                    I agree to me Terms &amp; Condition and RefundPolicy
                  </span>
                </label>

                <label className="check-row check-row-privacy">
                  <input
                    type="checkbox"
                    name="privacy"
                    checked={agreements.privacy}
                    onChange={onAgreementChange}
                  />
                  <span>I agree to the Privacy Policy</span>
                </label>

                <button
                  className="btn btn-signin"
                  type="submit"
                  disabled={
                    !agreements.terms || !agreements.privacy || isLoggingIn
                  }
                >
                  {isLoggingIn ? "Sending OTP..." : "Sign in"}
                </button>

                {loginMessage ? (
                  <p className="otp-success-message">{loginMessage}</p>
                ) : null}
                {loginError ? (
                  <p className="login-error">{loginError}</p>
                ) : null}
              </form>
            </div>

            <p className="login-signup-prompt">
              Don't have an account?{" "}
              <button
                type="button"
                className="login-signup-link login-signup-link-large"
                onClick={() => navigateTo("Sign_up_page")}
              >
                Sign up
              </button>
            </p>

            {/* add  */}

            <p className="login-signup-prompt">
              Login for?{" "}
              <button
                type="button"
                className="login-signup-link"
                onClick={() => navigateRoot("/admin")}
              >
                Admin
              </button>
            </p>

            <p className="login-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {currentPage === "Forgot_password_page" && (
        <section
          className="login-screen-wrapper forgot-password-screen-wrapper"
          aria-label="Host forgot password"
        >
          <div className="login-screen forgot-password-screen">
            <div className="login-card forgot-password-card">
              <img
                className="forgot-password-logo"
                src={loginLogoSrc}
                alt="Biswa Bangla Social Networking Club logo"
                onError={() => setLoginLogoSrc("/logo.png")}
              />

              <h2 className="login-title forgot-password-title">
                Forget Password
              </h2>

              <form
                className="login-form forgot-password-form"
                onSubmit={onForgotPasswordSubmit}
              >
                <label className="sr-only" htmlFor="forgot-phone-input">
                  Phone number
                </label>
                <input
                  id="forgot-phone-input"
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel"
                  className="input-field input-username forgot-password-input"
                  placeholder="Phone number"
                  value={forgotPasswordForm.phone}
                  onChange={onForgotPasswordInputChange}
                />

                <div className="password-wrap input-password-wrap">
                  <label
                    className="sr-only"
                    htmlFor="forgot-new-password-input"
                  >
                    Enter new password
                  </label>
                  <input
                    id="forgot-new-password-input"
                    name="newPassword"
                    type={showForgotNewPassword ? "text" : "password"}
                    className="input-field password-field"
                    placeholder="Enter new password"
                    value={forgotPasswordForm.newPassword}
                    onChange={onForgotPasswordInputChange}
                  />
                  <button
                    type="button"
                    className="toggle-visibility"
                    onClick={() => setShowForgotNewPassword((prev) => !prev)}
                    aria-label={
                      showForgotNewPassword ? "Hide password" : "Show password"
                    }
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
                      />
                    </svg>
                  </button>
                </div>

                <div className="password-wrap input-password-wrap">
                  <label
                    className="sr-only"
                    htmlFor="forgot-confirm-password-input"
                  >
                    Confirm password
                  </label>
                  <input
                    id="forgot-confirm-password-input"
                    name="confirmPassword"
                    type={showForgotConfirmPassword ? "text" : "password"}
                    className="input-field password-field"
                    placeholder="Confirm password"
                    value={forgotPasswordForm.confirmPassword}
                    onChange={onForgotPasswordInputChange}
                  />
                  <button
                    type="button"
                    className="toggle-visibility"
                    onClick={() =>
                      setShowForgotConfirmPassword((prev) => !prev)
                    }
                    aria-label={
                      showForgotConfirmPassword
                        ? "Hide password"
                        : "Show password"
                    }
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      aria-hidden="true"
                    >
                      <path
                        fill="currentColor"
                        d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
                      />
                    </svg>
                  </button>
                </div>

                <button
                  className="btn btn-signin forgot-password-submit"
                  type="submit"
                  disabled={isSubmittingForgotPassword}
                >
                  {isSubmittingForgotPassword
                    ? "Sending OTP..."
                    : "Update Password"}
                </button>

                {forgotPasswordMessage ? (
                  <p className="otp-success-message">{forgotPasswordMessage}</p>
                ) : null}
                {forgotPasswordError ? (
                  <p className="login-error">{forgotPasswordError}</p>
                ) : null}
              </form>

              <p className="login-footer forgot-password-footer">
                {FOOTER_BRAND}
                <br />
                All rights reserved
              </p>
            </div>
          </div>
        </section>
      )}

      {currentPage === "Otp_verification_page" && (
        <section
          className="login-screen-wrapper"
          aria-label="Page 3 OTP verification"
        >
          <div className="login-screen">
            <img
              className={`login-top-logo ${
                LOGO_NAV_DISABLED_PAGES.has(currentPage) ? "" : "clickable-logo"
              }`}
              src={loginLogoSrc}
              alt="Biswa Bangla Social Networking Club logo"
              onError={() => setLoginLogoSrc("/logo.png")}
              onClick={onLogoClick}
            />
            <h1 className="welcome-title">Welcome</h1>

            <div className="login-card">
              <h2 className="login-title otp-page-title">
                {hostOtpPurpose === "password_reset"
                  ? "Reset Password"
                  : "Verify OTP"}
              </h2>
              <p className="otp-helper-text">
                Enter the 6-digit OTP sent to{" "}
                <strong>
                  {hostOtpSession?.maskedPhone ||
                    maskHostPhoneNumber(credentials.phone)}
                </strong>
              </p>

              <form className="login-form" onSubmit={onVerifyHostOtp}>
                <label className="sr-only" htmlFor="host-otp-input-0">
                  OTP
                </label>
                <div className="otp-input-grid" onPaste={onOtpPaste}>
                  {Array.from({ length: HOST_OTP_LENGTH }, (_, index) => (
                    <input
                      key={index}
                      id={`host-otp-input-${index}`}
                      ref={(element) => {
                        otpInputRefs.current[index] = element;
                      }}
                      type="text"
                      inputMode="numeric"
                      autoComplete={index === 0 ? "one-time-code" : "off"}
                      className="otp-digit-input"
                      aria-label={`OTP digit ${index + 1}`}
                      value={otpCode[index] || ""}
                      onChange={(event) => onOtpDigitChange(index, event)}
                      onKeyDown={(event) => onOtpDigitKeyDown(index, event)}
                    />
                  ))}
                </div>

                <div className="otp-resend-row-host">
                  {otpSecondsLeft > 0 ? (
                    <span className="otp-resend-timer-host">
                      Resend OTP in {otpSecondsLeft}s
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="otp-resend-btn-host"
                      onClick={onResendHostOtp}
                      disabled={isResendingOtp}
                    >
                      {isResendingOtp ? "Sending..." : "Resend OTP"}
                    </button>
                  )}
                </div>

                <button
                  className="btn btn-signin"
                  type="submit"
                  disabled={
                    otpCodeValue.length !== HOST_OTP_LENGTH || isVerifyingOtp
                  }
                >
                  {isVerifyingOtp ? "Verifying..." : "Verify OTP"}
                </button>

                {otpMessage ? (
                  <p className="otp-success-message">{otpMessage}</p>
                ) : null}
                {otpError ? <p className="login-error">{otpError}</p> : null}
              </form>
            </div>

            <p className="login-signup-prompt">
              {hostOtpPurpose === "password_reset"
                ? "Need to edit details? "
                : "Wrong number? "}
              <button
                type="button"
                className="login-signup-link"
                onClick={() =>
                  hostOtpPurpose === "password_reset"
                    ? navigateTo("Forgot_password_page")
                    : returnToHostLogin()
                }
              >
                {hostOtpPurpose === "password_reset"
                  ? "Back to forgot password"
                  : "Back to login"}
              </button>
            </p>

            <p className="login-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {currentPage === "Sign_up_page" && (
        <section className="signup-screen-wrapper" aria-label="Page 4 sign up">
          <div className="signup-screen">
            <img
              className={`signup-logo ${
                LOGO_NAV_DISABLED_PAGES.has(currentPage) ? "" : "clickable-logo"
              }`}
              src={signupLogoSrc}
              alt="Biswa Bangla Social Networking Club logo"
              onError={() => setSignupLogoSrc("/logo.png")}
              onClick={onLogoClick}
            />

            <h1 className="signup-main-title">Sign Up</h1>
            <p className="signup-tagline">Join us to find your partner</p>

            <h2 className="signup-heading">Create Account</h2>
            <p className="signup-subnote">Sign up to find your order</p>

            <form
              className="signup-form"
              onSubmit={async (event) => {
                event.preventDefault();
                if (!isSignupFormComplete) {
                  setSignupError(
                    signupForm.phone.length !== 10
                      ? "Phone number must be exactly 10 digits."
                      : signupForm.password !== signupForm.confirmPassword
                        ? "Passwords do not match."
                        : "Please fill out all fields to sign up.",
                  );
                  return;
                }
                setIsSigningUp(true);
                setSignupError("");
                try {
                  const data = await authAPI.register({
                    firstName: signupForm.firstName,
                    lastName: signupForm.lastName,
                    email: signupForm.email,
                    password: signupForm.password,
                    phone: signupForm.phone,
                    countryCode: signupForm.countryCode,
                    dob: signupForm.dob,
                    gender: signupForm.gender,
                    agencyCode: signupForm.agencyCode,
                  });
                  if (data.success) {
                    setCredentials({ phone: signupForm.phone, password: "" });
                    setSignupForm(INITIAL_SIGNUP_FORM);
                    logoutHost({ push: false });
                  }
                } catch (err) {
                  setSignupError(err.message || "Could not create account.");
                } finally {
                  setIsSigningUp(false);
                }
              }}
            >
              <div className="signup-row">
                <input
                  name="firstName"
                  className="signup-input"
                  placeholder="First Name"
                  value={signupForm.firstName}
                  onChange={onSignupInputChange}
                />
                <input
                  name="lastName"
                  className="signup-input"
                  placeholder="Last Name"
                  value={signupForm.lastName}
                  onChange={onSignupInputChange}
                />
              </div>

              <div className="signup-row signup-row-contact">
                <input
                  name="countryCode"
                  className="signup-input signup-input-code"
                  value={signupForm.countryCode}
                  onChange={onSignupInputChange}
                />
                <input
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  className="signup-input"
                  placeholder="Phone"
                  value={signupForm.phone}
                  onChange={onSignupInputChange}
                />
              </div>

              <input
                name="email"
                className="signup-input signup-input-full"
                placeholder="Email Address"
                value={signupForm.email}
                onChange={onSignupInputChange}
              />

              <input
                name="dob"
                className="signup-input signup-input-full"
                placeholder="DD/MM/YYYY"
                value={signupForm.dob}
                onChange={onSignupInputChange}
              />

              <fieldset className="signup-gender-group">
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="male"
                    checked={signupForm.gender === "male"}
                    onChange={onSignupGenderChange}
                  />
                  <span>Male</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="female"
                    checked={signupForm.gender === "female"}
                    onChange={onSignupGenderChange}
                  />
                  <span>Female</span>
                </label>
                <label>
                  <input
                    type="radio"
                    name="gender"
                    value="others"
                    checked={signupForm.gender === "others"}
                    onChange={onSignupGenderChange}
                  />
                  <span>Others</span>
                </label>
              </fieldset>

              <p className="signup-code-label">Primium / Agency Code ?</p>

              <input
                name="agencyCode"
                className="signup-input signup-input-full"
                value={signupForm.agencyCode}
                onChange={onSignupInputChange}
              />

              <div className="signup-password-wrap">
                <input
                  name="password"
                  type={showSignupPassword ? "text" : "password"}
                  className="signup-input signup-input-full"
                  placeholder="Password"
                  value={signupForm.password}
                  onChange={onSignupInputChange}
                />
                <button
                  type="button"
                  className="toggle-visibility signup-eye"
                  onClick={() => setShowSignupPassword((prev) => !prev)}
                  aria-label={
                    showSignupPassword ? "Hide password" : "Show password"
                  }
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
                    />
                  </svg>
                </button>
              </div>

              <div className="signup-password-wrap">
                <input
                  name="confirmPassword"
                  type={showSignupConfirmPassword ? "text" : "password"}
                  className="signup-input signup-input-full"
                  placeholder="Re-Enter Password"
                  value={signupForm.confirmPassword}
                  onChange={onSignupInputChange}
                />
                <button
                  type="button"
                  className="toggle-visibility signup-eye"
                  onClick={() => setShowSignupConfirmPassword((prev) => !prev)}
                  aria-label={
                    showSignupConfirmPassword
                      ? "Hide password"
                      : "Show password"
                  }
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    aria-hidden="true"
                  >
                    <path
                      fill="currentColor"
                      d="M12 5c5.2 0 9.2 4 10.6 6.2.3.5.3 1 0 1.5C21.2 14.9 17.2 19 12 19S2.8 14.9 1.4 12.7c-.3-.5-.3-1 0-1.5C2.8 9 6.8 5 12 5zm0 2C8.5 7 5.5 9.5 3.6 12c1.9 2.5 4.9 5 8.4 5s6.5-2.5 8.4-5c-1.9-2.5-4.9-5-8.4-5zm0 2.2a2.8 2.8 0 1 1 0 5.6 2.8 2.8 0 0 1 0-5.6z"
                    />
                  </svg>
                </button>
              </div>

              <button
                type="submit"
                className="signup-submit-btn"
                disabled={!isSignupFormComplete}
              >
                <span>CREATE ACCOUNT</span>
              </button>

              {signupError ? (
                <p className="signup-error">{signupError}</p>
              ) : null}
            </form>

            <p className="signup-login-prompt">
              Already have an account?{" "}
              <button
                type="button"
                className="login-signup-link"
                onClick={() => navigateTo("Log_in_page")}
              >
                Sign In
              </button>
            </p>

            <p className="signup-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* Home page section */}

      {authUser?._id && (
        <HostVideoCallListener
          currentHostId={authUser._id}
          currentHostName={
            [authUser.firstName, authUser.lastName]
              .filter(Boolean)
              .join(" ")
              .trim() ||
            authUser.username ||
            "Host"
          }
        />
      )}

      {currentPage === "Homepage" && (
        <HostHomePage
          avatarUrl={avatarUrl}
          profile={profile}
          users={users}
          isLoadingUsers={isLoadingUsers}
          isProfileComplete={isProfileComplete}
          onLogoClick={onLogoClick}
          onGiftCardClick={onGiftCardClick}
          onCompleteProfile={() => navigateTo("Account_page")}
          onAvatarClick={onAvatarClick}
          onLogout={logoutHost}
          onNavigateChatBot={() => navigateTo("ChatBot")}
          renderBottomNav={renderBottomNav}
          getHostDisplayId={getHostDisplayId}
          footerBrand={FOOTER_BRAND}
        />
      )}

      {currentPage === "Gift_page" && (
        <GiftPage
          onBack={() => navigateTo("Homepage")}
          onOpenFaq={() => navigateTo("Faqs_page")}
          onOpenMessages={() => navigateTo("ChatBot")}
          onLogout={() => logoutHost()}
        />
      )}

      {/* chatbot section */}

      {currentPage === "ChatBot" && (
        <section className="chatbot-screen" aria-label="Page 6 chatbot">
          <header className="chatbot-header">
            <img
              className="chatbot-logo"
              src="/chatbot.png"
              alt="Chatbot logo"
            />
            <h1 className="chatbot-title">Support</h1>
          </header>

          <div className="chatbot-body" ref={chatbotBodyRef}>
            <img
              className="chatbot-watermark"
              src="/logo.png"
              alt=""
              aria-hidden="true"
            />
            <div className="chatbot-messages">
              {visibleChatMessages.length ? (
                visibleChatMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`chatbot-message ${
                      message.role === "user"
                        ? "chatbot-user"
                        : message.role === "admin"
                          ? "chatbot-broadcast chatbot-broadcast-admin"
                          : "chatbot-broadcast chatbot-broadcast-agency"
                    }`}
                  >
                    {message.role !== "user" ? (
                      <span className="chatbot-message-source">
                        {message.role === "admin"
                          ? "Admin message"
                          : "Agency message"}
                      </span>
                    ) : null}
                    {message.text}
                  </div>
                ))
              ) : (
                <div className="chatbot-empty-state">
                  Send a message here, or wait for an update from admin or
                  agency.
                </div>
              )}
            </div>
          </div>

          <form className="chatbot-input-bar" onSubmit={onChatSubmit}>
            <input
              className="chatbot-input"
              type="text"
              placeholder="Ask something..."
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
            />
            <button type="submit" className="chatbot-send">
              Send
            </button>
          </form>
        </section>
      )}

      {/* Faq section */}

      {currentPage === "Faqs_page" && (
        <section className="faq-screen" aria-label="Page 19 FAQs">
          <header className="faq-topbar">
            <button
              type="button"
              className="faq-back"
              aria-label="Back to account"
              onClick={() => navigateTo("Account_page")}
            >
              <span className="faq-back-icon" aria-hidden="true" />
              <span className="faq-back-text">FAQs</span>
            </button>
          </header>

          <div className="faq-body">
            <h1 className="faq-title">Frequently Asked Questions</h1>
            <p className="faq-subtitle">Hot Talk Services</p>
            <p className="faq-note">For users 18 years and above only</p>

            <div className="faq-list">
              {FAQ_SECTIONS.map((item) => {
                const isExpandable =
                  Array.isArray(item.questions) && item.questions.length > 0;
                const isOpen = isExpandable && openFaqSection === item.title;

                return (
                  <div
                    key={item.title}
                    className={`faq-section ${isOpen ? "is-open" : ""}`}
                  >
                    {isExpandable ? (
                      <button
                        type="button"
                        className={`faq-item faq-item-expandable ${isOpen ? "is-open" : ""}`}
                        onClick={() => onFaqSectionToggle(item.title)}
                        aria-expanded={isOpen}
                      >
                        <span className="faq-item-title">{item.title}</span>
                        <span className="faq-item-meta">
                          <span className="faq-count">{item.count}</span>
                          <span className="faq-chevron" aria-hidden="true" />
                        </span>
                      </button>
                    ) : (
                      <div className="faq-item faq-item-static">
                        <span className="faq-item-title">{item.title}</span>
                        <span className="faq-item-meta">
                          <span className="faq-count">{item.count}</span>
                          <span className="faq-chevron" aria-hidden="true" />
                        </span>
                      </div>
                    )}
                    {isExpandable && isOpen ? (
                      <div className="faq-questions">
                        {item.questions.map((questionItem) => {
                          const questionEntry =
                            typeof questionItem === "string"
                              ? { question: questionItem }
                              : questionItem;
                          const questionText = questionEntry.question;
                          const hasAnswer = Boolean(questionEntry.answer);
                          const questionId = `${item.title}::${questionText}`;
                          const isQuestionOpen =
                            hasAnswer && openFaqQuestions.has(questionId);

                          return (
                            <div
                              key={questionText}
                              className={`faq-question-block ${isQuestionOpen ? "is-open" : ""}`}
                            >
                              {hasAnswer ? (
                                <button
                                  type="button"
                                  className={`faq-question ${isQuestionOpen ? "is-open" : ""}`}
                                  onClick={() =>
                                    onFaqQuestionToggle(questionId)
                                  }
                                  aria-expanded={isQuestionOpen}
                                >
                                  <span className="faq-question-text">
                                    {questionText}
                                  </span>
                                  <span
                                    className={`faq-question-chevron ${
                                      isQuestionOpen ? "is-open" : ""
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                              ) : (
                                <div className="faq-question faq-question-static">
                                  <span className="faq-question-text">
                                    {questionText}
                                  </span>
                                  <span
                                    className="faq-question-chevron"
                                    aria-hidden="true"
                                  />
                                </div>
                              )}
                              {hasAnswer && isQuestionOpen ? (
                                <div className="faq-answer">
                                  <p className="faq-answer-text">
                                    {questionEntry.answer}
                                  </p>
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="faq-contact">
              <h2 className="faq-contact-title">Still Have Questions?</h2>
              <p className="faq-contact-sub">Contact Us:</p>
              <p className="faq-contact-item">
                <span className="faq-contact-icon" aria-hidden="true">
                  ✉
                </span>
                hottalksupport@gmail.com
              </p>
              <p className="faq-contact-item">
                <span className="faq-contact-icon" aria-hidden="true">
                  ☎
                </span>
                Phone: 7439529471
              </p>
              <p className="faq-contact-address">
                Building No. Unit No. 11/W/2, Room No. 2
                <br />
                Manicasadona, Newtown, Kolkata, West Bengal - 700161
              </p>
              <p className="faq-contact-footer">
                Parent company : Biswa Bangla Social Networking Club.
              </p>
              <p className="faq-contact-footer">
                {FOOTER_BRAND}
                <br />
                {FOOTER_RIGHTS}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* wallet section */}

      {currentPage === "Wallet" && (
        <section className="wallet-screen" aria-label="Page 7 wallet">
          <header className="wallet-header">
            <img
              className="wallet-logo clickable-logo"
              src="/logo_2.png"
              alt="Club logo"
              onClick={onLogoClick}
            />
            <div className="wallet-balance">
              <span className="wallet-currency">₹</span>
              <span>{Number(walletBalance).toFixed(0)}</span>
            </div>
          </header>

          <div className="wallet-body">
            <h1>Withdraw Money</h1>

            <input
              className="wallet-input"
              type="text"
              inputMode="decimal"
              placeholder="Enter amount to withdraw"
              value={walletAmount}
              onChange={(event) => {
                setWalletAmount(event.target.value);
                setWalletMessage("");
              }}
            />

            <input
              className="wallet-input"
              type="text"
              placeholder="Enter UPI ID ( e.g., user@ybl )"
              value={walletUpi}
              onChange={(event) => {
                setWalletUpi(event.target.value);
                setWalletMessage("");
              }}
            />

            <div className="wallet-points">
              <p>1 min = 1 point</p>
              <p>1 point = 10</p>
            </div>

            <p className="wallet-note">
              Note: If UPI ID is wrong or invalid, Biswa BanglaSocial Networking
              Services club will not be responsible for any fund transfer
            </p>

            {walletMessage ? (
              <p
                className={`wallet-message wallet-message-${walletMessageType}`}
              >
                {walletMessage}
              </p>
            ) : null}

            <button
              className="wallet-withdraw"
              type="button"
              onClick={onWithdraw}
            >
              Withdraw
            </button>

            <p className="wallet-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>

          {renderBottomNav()}
        </section>
      )}

      {currentPage === "Withdraw_status_page" && (
        <section
          className="wallet-success"
          aria-label="Page 8 withdraw success"
        >
          <header className="wallet-header">
            <img
              className="wallet-logo clickable-logo"
              src="/logo_2.png"
              alt="Club logo"
              onClick={onLogoClick}
            />
          </header>
          <div className="wallet-success-body">
            <h1>Your request has been submitted successfully</h1>
            <p>
              Withdrawal request for{" "}
              <span className="wallet-success-upi">
                ₹{lastWithdrawAmount || "0"}
              </span>{" "}
              to <span className="wallet-success-upi">{lastWithdrawUpi}</span>{" "}
              is waiting for agency approval.
            </p>
          </div>
          <p className="wallet-footer">
            {FOOTER_BRAND}
            <br />
            All rights reserved
          </p>
        </section>
      )}

      {/* account section */}

      {currentPage === "Account_page" && (
        <section className="account-screen" aria-label="Page 9 account">
          <header className="account-header">
            <img
              className="account-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            <div className="account-user">
              <div className="account-user-avatar">
                {avatarUrl ? (
                  <img
                    className="clickable-logo"
                    src={avatarUrl}
                    alt="User avatar"
                    onClick={onAvatarClick}
                  />
                ) : (
                  <div className="empty-avatar" onClick={onAvatarClick}></div>
                )}
              </div>
              {/* <div className="account-user-text">
              <span className="account-user-name">{profile.name || "Riya Sing"}</span>
              <span className="account-user-id">
                <button
                  type="button"
                  className="account-user-edit"
                  aria-label="Edit username"
                  onClick={() => navigateTo("Profile_Edit_page")}
                >
                  ✎
                </button>
                <span>Username: 718641230</span>
              </span>
            </div> */}

              <div className="account-user-text">
                <span className="account-user-name">
                  {profile.name || "Riya Sing"}
                </span>

                <span className="account-user-id">
                  <button
                    type="button"
                    className="account-user-edit"
                    aria-label="Edit username"
                    onClick={() => navigateTo("Profile_Edit_page")}
                  >
                    ✎
                  </button>
                  <span>Host ID: {currentHostDisplayId || "Unavailable"}</span>
                </span>
              </div>
            </div>
            {showProfileCard ? (
              <div
                className="account-avatar-card"
                role="dialog"
                aria-label="Profile summary"
              >
                <p className="account-avatar-name">
                  <span className="account-avatar-label">Name:</span>{" "}
                  {displayName}
                </p>
                <p className="account-avatar-bio">
                  <span className="account-avatar-label">Bio:</span>{" "}
                  {displayBio}
                </p>
                <p className="account-avatar-hobbies">
                  <span className="account-avatar-label">Hobbies:</span>{" "}
                  {displayHobbies}
                </p>
                <button
                  type="button"
                  className="account-avatar-close"
                  onClick={() => setShowProfileCard(false)}
                >
                  Close
                </button>
              </div>
            ) : null}
          </header>

          <div className="account-content">
            <section className="account-balance">
              <h2>Earning Balance</h2>
              <p>{Number(walletBalance).toFixed(0)} ₹</p>
            </section>

            <section className="account-card">
              <h3>Profile</h3>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Upload_Image_page")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Upload_Image_page");
                  }
                }}
              >
                <span className="account-icon">🖼️</span>
                <span className="account-label">Upload My Image</span>
                <span className="account-status">{uploadStatus.image}</span>
              </div>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Upload_Video_page")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Upload_Video_page");
                  }
                }}
              >
                <span className="account-icon">▶️</span>
                <span className="account-label">Upload My Videos</span>
                <span className="account-status">{uploadStatus.video}</span>
              </div>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Upload_Document_page")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Upload_Document_page");
                  }
                }}
              >
                <span className="account-icon">📄</span>
                <span className="account-label">Upload My Documents</span>
                <span className="account-status">{uploadStatus.docs}</span>
              </div>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Upload_Audition_Video_page")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Upload_Audition_Video_page");
                  }
                }}
              >
                <span className="account-icon">🎬</span>
                <span className="account-label">Upload My Audition Video</span>
                <span className="account-status">{uploadStatus.audition}</span>
              </div>
            </section>

            <section className="account-card">
              <h3>Payment Details</h3>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Bank_details_page")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Bank_details_page");
                  }
                }}
              >
                <span className="account-icon">🏦</span>
                <span className="account-label">Bank Details</span>
                <span className="account-status">
                  {uploadStatus.bank || "Pending"}
                </span>
              </div>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Wallet")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Wallet");
                  }
                }}
              >
                <span className="account-icon">💵</span>
                <span className="account-label">Withdraw</span>
                <span className="account-status account-status-empty">
                  Pending
                </span>
              </div>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Wallet")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Wallet");
                  }
                }}
              >
                <span className="account-icon">⏱️</span>
                <span className="account-label">Withdrawal History</span>
                <span className="account-status account-status-empty">
                  Pending
                </span>
              </div>
              <div
                className="account-row account-row-clickable"
                role="button"
                tabIndex={0}
                onClick={() => navigateTo("Faqs_page")}
                onKeyDown={(event) => {
                  if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    navigateTo("Faqs_page");
                  }
                }}
              >
                <span className="account-icon">❓</span>
                <span className="account-label">FAQ / Help ?</span>
                <span className="account-status account-status-empty">
                  Pending
                </span>
              </div>
            </section>

            <button
              className="account-logout"
              type="button"
              onClick={() => logoutHost()}
            >
              Log Out
            </button>

            <p className="account-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>

          {renderBottomNav()}
        </section>
      )}

      {/* profile edit section  */}

      {currentPage === "Profile_Edit_page" && (
        <section
          className="profile-edit-screen"
          aria-label="Page 10 edit profile"
        >
          <header className="profile-edit-header">
            <img
              className="profile-edit-logo clickable-logo"
              src="/logo_2.png"
              alt="Club logo"
              onClick={onLogoClick}
            />
          </header>

          <div className="profile-edit-body">
            <div className="profile-card">
              <div className="profile-avatar-wrap">
                <div className="profile-avatar">
                  {avatarUrl ? (
                    <img
                      className="clickable-logo"
                      src={avatarUrl}
                      alt="Profile avatar"
                      onClick={onAvatarClick}
                    />
                  ) : (
                    <div className="empty-avatar" onClick={onAvatarClick}></div>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  ref={avatarInputRef}
                  style={{ display: "none" }}
                  onChange={onAvatarFileChange}
                />
                <span
                  className="profile-avatar-edit"
                  style={{ cursor: "pointer" }}
                  onClick={() => avatarInputRef.current?.click()}
                  title="Change profile photo"
                >
                  {avatarUploading ? "⏳" : "✎"}
                </span>
              </div>

              <h2>{profile.name || "Demo Account"}</h2>

              <label className="profile-label" htmlFor="profile-name">
                Name
              </label>
              <div className="profile-input-wrap">
                <input
                  id="profile-name"
                  name="name"
                  className="profile-input"
                  value={profile.name}
                  onChange={onProfileChange}
                />
                <span className="profile-input-edit">✎</span>
              </div>

              <label className="profile-label" htmlFor="profile-bio">
                Bio <span>*</span>
              </label>
              <div className="profile-input-wrap">
                <input
                  id="profile-bio"
                  name="bio"
                  className="profile-input"
                  value={profile.bio}
                  onChange={onProfileChange}
                />
                <span className="profile-input-edit">✎</span>
              </div>

              <label className="profile-label" htmlFor="profile-hobbies">
                Hobbies <span>*</span>
              </label>
              <div className="profile-input-wrap">
                <input
                  id="profile-hobbies"
                  name="hobbies"
                  className="profile-input"
                  value={profile.hobbies}
                  onChange={onProfileChange}
                />
                <span className="profile-input-edit">✎</span>
              </div>

              <button
                type="button"
                className="profile-save"
                onClick={onProfileSave}
              >
                Save
              </button>
            </div>
          </div>
        </section>
      )}

      {/* upload image file */}

      {currentPage === "Upload_Image_page" && (
        <section className="upload-screen" aria-label="Page 11 upload image">
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Image</h1>
            <label className="upload-dropzone">
              <img
                className="upload-icon"
                src="/Vector.png"
                alt=""
                aria-hidden="true"
              />
              <span className="upload-text">
                Choose your file ( Max Size {MAX_UPLOAD_MB} MB <span>*</span> )
              </span>
              <input
                type="file"
                accept="image/*"
                multiple
                onChange={onUploadFilesChange}
              />
            </label>

            {uploadFiles.length ? (
              <div className="upload-list">
                {uploadFiles.map((item) => (
                  <button
                    key={`${item.file.name}-${item.file.size}`}
                    type="button"
                    className="upload-file"
                    onClick={() => onPreviewFile(item)}
                  >
                    <span className="upload-file-icon" aria-hidden="true" />
                    <span className="upload-file-name">{item.file.name}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {uploadError ? <p className="upload-error">{uploadError}</p> : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onUploadSubmit}
              disabled={imageUploading}
            >
              {imageUploading ? "Uploading..." : "Upload"}
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* upload  video file */}

      {currentPage === "Upload_Video_page" && (
        <section className="upload-screen" aria-label="Page 12 upload video">
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Videos</h1>

            <label className="upload-dropzone">
              <img
                className="upload-icon"
                src="/Vector.png"
                alt=""
                aria-hidden="true"
              />
              <span className="upload-text">
                Choose your file ( Max Size {MAX_UPLOAD_MB} MB <span>*</span> )
              </span>
              <input
                type="file"
                accept="video/*"
                multiple
                onChange={onUploadVideosChange}
              />
            </label>

            {uploadVideoFiles.length ? (
              <div className="upload-list">
                {uploadVideoFiles.map((item) => (
                  <button
                    key={`${item.file.name}-${item.file.size}`}
                    type="button"
                    className="upload-file"
                    onClick={() => onPreviewVideo(item)}
                  >
                    <span className="upload-file-icon" aria-hidden="true" />
                    <span className="upload-file-name">{item.file.name}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {uploadVideoError ? (
              <p className="upload-error">{uploadVideoError}</p>
            ) : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onUploadVideosSubmit}
              disabled={videoUploading}
            >
              {videoUploading ? "Uploading..." : "Upload"}
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/*  all documents select file */}

      {currentPage === "Upload_Document_page" && (
        <section
          className="upload-screen upload-docs"
          aria-label="Page 13 upload documents"
        >
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Documents</h1>
            <p className="upload-subtitle">
              At Least {MIN_DOC_COUNT} Documents <span>*</span>
            </p>

            <div className="doc-select">
              <label className="doc-select-header">
                <span>Select Documents</span>
                <input
                  type="file"
                  multiple
                  onChange={onUploadDocsChange}
                  accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                />
              </label>
              <div className="doc-list">
                <button
                  type="button"
                  className="doc-row doc-action"
                  style={{ pointerEvents: "auto" }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    navigateTo("Upload_adhaar_page");
                  }}
                >
                  Aadhar Card {aadhaarUploaded ? "(Uploaded)" : ""}
                </button>
                <button
                  type="button"
                  className="doc-row doc-action"
                  style={{ pointerEvents: "auto" }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    navigateTo("Upload_Voter_page");
                  }}
                >
                  Voter Card {voterUploaded ? "(Uploaded)" : ""}
                </button>
                <button
                  type="button"
                  className="doc-row doc-action"
                  style={{ pointerEvents: "auto" }}
                  onClick={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    navigateTo("Upload_Pan_page");
                  }}
                >
                  Pan Card {panUploaded ? "(Uploaded)" : ""}
                </button>
                {uploadDocFiles.length
                  ? uploadDocFiles.map((item) => (
                      <button
                        key={`${item.file.name}-${item.file.size}`}
                        type="button"
                        className="doc-row"
                        onClick={() => onPreviewDoc(item)}
                      >
                        {item.file.name}
                      </button>
                    ))
                  : null}
              </div>
            </div>

            {uploadDocError ? (
              <p className="upload-error">{uploadDocError}</p>
            ) : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onUploadDocsSubmit}
              disabled={docUploading}
            >
              {docUploading ? "Uploading..." : "Upload"}
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* adhaar file */}

      {currentPage === "Upload_adhaar_page" && (
        <section
          className="upload-screen upload-doc-detail"
          aria-label="Page 14 aadhaar upload"
        >
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Documents</h1>
            <p className="upload-subtitle">
              At Least {MIN_DOC_COUNT} Documents <span>*</span>
            </p>

            <div className="doc-select doc-select-single">
              <div className="doc-select-header">Aadhar CARD</div>
            </div>

            <div className="aadhaar-card">
              <h2>Aadhar Card</h2>

              <label className="aadhaar-row">
                <span className="aadhaar-icon" aria-hidden="true" />
                <span className="aadhaar-text">Upload Front side Image</span>
                <span className="aadhaar-cloud" aria-hidden="true" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={onAadhaarFrontChange}
                  disabled={aadhaarUploaded}
                />
              </label>
              {renderDocLink(
                aadhaarFront,
                "aadhaar-front",
                aadhaarFrontUploadId ? onDeleteAadhaarFront : null,
              )}

              <label className="aadhaar-row">
                <span className="aadhaar-icon" aria-hidden="true" />
                <span className="aadhaar-text">Upload Back side Image</span>
                <span className="aadhaar-cloud" aria-hidden="true" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={onAadhaarBackChange}
                  disabled={aadhaarUploaded}
                />
              </label>
              {renderDocLink(
                aadhaarBack,
                "aadhaar-back",
                aadhaarBackUploadId ? onDeleteAadhaarBack : null,
              )}
            </div>

            {aadhaarError ? (
              <p className="upload-error">{aadhaarError}</p>
            ) : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onAadhaarSubmit}
              disabled={aadhaarUploaded}
            >
              Upload
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* upload voter file */}

      {currentPage === "Upload_Voter_page" && (
        <section
          className="upload-screen upload-doc-detail"
          aria-label="Page 15 voter upload"
        >
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Documents</h1>
            <p className="upload-subtitle">
              At Least {MIN_DOC_COUNT} Documents <span>*</span>
            </p>

            <div className="doc-select doc-select-single">
              <div className="doc-select-header">Voter CARD</div>
            </div>

            <div className="aadhaar-card">
              <h2>Voter Card</h2>

              <label className="aadhaar-row">
                <span className="aadhaar-icon" aria-hidden="true" />
                <span className="aadhaar-text">Upload Front side Image</span>
                <span className="aadhaar-cloud" aria-hidden="true" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={onVoterFrontChange}
                  disabled={voterUploaded}
                />
              </label>
              {renderDocLink(
                voterFront,
                "voter-front",
                voterFrontUploadId ? onDeleteVoterFront : null,
              )}

              <label className="aadhaar-row">
                <span className="aadhaar-icon" aria-hidden="true" />
                <span className="aadhaar-text">Upload Back side Image</span>
                <span className="aadhaar-cloud" aria-hidden="true" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={onVoterBackChange}
                  disabled={voterUploaded}
                />
              </label>
              {renderDocLink(
                voterBack,
                "voter-back",
                voterBackUploadId ? onDeleteVoterBack : null,
              )}
            </div>

            {voterError ? <p className="upload-error">{voterError}</p> : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onVoterSubmit}
              disabled={voterUploaded}
            >
              Upload
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* pan card page */}
      {currentPage === "Upload_Pan_page" && (
        <section
          className="upload-screen upload-doc-detail"
          aria-label="Page 16 pan upload"
        >
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Documents</h1>
            <p className="upload-subtitle">
              At Least {MIN_DOC_COUNT} Documents <span>*</span>
            </p>

            <div className="doc-select doc-select-single">
              <div className="doc-select-header">Pan CARD</div>
            </div>

            <div className="aadhaar-card">
              <h2>Pan Card</h2>

              <label className="aadhaar-row">
                <span className="aadhaar-icon" aria-hidden="true" />
                <span className="aadhaar-text">Upload Front side Image</span>
                <span className="aadhaar-cloud" aria-hidden="true" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={onPanFrontChange}
                  disabled={panUploaded}
                />
              </label>
              {renderDocLink(
                panFront,
                "pan-front",
                panFrontUploadId ? onDeletePanFront : null,
              )}

              <label className="aadhaar-row">
                <span className="aadhaar-icon" aria-hidden="true" />
                <span className="aadhaar-text">Upload Back side Image</span>
                <span className="aadhaar-cloud" aria-hidden="true" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={onPanBackChange}
                  disabled={panUploaded}
                />
              </label>
              {renderDocLink(
                panBack,
                "pan-back",
                panBackUploadId ? onDeletePanBack : null,
              )}
            </div>

            {panError ? <p className="upload-error">{panError}</p> : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onPanSubmit}
              disabled={panUploaded}
            >
              Upload
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* audition video page */}

      {currentPage === "Upload_Audition_Video_page" && (
        <section className="upload-screen" aria-label="Page 17 audition upload">
          <header className="upload-header">
            <img
              className="upload-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="upload-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="upload-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="upload-body">
            <h1>Upload My Audition Video</h1>

            <label className="upload-dropzone">
              <img
                className="upload-icon"
                src="/Vector.png"
                alt=""
                aria-hidden="true"
              />
              <span className="upload-text">
                Choose your file ( Max Size {MAX_UPLOAD_MB} MB <span>*</span> )
              </span>
              <input
                type="file"
                accept="video/*"
                multiple
                onChange={onAuditionChange}
              />
            </label>

            {auditionFiles.length ? (
              <div className="upload-list">
                {auditionFiles.map((item) => (
                  <button
                    key={`${item.file.name}-${item.file.size}`}
                    type="button"
                    className="upload-file"
                    onClick={() => onPreviewAudition(item)}
                  >
                    <span className="upload-file-icon" aria-hidden="true" />
                    <span className="upload-file-name">{item.file.name}</span>
                  </button>
                ))}
              </div>
            ) : null}

            {auditionError ? (
              <p className="upload-error">{auditionError}</p>
            ) : null}

            <button
              type="button"
              className="upload-submit"
              onClick={onAuditionSubmit}
            >
              Upload
            </button>

            <p className="upload-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}

      {/* bank details */}

      {currentPage === "Bank_details_page" && (
        <section className="bank-screen" aria-label="Page 18 bank details">
          <header className="bank-header">
            <img
              className="bank-logo-left clickable-logo"
              src="/logo.png"
              alt="LiveCircle logo"
              onClick={onLogoClick}
            />
            {avatarUrl ? (
              <img
                className="bank-logo-right clickable-logo"
                src={avatarUrl}
                alt="User avatar"
                onClick={onAvatarClick}
              />
            ) : (
              <div
                className="bank-logo-right empty-avatar"
                onClick={onAvatarClick}
              ></div>
            )}
          </header>

          <div className="bank-body">
            <h1>Bank Details</h1>

            <input
              className="bank-input"
              name="holderName"
              placeholder="Account Holder Name *"
              value={bankForm.holderName}
              onChange={onBankInputChange}
            />
            <input
              className="bank-input"
              name="bankName"
              placeholder="Bank Name *"
              value={bankForm.bankName}
              onChange={onBankInputChange}
            />
            <input
              className="bank-input"
              name="accountNumber"
              placeholder="Account Number *"
              value={bankForm.accountNumber}
              onChange={onBankInputChange}
            />
            <input
              className="bank-input"
              name="ifsc"
              placeholder="IFSC Code *"
              value={bankForm.ifsc}
              onChange={onBankInputChange}
            />

            <select
              className="bank-input bank-select"
              name="accountType"
              value={bankForm.accountType}
              onChange={onBankInputChange}
            >
              <option value="">Select Account Type</option>
              <option value="savings">Savings</option>
              <option value="current">Current</option>
              <option value="salary">Salary</option>
            </select>

            <div className="bank-upload">
              <p>Upload Passbook (Only PDF *)</p>
              <label className="bank-file">
                <span>Choose File</span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={onBankFileChange}
                />
              </label>
              {bankForm.passbook ? (
                <button
                  type="button"
                  className="upload-file upload-file-inline"
                  onClick={onPreviewPassbook}
                >
                  <span className="upload-file-icon" aria-hidden="true" />
                  <span className="upload-file-name">
                    {bankForm.passbook.file.name}
                  </span>
                </button>
              ) : null}
              {bankFileError ? (
                <p className="upload-error">{bankFileError}</p>
              ) : null}
            </div>

            <button
              type="button"
              className="bank-save"
              onClick={onSaveBankDetails}
            >
              Save Bank Details
            </button>

            <p className="bank-footer">
              {FOOTER_BRAND}
              <br />
              All rights reserved
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

// dashboard
