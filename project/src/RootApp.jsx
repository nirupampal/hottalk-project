// import { useCallback, useEffect, useMemo, useState } from "react";
// import App from "./App.jsx";
// import Login from "./pages/Login.jsx";
// import DashboardAdmin from "./pages/DashboardAdmin.jsx";
// import DashboardAgency from "./pages/DashboardAgency.jsx";
// import UserApp from "./UserApp.jsx";
// import { ROOT_NAVIGATE_EVENT } from "./rootNavigation.js";

// const DASHBOARD_SESSION_KEY = "hottalk-dashboard-session";
// const PORTAL_LOGIN_GUARD_KEY = "portalLoginGuard";
// const APP_ENTRY_PATH = "/";

// const rolePages = {
//   admin: {
//     dashboard: "/admin/dashboard",
//     storage: "/admin/storage",
//     messages: "/admin/messages",
//     login: "/admin"
//   },
//   agency: {
//     dashboard: "/agency/dashboard",
//     storage: "/agency/storage",
//     messages: "/agency/messages",
//     login: "/agency"
//   }
// };

// const normalizePath = (pathname) => {
//   if (!pathname) return "/";
//   const trimmed = pathname.replace(/\/+$/, "");
//   return trimmed || "/";
// };

// const getPortalRoleFromPath = (pathname) => {
//   if (pathname === "/admin" || pathname.startsWith("/admin/")) {
//     return "admin";
//   }
//   if (pathname === "/agency" || pathname.startsWith("/agency/")) {
//     return "agency";
//   }
//   return null;
// };

// const getPagesForRole = (role) => rolePages[role] || rolePages.admin;

// const readDashboardSession = () => {
//   try {
//     const stored = window.sessionStorage.getItem(DASHBOARD_SESSION_KEY);
//     if (!stored) return null;
//     const parsed = JSON.parse(stored);
//     if (!parsed?.role || !parsed?.email) {
//       return null;
//     }
//     return parsed;
//   } catch {
//     return null;
//   }
// };

// const writeDashboardSession = (user) => {
//   const sessionUser = {
//     role: user.role,
//     email: user.email,
//     dashboardRole: user.dashboardRole,
//     label: user.label
//   };
//   try {
//     window.sessionStorage.setItem(DASHBOARD_SESSION_KEY, JSON.stringify(sessionUser));
//   } catch {
//     // Ignore storage failures and continue with in-memory auth.
//   }
//   return sessionUser;
// };

// const clearDashboardSession = () => {
//   try {
//     window.sessionStorage.removeItem(DASHBOARD_SESSION_KEY);
//   } catch {
//     // Ignore storage failures.
//   }
// };

// function RootApp() {
//   const [pathname, setPathname] = useState(() => normalizePath(window.location.pathname));
//   const [historyState, setHistoryState] = useState(() => window.history.state ?? null);
//   const [authUser, setAuthUser] = useState(() => readDashboardSession());
//   const [selectedUser, setSelectedUser] = useState(null);

//   const portalRole = useMemo(() => getPortalRoleFromPath(pathname), [pathname]);
//   const isUserPath = useMemo(() => pathname === "/user" || pathname.startsWith("/user/"), [pathname]);

//   const navigatePath = useCallback((nextPath, options = {}) => {
//     const normalizedPath = normalizePath(nextPath);
//     const { replace = false, state = null } = options;
//     const nextState = {
//       locationState: state,
//       pathname: normalizedPath,
//     };

//     if (replace) {
//       window.history.replaceState(nextState, "", normalizedPath);
//     } else {
//       window.history.pushState(nextState, "", normalizedPath);
//     }

//     setPathname(normalizedPath);
//     setHistoryState(nextState);
//   }, []);

//   useEffect(() => {
//     const onPopState = () => {
//       setPathname(normalizePath(window.location.pathname));
//       setHistoryState(window.history.state ?? null);
//     };

//     const onRootNavigate = (event) => {
//       const nextPath = event.detail?.path;
//       if (typeof nextPath === "string" && nextPath.trim()) {
//         navigatePath(nextPath, {
//           replace: Boolean(event.detail?.replace),
//           state: event.detail?.state ?? null,
//         });
//       }
//     };

//     window.addEventListener("popstate", onPopState);
//     window.addEventListener(ROOT_NAVIGATE_EVENT, onRootNavigate);

//     return () => {
//       window.removeEventListener("popstate", onPopState);
//       window.removeEventListener(ROOT_NAVIGATE_EVENT, onRootNavigate);
//     };
//   }, [navigatePath]);

//   useEffect(() => {
//     if (!portalRole) {
//       setSelectedUser(null);
//       return;
//     }

//     if (authUser?.role && authUser.role !== portalRole) {
//       setSelectedUser(null);
//     }
//   }, [authUser?.role, portalRole]);

//   useEffect(() => {
//     if (!portalRole || authUser?.role !== portalRole) {
//       return;
//     }

