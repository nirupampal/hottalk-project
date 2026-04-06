import { useCallback, useEffect, useMemo } from "react";
import UserAccountPage from "./pages2/UserAccountPage.jsx";
import UserBioPage from "./pages2/UserBioPage.jsx";
import UserChatbotPage from "./pages2/UserChatbotPage.jsx";
import UserEditPage from "./pages2/UserEditPage.jsx";
import UserFaqPage from "./pages2/UserFaqPage.jsx";
import UserForgotPasswordPage from "./pages2/UserForgotPasswordPage.jsx";
import UserHomePage from "./pages2/UserHomePage.jsx";
import UserLoadingPage from "./pages2/UserLoadingPage.jsx";
import UserLoginPage from "./pages2/UserLoginPage.jsx";
import UserMessagePage from "./pages2/UserMessagePage.jsx";
import UserOtpVerificationPage from "./pages2/UserOtpVerificationPage.jsx";
import UserRechargePage from "./pages2/UserRechargePage.jsx";
import UserReportPage from "./pages2/UserReportPage.jsx";
import UserSignupPage from "./pages2/UserSignupPage.jsx";
import accountUserCssText from "./styles/account-user.css?inline";
import bioUserCssText from "./styles/bio-user.css?inline";
import editUserCssText from "./styles/edit-user.css?inline";
import faqUserCssText from "./styles/faq-user.css?inline";
import homeUserCssText from "./styles/home-user.css?inline";
import loadingUserCssText from "./styles/loading-user.css?inline";
import loginUserCssText from "./styles/login-user.css?inline";
import messageUserCssText from "./styles/message-user.css?inline";
import rechargeUserCssText from "./styles/recharge-user.css?inline";
import reportUserCssText from "./styles/report-user.css?inline";
import videoCallUserCssText from "./styles/video-call-user.css?inline";
// import { hasStoredUserToken, userAuthAPI } from "./userApi.js";
import { hasStoredUserToken, userAuthAPI } from "./utils/userApi.js";
import { UserRouterProvider } from "./userRouter.jsx";

const USER_BASE_PATH = "/user";

const USER_ROUTES = {
  "/": UserLoginPage,
  "/account": UserAccountPage,
  "/bio": UserBioPage,
  "/chatbot": UserChatbotPage,
  "/edit": UserEditPage,
  "/faq": UserFaqPage,
  "/forgot-password": UserForgotPasswordPage,
  "/home": UserHomePage,
  "/loading": UserLoadingPage,
  "/login": UserLoginPage,
  "/message": UserMessagePage,
  "/recharge": UserRechargePage,
  "/report": UserReportPage,
  "/signup": UserSignupPage,
  "/verify-otp": UserOtpVerificationPage,
};

const USER_ROUTE_STYLE_URLS = {
  "/": [loginUserCssText],
  "/account": [accountUserCssText],
  "/bio": [bioUserCssText, videoCallUserCssText],
  "/chatbot": [messageUserCssText],
  "/edit": [editUserCssText],
  "/faq": [faqUserCssText],
  "/forgot-password": [loginUserCssText],
  "/home": [homeUserCssText, videoCallUserCssText],
  "/loading": [loadingUserCssText],
  "/login": [loginUserCssText],
  "/message": [messageUserCssText],
  // Recharge intentionally reuses the home header and bottom-nav styles.
  "/recharge": [homeUserCssText, rechargeUserCssText],
  "/report": [reportUserCssText],
  "/signup": [loginUserCssText],
  "/verify-otp": [loginUserCssText],
};

const normalizePathSegment = (pathname) => {
  if (!pathname || pathname === "/") {
    return "/";
  }

  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
};

const normalizeUserPath = (pathname) => {
  const normalizedPath = normalizePathSegment(pathname);

  if (normalizedPath === USER_BASE_PATH) {
    return "/";
  }

  if (normalizedPath.startsWith(`${USER_BASE_PATH}/`)) {
    return normalizedPath.slice(USER_BASE_PATH.length);
  }

  return normalizedPath;
};

const normalizeUserDestination = (to) => {
  if (!to || to === "/") {
    return USER_BASE_PATH;
  }

  if (to.startsWith(USER_BASE_PATH)) {
    return normalizePathSegment(to);
  }

  const nextPath = to.startsWith("/") ? to : `/${to}`;
  return normalizePathSegment(`${USER_BASE_PATH}${nextPath}`);
};

export default function UserApp({ pathname, navigationState, onNavigate }) {
  const userPath = useMemo(() => normalizeUserPath(pathname), [pathname]);
  const activeStyleTexts = useMemo(
    () => USER_ROUTE_STYLE_URLS[userPath] ?? USER_ROUTE_STYLE_URLS["/"],
    [userPath],
  );

  const location = useMemo(
    () => ({
      hash: window.location.hash,
      pathname: userPath,
      search: window.location.search,
      state: navigationState?.locationState ?? null,
    }),
    [navigationState, userPath],
  );

  const navigate = useCallback(
    (to, options = {}) => {
      if (typeof to === "number") {
        window.history.go(to);
        return;
      }

      onNavigate(normalizeUserDestination(String(to)), options);
    },
    [onNavigate],
  );

  const ActivePage = USER_ROUTES[userPath] ?? UserLoginPage;

  useEffect(() => {
    if (!hasStoredUserToken()) {
      return undefined;
    }

    const syncPresence = () => {
      userAuthAPI.heartbeatPresence().catch(() => {});
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        syncPresence();
      }
    };

    syncPresence();

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [userPath]);

  return (
    <>
      {activeStyleTexts.map((cssText, index) => (
        <style
          key={`${userPath}-${index}`}
          data-hottalk-user-style="true"
          dangerouslySetInnerHTML={{ __html: cssText }}
        />
      ))}
      <UserRouterProvider location={location} navigate={navigate}>
        <ActivePage />
      </UserRouterProvider>
    </>
  );
}
