"use client";

import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

interface NavItem {
  id: string;
  label: string;
  children?: { id: string; label: string }[];
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: "Inicio" },
  { id: "work", label: "Proyectos" },
  { id: "experience", label: "Experiencia" },
  {
    id: "about",
    label: "Sobre mí",
    children: [
      { id: "about-me", label: "¿Quién soy?" },
      { id: "education", label: "Educación" },
      { id: "tech", label: "Habilidades" },
      { id: "community", label: "Comunidades" },
    ],
  },
  { id: "contact", label: "Contacto" },
];

export const Header = () => {
  const isScrollingRef = useRef(false);
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  // Al cerrar el menú, las sub-secciones vuelven a quedar plegadas
  useEffect(() => {
    if (!menuOpen) setExpandedId(null);
  }, [menuOpen]);

  // Cerrar el menú mobile con Escape o al pasar a escritorio
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.id))
      .filter(Boolean) as HTMLElement[];

    if (!sections.length) return;

    const setActiveFromEntries = (entries: IntersectionObserverEntry[]) => {
      if (isScrollingRef.current) return;
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveId(visible.target.id);
    };

    const observer = new IntersectionObserver(setActiveFromEntries, {
      threshold: [0.3, 0.6],
    });

    sections.forEach((s) => observer.observe(s));

    // initial check (center of viewport)
    const center = window.scrollY + window.innerHeight / 2;
    const initial = sections.find((s) => {
      const top = s.offsetTop;
      const bottom = top + s.offsetHeight;
      return center >= top && center <= bottom;
    });
    if (initial) setActiveId(initial.id);

    const onScroll = () => {
      if (isScrollingRef.current) return;
      const center = window.scrollY + window.innerHeight / 2;
      const sec = sections.find((s) => {
        const top = s.offsetTop;
        const bottom = top + s.offsetHeight;
        return center >= top && center <= bottom;
      });
      if (sec) setActiveId(sec.id);
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // sectionId: la sección principal que queda activa en el menú
  const scrollTo = (e: React.MouseEvent, targetId: string, sectionId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;
    isScrollingRef.current = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveId(sectionId);
    setMenuOpen(false);
    (e.currentTarget as HTMLElement).blur();
    setTimeout(() => {
      isScrollingRef.current = false;
      window.history.replaceState(null, "", `#${targetId}`);
    }, 800);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 bg-black/80 backdrop-blur-md border-b border-white/10">
      {/* Logo y links alineados a los bordes del contenido (max-w-6xl) */}
      <div className="max-w-6xl mx-auto h-14 lg:h-auto flex items-center justify-between">
        <a
          href="#hero"
          onClick={(e) => scrollTo(e, "hero", "hero")}
          aria-label="jujedev, ir al inicio"
          className="flex items-center opacity-90 hover:opacity-100 transition-opacity"
        >
          <Logo size={30} />
        </a>

        {/* Botón hamburguesa (mobile) */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="lg:hidden -mr-2 p-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        <nav className="hidden lg:flex items-center gap-6">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <div key={item.id} className="group relative">
                <a
                  href={`#${item.id}`}
                  onClick={(e) => scrollTo(e, item.id, item.id)}
                  aria-current={isActive ? "page" : undefined}
                  aria-haspopup={item.children ? "true" : undefined}
                  className={`relative block py-4 text-[15px] transition-colors duration-200
                    ${isActive ? "text-white" : "text-gray-300 hover:text-white"}`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 bottom-3 h-[2px] rounded-full bg-white
                      transition-all duration-300
                      ${isActive ? "w-full" : "w-0 group-hover:w-full group-hover:bg-white/40"}`}
                  />
                </a>

                {/* Submenú */}
                {item.children && (
                  <div
                    className="absolute left-1/2 top-full -translate-x-1/2 pt-2
                      invisible opacity-0 translate-y-1
                      group-hover:visible group-hover:opacity-100 group-hover:translate-y-0
                      group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0
                      transition-all duration-200"
                  >
                    <ul className="min-w-48 p-2 rounded-2xl bg-black/95 backdrop-blur-md border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                      {item.children.map((child) => (
                        <li key={child.id}>
                          <a
                            href={`#${child.id}`}
                            onClick={(e) => scrollTo(e, child.id, item.id)}
                            className="block px-4 py-2.5 rounded-xl text-[15px] text-gray-300 hover:text-white hover:bg-white/5 transition-colors whitespace-nowrap"
                          >
                            {child.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Menú mobile */}
      <nav
        id="mobile-menu"
        aria-label="Navegación"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out
          ${menuOpen ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0 pointer-events-none"}`}
      >
        <ul className="max-w-6xl mx-auto py-3 border-t border-white/10">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;

            return (
              <li key={item.id}>
                {item.children ? (
                  // Con sub-secciones: funciona como acordeón
                  <button
                    type="button"
                    onClick={() => setExpandedId((id) => (id === item.id ? null : item.id))}
                    aria-expanded={expandedId === item.id}
                    aria-controls={`mobile-sub-${item.id}`}
                    className={`w-full flex items-center gap-3 py-3 text-base transition-colors
                      ${isActive ? "text-white" : "text-gray-300 hover:text-white"}`}
                  >
                    <span className={`h-4 w-[2px] rounded-full ${isActive ? "bg-white" : "bg-transparent"}`} />
                    {item.label}
                    <ChevronDown
                      size={18}
                      className={`ml-auto transition-transform duration-200 ${expandedId === item.id ? "rotate-180" : ""}`}
                    />
                  </button>
                ) : (
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => scrollTo(e, item.id, item.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center gap-3 py-3 text-base transition-colors
                      ${isActive ? "text-white" : "text-gray-300 hover:text-white"}`}
                  >
                    <span className={`h-4 w-[2px] rounded-full ${isActive ? "bg-white" : "bg-transparent"}`} />
                    {item.label}
                  </a>
                )}

                {item.children && (
                  <ul
                    id={`mobile-sub-${item.id}`}
                    className={`ml-[1.4rem] pl-4 border-l border-white/10 overflow-hidden transition-[max-height,opacity,margin] duration-300
                      ${expandedId === item.id ? "max-h-64 opacity-100 mb-2" : "max-h-0 opacity-0 mb-0"}`}
                  >
                    {item.children.map((child) => (
                      <li key={child.id}>
                        <a
                          href={`#${child.id}`}
                          onClick={(e) => scrollTo(e, child.id, item.id)}
                          className="block py-2 text-[15px] text-gray-400 hover:text-white transition-colors"
                        >
                          {child.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};
