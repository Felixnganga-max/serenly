import React from "react";

export default function SectionHead({ tagline, title, children }) {
  return (
    <div className="sf-head">
      <p className="sf-script">{tagline}</p>
      <h2 className="sf-h2">{title}</h2>
      {children}
    </div>
  );
}