import * as React from "react";
export function Footer({ left, right }: { left: React.ReactNode; right?: React.ReactNode }) {
  return (
    <footer className="ac-footer">
      <div className="ac-container" style={{display:"flex",justifyContent:"space-between",gap:"1rem",flexWrap:"wrap"}}>
        <div>{left}</div><div>{right}</div>
      </div>
    </footer>
  );
}
