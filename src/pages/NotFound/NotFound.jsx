import { ArrowLeft, Compass } from "lucide-react";
import SmartLink from "../../components/ui/SmartLink/SmartLink";
import "./NotFound.scss";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <div className="not-found-page__card">
        <div className="not-found-page__icon" aria-hidden="true">
          <Compass size={32} />
        </div>
        <span>404</span>
        <h1>Page not found</h1>
        <p>
          The page you are looking for doesn&apos;t exist or may have been moved.
        </p>
        <SmartLink className="btn btn-primary" to="/">
          <ArrowLeft size={17} aria-hidden="true" />
          <span>Back to home</span>
        </SmartLink>
      </div>
    </main>
  );
}
