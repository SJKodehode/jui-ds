import * as React from "react";
export function Section({ children }: React.PropsWithChildren) {
  return <section className="ac-section"><div className="ac-container">{children}</div></section>;
}
