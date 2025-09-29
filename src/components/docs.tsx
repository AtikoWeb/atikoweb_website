import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function Docs() {
  const docs = [
    { name: "Договор оферты", link: "/dogovor-oferta" },
    { name: "Реквизиты", link: "/requisites" },
    { name: "Политика конфиденциальности", link: "/privacy-policy" },
    { name: "Политика возврата", link: "/refund" },
  ];

  useEffect(() => {
    // Анимация для заголовка
    gsap.fromTo(
      "#docs-heading",
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#docs-heading",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
      },
    );

    gsap.utils.toArray<HTMLElement>(".doc").forEach((element) => {
      gsap.fromTo(
        element,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 100%",
            end: "bottom top",
            toggleActions: "play none none none",
          },
        },
      );
    });
  }, []);

  return (
    <div className="min-h-[50vh] pb-20 mt-5 bg-white docs relative" id={"docs"}>
      {/* Блок контактов */}
      <div className="pt-20 flex flex-col items-center justify-center">
        <span
          className="lg:text-8xl font-medium gap-5 justify-center items-center text-center flex flex-col text-4xl text-black"
          id="docs-heading"
        >
          Документы
        </span>

        <div className="grid gap-6 mt-10 sm:grid-cols-2 lg:grid-cols-2">
          {docs.map((doc, index) => (
            <a
              key={index}
              className="block p-5 rounded-2xl text-center border border-gray-200 bg-white shadow-sm hover:shadow-md hover:border-primary transition-all duration-200"
              href={doc.link}
            >
              <div className="text-lg lg:text-xl font-semibold text-gray-800 hover:text-primary transition-colors">
                {doc.name}
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Docs;
