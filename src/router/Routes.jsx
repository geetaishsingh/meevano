import { createBrowserRouter, RouterProvider, useRouteError } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Business from "../pages/Business/Business";
import Home from "../pages/Home/Home";
import Information from "../pages/Information/Information";
import Legal from "../pages/Legal/Legal";
import NotFound from "../pages/NotFound/NotFound";
import Services from "../pages/Services/Services";
import Trust from "../pages/Trust/Trust";

function RouteError() {
  const error = useRouteError();

  return (
    <main
      style={{
        minHeight: "65vh",
        display: "grid",
        placeItems: "center",
        padding: "48px 20px",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "440px", display: "grid", gap: "14px", justifyItems: "center" }}>
        <h1 style={{ margin: 0, fontFamily: "var(--font-display)", fontSize: "32px" }}>
          Something went wrong
        </h1>
        <p style={{ margin: 0, color: "var(--ink-soft)", fontSize: "15px" }}>
          {error?.message || "An unexpected error occurred. Please reload the page."}
        </p>
        <div style={{ display: "flex", gap: "10px", marginTop: "6px" }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => window.location.reload()}
          >
            Reload Page
          </button>
          <a className="btn btn-secondary" href="/">
            Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    errorElement: <RouteError />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/business", element: <Business /> },
      { path: "/information", element: <Information /> },
      { path: "/legal", element: <Legal /> },
      { path: "/legal-policies", element: <Legal /> },
      { path: "/services", element: <Services /> },
      { path: "/trust", element: <Trust /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function Routes() {
  return <RouterProvider router={router} />;
}
