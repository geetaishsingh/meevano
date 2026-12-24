import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import Header from "../components/Common/Header/Header";
import Footer from "../components/Common/Footer/Footer";
import Home from "../components/Home/Home";
import Information from "../components/Information/Information";
import Legal from "../components/Legal/Legal";
import Trust from "../components/Trust/Trust";

function PagePlaceholder({ title }) {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: "80px 24px", textAlign: "center" }}>
      <h1>{title}</h1>
    </main>
  );
}

function Layout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <main style={{ minHeight: "60vh", display: "grid", placeItems: "center", padding: "80px 24px", textAlign: "center" }}>
      <h1>Page not found</h1>
    </main>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/business", element: <PagePlaceholder title="Business" /> },
      { path: "/information", element: <Information /> },
      { path: "/legal", element: <Legal /> },
      { path: "/legal-policies", element: <Legal /> },
      { path: "/services", element: <PagePlaceholder title="Services" /> },
      { path: "/trust", element: <Trust /> },
      { path: "*", element: <NotFound /> },
    ],
  },
]);

export default function Routes() {
  return <RouterProvider router={router} />;
}
