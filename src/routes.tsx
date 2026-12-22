import { BrowserRouter, Route, Routes } from "react-router";
import { Home } from "./pages/home";
import { Header } from "./components/header";
import { Footer } from "./components/footer";
import { Project } from "./pages/project";
import { Articles } from "./pages/articles";
import { Networks } from "./pages/networks";
import { Carrer } from "./pages/carrer";
import { Contact } from "./pages/contact";
import { NotFound } from "./pages/not-found";

export function RoutesApp() {
  return (
    <BrowserRouter>
      <Header />
      <main>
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
    </BrowserRouter>
  );
}
