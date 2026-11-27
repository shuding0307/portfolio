import type { Metadata } from "next";
import { RootShell } from "@/components/RootShell";

export const metadata: Metadata = { title: "404 · Suhyeon Lee" };

export default function GlobalNotFound() {
  return (
    <RootShell lang="en">
      <div className="site">
        <div className="pf">
          <footer className="foot">
            <div className="wrap" style={{ minHeight: "80vh", alignContent: "center" }}>
              <h2>
                Page not <span className="hl">found.</span>
              </h2>
              <div className="links">
                <a href="/frontend">Frontend</a>
                <a href="/pm">Tech PM</a>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </RootShell>
  );
}
