import { Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted">
        <p className="flex items-center gap-1">
          Built with <Heart size={14} className="text-red-500 fill-red-500" />{" "}
          by Biswajit Saha
        </p>
        <p>&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
