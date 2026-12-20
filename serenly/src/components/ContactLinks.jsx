import React from "react";
import { callLink, whatsappLink } from "../lib/links";
import { track } from "../lib/track";

export function CallLink({ section, className = "", children }) {
  return (
    <a href={callLink} className={className} onClick={() => track("click_call", section)}>
      {children}
    </a>
  );
}

export function WhatsAppLink({ section, message, className = "", children }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={() => track("click_whatsapp", section)}
    >
      {children}
    </a>
  );
}