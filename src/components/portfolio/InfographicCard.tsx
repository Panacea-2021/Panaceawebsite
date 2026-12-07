import React from "react";

const colorMap: Record<string, { panel: string; light: string; shadow: string }> = {
  deepblue: { panel: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)", light: "linear-gradient(135deg, #eff6ff 0%, #f0f7ff 100%)", shadow: "0 10px 30px rgba(37,99,235,0.22)" },
  deepteal: { panel: "linear-gradient(135deg, #0d9488 0%, #0f766e 100%)", light: "linear-gradient(135deg, #f0fdfa 0%, #f5fffd 100%)", shadow: "0 10px 30px rgba(13,148,136,0.22)" },
  blue: { panel: "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)", light: "linear-gradient(135deg, #eff6ff 0%, #f8fafc 100%)", shadow: "0 10px 30px rgba(37,99,235,0.18)" },
  orange: { panel: "linear-gradient(135deg, #ea580c 0%, #f97316 100%)", light: "linear-gradient(135deg, #fff7ed 0%, #fffbf5 100%)", shadow: "0 10px 30px rgba(234,88,12,0.18)" },
  teal: { panel: "linear-gradient(135deg, #0d9488 0%, #14b8a6 100%)", light: "linear-gradient(135deg, #f0fdfa 0%, #f8fafc 100%)", shadow: "0 10px 30px rgba(13,148,136,0.18)" },
  pink: { panel: "linear-gradient(135deg, #db2777 0%, #ec4899 100%)", light: "linear-gradient(135deg, #fdf2f8 0%, #fff7fb 100%)", shadow: "0 10px 30px rgba(219,39,119,0.18)" },
  purple: { panel: "linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%)", light: "linear-gradient(135deg, #f5f3ff 0%, #faf9ff 100%)", shadow: "0 10px 30px rgba(124,58,237,0.18)" },
  coral: { panel: "linear-gradient(135deg, #f43f5e 0%, #fb7185 100%)", light: "linear-gradient(135deg, #fff1f2 0%, #fff7f8 100%)", shadow: "0 10px 30px rgba(244,63,94,0.18)" },
};

export default function InfographicCard({
  color = "blue",
  number,
  icon,
  title,
  eyebrow,
  children,
}: {
  color?: string;
  number: string;
  icon?: React.ReactNode;
  title: string;
  eyebrow?: string;
  children: React.ReactNode;
}) {
  const c = colorMap[color] ?? colorMap.blue;
  return (
    <div
      className="relative overflow-hidden rounded-2xl shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
      style={{ background: c.light, boxShadow: c.shadow }}
    >
      <div className="flex min-h-[100px]">
        {/* Number panel with angled right edge */}
        <div
          className="relative flex w-[80px] shrink-0 flex-col items-center justify-center text-white md:w-[88px]"
          style={{
            background: c.panel,
            clipPath: "polygon(0 0, 100% 0, 78% 100%, 0 100%)",
          }}
        >
          <span className="text-[26px] font-black leading-none tracking-tight md:text-[30px]">{number}</span>
          {icon && (
            <span className="mt-1 flex h-5 w-5 items-center justify-center rounded-full bg-white/25">
              {icon}
            </span>
          )}
        </div>
        {/* Content */}
        <div className="flex flex-1 flex-col justify-center px-5 py-1.5 md:px-6">
          {eyebrow && (
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-slate-500 md:text-[11px]">{eyebrow}</p>
          )}
          <h3 className="mt-0.5 text-[17px] font-black leading-tight tracking-tight text-slate-900 md:text-[19px]">{title}</h3>
          <div className="mt-1 text-[13px] leading-snug text-slate-600 md:text-[14px]">{children}</div>
        </div>
      </div>
    </div>
  );
}
