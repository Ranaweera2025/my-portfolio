
import { ArrowUp } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950/60 border-t border-white/[0.08] px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-5">

        <div>
          <h3 className="text-xl font-bold text-white">
            KR<span className="accent-text">.</span>
          </h3>

          <p className="text-gray-500 text-sm mt-2">
            © {new Date().getFullYear()} Kavishka Ranaweera.
            All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/Ranaweera2025"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-slate-400 hover:text-blue-300 transition"
          >
            <span className="text-sm font-bold">GH</span>
          </a>

          <a
            href="https://www.linkedin.com/in/kavishka-ranaweera-291846401/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-slate-400 hover:text-blue-300 transition"
          >
            <span className="text-sm font-bold">in</span>
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="primary-button w-10 h-10 rounded-xl flex items-center justify-center"
          >
            <ArrowUp size={20} />
          </a>
        </div>

      </div>
    </footer>
  );
}
