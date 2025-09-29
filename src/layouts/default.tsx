import { useLocation } from "react-router-dom";

import { Navbar } from "@/components/navbar";

export default function DefaultLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();
  const currentYear = new Date().getFullYear();

  // Список маршрутов, где нужно скрывать Navbar
  const hideNavbarRoutes = [
    "/get-atikofit",
    "/fitness/privacy-policy",
    "/privacy-policy",
    "/requisites",
    "/fitness/license-agreement",
    "/loading",
    "/refund",
    "/dogovor-oferta",
    "/presentation/shop",
  ];
  const shouldHideNavbar = hideNavbarRoutes.includes(location.pathname);

  const hideFooterRoutes = ["/loading"];
  const shouldHideFooter = hideFooterRoutes.includes(location.pathname);

  return (
    <div className={"w-screen min-h-screen overflow-x-clip"}>
      {!shouldHideNavbar && <Navbar />}
      {children}

      {!shouldHideFooter && (
        <footer className="h-[20vh] flex-col mt-auto flex items-center justify-center">
          <span className={"text-black/40 text-2xl md:text-3xl font-semibold"}>
            © {currentYear} AtikoWeb
          </span>
          <span className={"text-black/30 md:text-xl"}>Все права защищены</span>
        </footer>
      )}
    </div>
  );
}
