import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";

const Home = lazy(() => import("../pages/Home/Home"));
const Business = lazy(() => import("../pages/Business/Business"));
const Information = lazy(() => import("../pages/Information/Information"));
const Legal = lazy(() => import("../pages/Legal/Legal"));
const Services = lazy(() => import("../pages/Services/Services"));
const Trust = lazy(() => import("../pages/Trust/Trust"));
const NotFound = lazy(() => import("../pages/NotFound/NotFound"));

function PageFallback() {
  return (
    <main
      style={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center",
        color: "var(--ink-soft)",
        fontSize: "14px",
        fontWeight: 600,
      }}
      aria-busy="true"
    >
      Loading…
    </main>
  );
}

const withSuspense = (Component) => (
  <Suspense fallback={<PageFallback />}>
    <Component />
  </Suspense>
);

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: "/", element: withSuspense(Home) },
      { path: "/business", element: withSuspense(Business) },
      { path: "/information", element: withSuspense(Information) },
      { path: "/legal", element: withSuspense(Legal) },
      { path: "/legal-policies", element: withSuspense(Legal) },
      { path: "/services", element: withSuspense(Services) },
      { path: "/trust", element: withSuspense(Trust) },
      { path: "*", element: withSuspense(NotFound) },
    ],
  },
]);

export default function Routes() {
  return <RouterProvider router={router} />;
}
