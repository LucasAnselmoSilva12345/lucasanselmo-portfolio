import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { BrowserRouter, Route, Routes, useLocation } from "react-router";
import { Home } from "./pages/home";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Project } from "./pages/project";
import { Articles } from "./pages/articles";
import { Networks } from "./pages/networks";
import { Carrer } from "./pages/carrer";
import { Contact } from "./pages/contact";
import { NotFound } from "./pages/not-found";

function Layout() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const isFirstRender = useRef(true);

  // Em SPA o navegador não move o foco ao trocar de rota. Levamos o foco
  // para o <main> para que leitores de tela anunciem a nova página e o
  // teclado continue de onde o conteúdo começa.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    window.scrollTo({ top: 0 });
    mainRef.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-bold focus:text-white"
      >
        {t("a11y.skip")}
      </a>
      <Header />
      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="outline-none"
      >
        <Routes>
          <Route path="/" element={<Home />}></Route>
          <Route path="/projects" element={<Project />}></Route>
          <Route path="/career" element={<Carrer />}></Route>
          <Route path="/articles" element={<Articles />}></Route>
          <Route path="/social-networks" element={<Networks />}></Route>
          <Route path="/contact" element={<Contact />}></Route>
          <Route path="*" element={<NotFound />}></Route>
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export function RoutesApp() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}
