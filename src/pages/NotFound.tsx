import React from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "../components/Link";

export function NotFound(): React.ReactElement {
  return (
    <main className="not-found" id="main-content">
      <span>404</span>
      <h1>Lost in the city?</h1>
      <p>This page isn't on the map.</p>
      <Link href="/" className="button button-accent">
        Back to home <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </main>
  );
}
