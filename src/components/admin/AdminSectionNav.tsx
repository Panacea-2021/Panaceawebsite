import Link from "next/link";

const LINKS = [
  { href: "/admin/blogs", label: "Blogs" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/careers", label: "Careers" },
];

export default function AdminSectionNav({ current }: { current: string }) {
  return (
    <nav className="flex flex-wrap gap-2" aria-label="Admin sections">
      {LINKS.map((link) => {
        const active = link.href === current;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`inline-flex h-10 items-center rounded-xl px-4 text-sm font-semibold ${
              active
                ? "bg-[#0B4F8A] text-white"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
