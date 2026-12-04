import React from "react";

interface EyebrowProps {
  children: React.ReactNode;
  light?: boolean;
}

export function Eyebrow({
  children,
  light = false,
}: EyebrowProps): React.ReactElement {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <i aria-hidden="true" />
      {children}
    </div>
  );
}
