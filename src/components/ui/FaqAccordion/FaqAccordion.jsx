import { useState } from "react";
import { ChevronDown } from "lucide-react";
import "./FaqAccordion.scss";

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="ui-faq">
      {items.map((item, index) => {
        const isOpen = index === openIndex;
        return (
          <div className={`ui-faq__item${isOpen ? " is-open" : ""}`} key={item.question}>
            <button
              type="button"
              className="ui-faq__trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span>{item.question}</span>
              <ChevronDown size={18} aria-hidden="true" />
            </button>
            {isOpen && <p className="ui-faq__answer">{item.answer}</p>}
          </div>
        );
      })}
    </div>
  );
}
