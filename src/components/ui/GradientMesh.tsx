"use client";

export function GradientMesh() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10">
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full opacity-20 dark:opacity-15 animate-blob-morph"
        style={{
          background:
            "radial-gradient(circle, #6366f1 0%, transparent 70%)",
          animationDelay: "0s",
          animationDuration: "8s",
        }}
      />
      <div
        className="absolute top-[20%] right-[-10%] w-[50%] h-[50%] rounded-full opacity-20 dark:opacity-15 animate-blob-morph"
        style={{
          background:
            "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
          animationDelay: "-2s",
          animationDuration: "10s",
        }}
      />
      <div
        className="absolute bottom-[-10%] left-[20%] w-[45%] h-[45%] rounded-full opacity-15 dark:opacity-10 animate-blob-morph"
        style={{
          background:
            "radial-gradient(circle, #22d3ee 0%, transparent 70%)",
          animationDelay: "-4s",
          animationDuration: "12s",
        }}
      />
    </div>
  );
}
