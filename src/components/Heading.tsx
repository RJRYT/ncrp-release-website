import React from "react";

interface HeadingProps {
  kicker: string;
  title: React.ReactNode;
  text?: string;
  action?: React.ReactNode;
}

export function Heading({
  kicker,
  title,
  text,
  action,
}: HeadingProps): React.ReactElement {
  return (
    <div className="section-heading">
      <div>
        <Eyebrow>{kicker}</Eyebrow>
        <h2>{title}</h2>
        {text && <p>{text}</p>}
      </div>
      {action}
    </div>
  );
}

function Eyebrow({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}): React.ReactElement {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <i aria-hidden="true" />
      {children}
    </div>
  );
}
