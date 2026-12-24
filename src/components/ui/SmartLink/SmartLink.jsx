import { Link } from "react-router-dom";

/**
 * Renders a React Router Link for internal routes and a standard anchor
 * for hash links, mailto links, or external URLs.
 */
export default function SmartLink({ to, children, ...props }) {
  const isExternalOrHash =
    !to ||
    to.startsWith("#") ||
    to.startsWith("mailto:") ||
    to.startsWith("http://") ||
    to.startsWith("https://");

  if (isExternalOrHash) {
    const isHttp = to?.startsWith("http://") || to?.startsWith("https://");
    return (
      <a
        href={to}
        {...(isHttp ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link to={to} {...props}>
      {children}
    </Link>
  );
}
