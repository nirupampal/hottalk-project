import { createContext, useContext, useMemo } from "react";

const UserRouterContext = createContext(null);

export function UserRouterProvider({ children, location, navigate }) {
  const value = useMemo(
    () => ({
      location,
      navigate,
    }),
    [location, navigate]
  );

  return <UserRouterContext.Provider value={value}>{children}</UserRouterContext.Provider>;
}

function useUserRouterContext() {
  const context = useContext(UserRouterContext);

  if (!context) {
    throw new Error("User router hooks must be used inside UserRouterProvider.");
  }

  return context;
}

export function useNavigate() {
  return useUserRouterContext().navigate;
}

export function useLocation() {
  return useUserRouterContext().location;
}
