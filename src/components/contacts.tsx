import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@nextui-org/button";
import CallBackForm from "@/components/callBackForm.tsx";

gsap.registerPlugin(ScrollTrigger);

function Contacts() {
  const [isOpen, setOpen] = useState(false);

  const cities = [
    { name: "Алматы", phone: "+7 (747) 652-5272" },
    { name: "Астана", phone: "+7 (747) 652-5272" },
    { name: "Шымкент", phone: "+7 (708) 600-1010" },
    { name: "Караганда", phone: "+7 (708) 600-1010" },
    { name: "Актобе", phone: "+7 (708) 600-1010" },
    { name: "Павлодар", phone: "+7 (771) 013-4935" },
    { name: "Уральск", phone: "+7 (708) 600-1010" },
    { name: "Тараз", phone: "+7 (708) 600-1010" },
    { name: "Актау", phone: "+7 (708) 600-1010" },
    { name: "Атырау", phone: "+7 (708) 600-1010" },
    { name: "Кызылорда", phone: "+7 (708) 600-1010" },
    { name: "Петропавловск", phone: "+7 (708) 600-1010" },
  ];

  useEffect(() => {
    // Анимация для заголовка
    gsap.fromTo(
      "#contact-heading",
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#contact-heading",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
      }
    );

    // Анимация для всех городов
    gsap.utils.toArray<HTMLElement>(".city").forEach((element) => {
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
        }
      );
    });
  }, []);

  return (
    <div id={'contacts'} className="min-h-screen pb-12 mt-20 bg-white contacts relative">
      {/* Блок контактов */}
      <div className="pt-20 flex flex-col items-center justify-center">
        <span
          id="contact-heading"
          className="lg:text-8xl font-medium gap-5 justify-center items-center text-center flex flex-col text-4xl text-black"
        >
          Свяжитесь с нами
        </span>

        <Button
          onPress={() => setOpen(true)}
          id="contact-heading"
          className="bg-[#FF9202] z-0 text-white md:text-3xl text-xl font-semibold px-5 py-8 mt-5"
        >
          Оставить заявку
        </Button>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 grid-cols-2 lg:gap-20 gap-10 mt-10 lg:mt-20">
          {cities.map((city, index) => (
            <div
              key={index}
              className="city lg:text-3xl text-xl gap-3 text-black/90 flex flex-col items-start justify-center"
            >
              <span>{city.name}</span>
              <span className="lg:text-xl text-medium text-black/50">
                <a href={`tel:${city.phone}`} className="hover:underline">
                  {city.phone}
                </a>
              </span>
            </div>
          ))}
        </div>
      </div>

      <CallBackForm isOpen={isOpen} onClose={() => setOpen(false)} />
    </div>
  );
}

export default Contacts;