//     if (pathname.endsWith("/storage") && !selectedUser) {
//       navigatePath(getPagesForRole(portalRole).dashboard, { replace: true });
//     }
//   }, [authUser?.role, navigatePath, pathname, portalRole, selectedUser]);

//   useEffect(() => {
//     if (!portalRole || authUser?.role === portalRole) {
//       return undefined;
//     }

//     if (!window.history.state?.[PORTAL_LOGIN_GUARD_KEY]) {
//       const nextState = {
//         ...(window.history.state || {}),
//         [PORTAL_LOGIN_GUARD_KEY]: true,
//       };
//       window.history.pushState(nextState, "", pathname);
//     }

//     const onPortalLoginBack = (event) => {
//       const nextPath = normalizePath(window.location.pathname);
//       const nextPortalRole = getPortalRoleFromPath(nextPath);

//       if (nextPortalRole !== portalRole) {
//         return;
//       }

//       if (event.state?.[PORTAL_LOGIN_GUARD_KEY]) {
//         return;
//       }

//       navigatePath(APP_ENTRY_PATH, { replace: true });
//     };

//     window.addEventListener("popstate", onPortalLoginBack);

//     return () => {
//       window.removeEventListener("popstate", onPortalLoginBack);
//     };
//   }, [authUser?.role, navigatePath, pathname, portalRole]);

//   if (isUserPath) {
//     return <UserApp pathname={pathname} navigationState={historyState} onNavigate={navigatePath} />;
//   }

//   if (!portalRole) {
//     return <App />;
//   }

//   if (authUser?.role !== portalRole) {
//     return (
//       <Login
//         initialRole={portalRole}
//         onSuccess={(user) => {
//           const sessionUser = writeDashboardSession(user);
//           setAuthUser(sessionUser);
//           setSelectedUser(null);
//           navigatePath(getPagesForRole(user.role).dashboard, { replace: true });
//         }}
//       />
//     );
//   }

//   const pages = getPagesForRole(authUser.role);
//   const ActiveDashboard = authUser.role === "agency" ? DashboardAgency : DashboardAdmin;

//   return (
//     <ActiveDashboard
//       authUser={authUser}
//       view={pathname === pages.storage ? "storage" : pathname === pages.messages ? "messages" : "dashboard"}
//       selectedUser={selectedUser}
//       onShowUser={(user) => {
//         setSelectedUser(user);
//         navigatePath(pages.storage);
//       }}
//       onOpenMessages={() => {
//         navigatePath(pages.messages);
//       }}
//       onBackToMembers={() => {
//         setSelectedUser(null);
//         navigatePath(pages.dashboard);
//       }}
//       onLogout={() => {
//         const loginPath = pages.login;
//         clearDashboardSession();
//         setAuthUser(null);
//         setSelectedUser(null);
//         navigatePath(loginPath, { replace: true });
//       }}
//     />
//   );
// }

// export default RootApp;

//v2
import { useCallback, useEffect, useMemo, useState } from "react";
import App from "./App.jsx";
import Login from "./pages/Login.jsx";
import DashboardAdmin from "./pages/DashboardAdmin.jsx";
import DashboardAgency from "./pages/DashboardAgency.jsx";
import UserApp from "./UserApp.jsx";
import { ROOT_NAVIGATE_EVENT } from "./rootNavigation.js";

const DASHBOARD_SESSION_KEY = "hottalk-dashboard-session";
const PORTAL_LOGIN_GUARD_KEY = "portalLoginGuard";
const APP_ENTRY_PATH = "/";

const rolePages = {
  admin: {
    dashboard: "/admin/dashboard",
    storage: "/admin/storage",
    messages: "/admin/messages",
    login: "/admin",
  },
  agency: {
    dashboard: "/agency/dashboard",
    storage: "/agency/storage",
    messages: "/agency/messages",
    login: "/agency",
  },
};

const normalizePath = (pathname) => {
  if (!pathname) return "/";
  const trimmed = pathname.replace(/\/+$/, "");
  return trimmed || "/";
};

const getPortalRoleFromPath = (pathname) => {
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    return "admin";
  }
  if (pathname === "/agency" || pathname.startsWith("/agency/")) {
    return "agency";
  }
  return null;
};

const getPagesForRole = (role) => rolePages[role] || rolePages.admin;

