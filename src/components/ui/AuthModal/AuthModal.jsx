import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { CheckCircle2, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import MeevanoLogo from "../MeevanoLogo/MeevanoLogo";
import "./AuthModal.scss";

export default function AuthModal({ open, mode, onClose }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [focus, setFocus] = useState("Creator / Influencer Website");
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState(null);

  const isOpen = Boolean(open || mode);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 6000);
    return () => clearTimeout(timer);
  }, [toast]);

  const resetForm = () => {
    setName("");
    setEmail("");
    setFocus("Creator / Influencer Website");
    setMessage("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = `Join Meevano Request — ${name}`;
    const body = [
      `Name / Brand: ${name}`,
      `Email: ${email}`,
      `Primary Focus: ${focus}`,
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const mailtoUrl = `mailto:joinmeevano@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=joinmeevano@gmail.com&su=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    const isMobile =
      typeof window !== "undefined" &&
      (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        window.matchMedia("(pointer: coarse)").matches);

    if (isMobile) {
      window.location.href = mailtoUrl;
    } else {
      window.open(gmailUrl, "_blank", "noopener,noreferrer");
    }

    resetForm();
    onClose();
    setToast({
      title: "Inquiry prepared!",
      text: isMobile
        ? "Opening your mail app to send to joinmeevano@gmail.com."
        : "Complete sending in the Gmail tab to joinmeevano@gmail.com.",
      actionUrl: isMobile ? mailtoUrl : gmailUrl,
      actionLabel: isMobile ? "Open Mail App again" : "Open Gmail again",
    });
  };

  const modalContent = (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="auth-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div
              className="auth-modal"
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: "spring", stiffness: 360, damping: 28 }}
            >
              <button
                type="button"
                className="auth-modal__close"
                aria-label="Close modal"
                onClick={onClose}
              >
                <X size={18} />
              </button>

              <div className="auth-modal__header">
                <MeevanoLogo size="sm" />
                <h2 id="auth-modal-title">Join Meevano</h2>
                <p>
                  Fill out your details below and click Send to email our team at
                  joinmeevano@gmail.com.
                </p>
              </div>

              <form className="auth-modal__form" onSubmit={handleSubmit}>
                <label>
                  <span>Full Name or Brand</span>
                  <input
                    type="text"
                    placeholder="e.g. Aria Vance Studio"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Email Address</span>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
                <label>
                  <span>Primary Focus</span>
                  <select
                    value={focus}
                    onChange={(e) => setFocus(e.target.value)}
                  >
                    <option value="Creator / Influencer Website">
                      Creator / Influencer Website
                    </option>
                    <option value="Professional Portfolio">
                      Professional Portfolio
                    </option>
                    <option value="Business / Brand Presence">
                      Business / Brand Presence
                    </option>
                    <option value="E-commerce & Bookings">
                      E-commerce &amp; Bookings
                    </option>
                  </select>
                </label>
                <label>
                  <span>Message (Optional)</span>
                  <textarea
                    rows={3}
                    placeholder="Tell us what you want to build..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </label>
                <button type="submit" className="btn btn-accent">
                  <Send size={16} aria-hidden="true" />
                  <span>Send</span>
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            className="app-toast is-success"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 28 }}
          >
            <CheckCircle2 size={20} aria-hidden="true" />
            <div className="app-toast__body">
              <strong>{toast.title}</strong>
              <span>{toast.text}</span>
              {toast.actionUrl && (
                <a
                  className="app-toast__link"
                  href={toast.actionUrl}
                  target={toast.actionUrl.startsWith("mailto:") ? undefined : "_blank"}
                  rel={toast.actionUrl.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                >
                  {toast.actionLabel || "Open Email"}
                </a>
              )}
            </div>
            <button
              type="button"
              className="app-toast__close"
              aria-label="Dismiss notification"
              onClick={() => setToast(null)}
            >
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