const readDashboardSession = () => {
  try {
    const stored = window.sessionStorage.getItem(DASHBOARD_SESSION_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored);
    if (!parsed?.role || !parsed?.email) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
};

const writeDashboardSession = (user) => {
  const sessionUser = {
    // ✅ FIX: Save _id so HostVideoCallListener gets the real MongoDB ObjectId.
    // Without this, hostId falls back to email → socket room mismatch → no incoming calls.
    _id: user._id || user.id || "",
    role: user.role,
    email: user.email,
    dashboardRole: user.dashboardRole,
    label: user.label,
  };
  try {
    window.sessionStorage.setItem(
      DASHBOARD_SESSION_KEY,
      JSON.stringify(sessionUser),
    );
  } catch {
    // Ignore storage failures and continue with in-memory auth.
  }
  return sessionUser;
};

const clearDashboardSession = () => {
  try {
    window.sessionStorage.removeItem(DASHBOARD_SESSION_KEY);
  } catch {
    // Ignore storage failures.
  }
};

function RootApp() {
  const [pathname, setPathname] = useState(() =>
    normalizePath(window.location.pathname),
  );
  const [historyState, setHistoryState] = useState(
    () => window.history.state ?? null,
  );
  const [authUser, setAuthUser] = useState(() => readDashboardSession());
  const [selectedUser, setSelectedUser] = useState(null);

  const portalRole = useMemo(() => getPortalRoleFromPath(pathname), [pathname]);
  const isUserPath = useMemo(
    () => pathname === "/user" || pathname.startsWith("/user/"),
    [pathname],
  );

  const navigatePath = useCallback((nextPath, options = {}) => {
    const normalizedPath = normalizePath(nextPath);
    const { replace = false, state = null } = options;
    const nextState = {
      locationState: state,
      pathname: normalizedPath,
    };

    if (replace) {
      window.history.replaceState(nextState, "", normalizedPath);
    } else {
      window.history.pushState(nextState, "", normalizedPath);
    }

    setPathname(normalizedPath);
    setHistoryState(nextState);
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePath(window.location.pathname));
      setHistoryState(window.history.state ?? null);
    };

    const onRootNavigate = (event) => {
      const nextPath = event.detail?.path;
      if (typeof nextPath === "string" && nextPath.trim()) {
        navigatePath(nextPath, {
          replace: Boolean(event.detail?.replace),
          state: event.detail?.state ?? null,
        });
      }
    };

    window.addEventListener("popstate", onPopState);
    window.addEventListener(ROOT_NAVIGATE_EVENT, onRootNavigate);

    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener(ROOT_NAVIGATE_EVENT, onRootNavigate);
    };
  }, [navigatePath]);

  useEffect(() => {
    if (!portalRole) {
      setSelectedUser(null);
      return;
    }

    if (authUser?.role && authUser.role !== portalRole) {
      setSelectedUser(null);
    }
  }, [authUser?.role, portalRole]);

  useEffect(() => {
    if (!portalRole || authUser?.role !== portalRole) {
      return;
    }

    if (pathname.endsWith("/storage") && !selectedUser) {
      navigatePath(getPagesForRole(portalRole).dashboard, { replace: true });
    }
  }, [authUser?.role, navigatePath, pathname, portalRole, selectedUser]);

  useEffect(() => {
    if (!portalRole || authUser?.role === portalRole) {
      return undefined;
    }

    if (!window.history.state?.[PORTAL_LOGIN_GUARD_KEY]) {
      const nextState = {
        ...(window.history.state || {}),
        [PORTAL_LOGIN_GUARD_KEY]: true,
      };
      window.history.pushState(nextState, "", pathname);
    }

    const onPortalLoginBack = (event) => {
      const nextPath = normalizePath(window.location.pathname);
      const nextPortalRole = getPortalRoleFromPath(nextPath);

      if (nextPortalRole !== portalRole) {
        return;
      }

      if (event.state?.[PORTAL_LOGIN_GUARD_KEY]) {
        return;
      }

      navigatePath(APP_ENTRY_PATH, { replace: true });
    };

    window.addEventListener("popstate", onPortalLoginBack);

    return () => {
      window.removeEventListener("popstate", onPortalLoginBack);
    };
  }, [authUser?.role, navigatePath, pathname, portalRole]);

  if (isUserPath) {
    return (
      <UserApp
        pathname={pathname}
        navigationState={historyState}
        onNavigate={navigatePath}
      />
    );
  }

  if (!portalRole) {
    return <App />;
  }

  if (authUser?.role !== portalRole) {
    return (
      <Login
        initialRole={portalRole}
        onSuccess={(user) => {
          const sessionUser = writeDashboardSession(user);
          setAuthUser(sessionUser);
          setSelectedUser(null);
          navigatePath(getPagesForRole(user.role).dashboard, { replace: true });
        }}
      />
    );
  }

  const pages = getPagesForRole(authUser.role);
  const ActiveDashboard =
    authUser.role === "agency" ? DashboardAgency : DashboardAdmin;

  return (
    <ActiveDashboard
      authUser={authUser}
      view={
        pathname === pages.storage
          ? "storage"
          : pathname === pages.messages
            ? "messages"
            : "dashboard"
      }
      selectedUser={selectedUser}
      onShowUser={(user) => {
        setSelectedUser(user);
        navigatePath(pages.storage);
      }}
      onOpenMessages={() => {
        navigatePath(pages.messages);
      }}
      onBackToMembers={() => {
        setSelectedUser(null);
        navigatePath(pages.dashboard);
      }}
      onLogout={() => {
        const loginPath = pages.login;
        clearDashboardSession();
        setAuthUser(null);
        setSelectedUser(null);
        navigatePath(loginPath, { replace: true });
      }}
    />
  );
}

export default RootApp;
