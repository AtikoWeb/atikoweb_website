import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@nextui-org/button";
import { FaWhatsapp } from "react-icons/fa";
import { IoMail } from "react-icons/io5";

gsap.registerPlugin(ScrollTrigger);

function Support() {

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

    // Анимация для номера телефона
    gsap.fromTo(
      "#contact-phone",
      { opacity: 0, x: -100 },
      {
        opacity: 1,
        x: 0,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#contact-phone",
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    // Анимация для кнопки WhatsApp
    gsap.fromTo(
      "#whatsapp-btn",
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: "#whatsapp-btn",
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    );

    // Анимация для кнопки Почта
    gsap.fromTo(
      "#mail-btn",
      { opacity: 0, scale: 0.5 },
      {
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "elastic.out(1, 0.5)",
        scrollTrigger: {
          trigger: "#mail-btn",
          start: "top 90%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <div id="contacts" className="min-h-screen pb-12 bg-white contacts relative">
      {/* Блок контактов */}
      <div className="pt-20 flex flex-col items-center justify-center">
        <span
          id="contact-heading"
          className="lg:text-8xl md:text-5xl opacity-0 text-5xl font-medium gap-5 justify-center items-center text-center flex flex-col text-black"
        >
         Техподдержка
        </span>

        <div className="flex flex-col justify-center items-center mt-10">

          <a
            href={`tel:+77086001010`}
            id="contact-phone"
            className="hover:underline opacity-0 mt-5 md:text-3xl lg:text-4xl text-2xl font-medium"
          >
            + 7 (708) 600-1010
          </a>

          <Button
            onPress={() => window.open("https://wa.me/77086001010", "_blank")}
            fullWidth={true}
            id="whatsapp-btn"
            className="bg-green-600 opacity-0 z-0 text-white md:text-3xl text-xl font-semibold px-5 py-7 mt-5"
          >
            <FaWhatsapp size={100} /> WhatsApp
          </Button>

          <Button
            onPress={() => window.open("mailto:sales@atikoweb.ru", "_blank")}
            fullWidth={true}
            id="mail-btn"
            className="bg-black/80 opacity-0 z-0 text-white md:text-3xl text-xl font-semibold px-5 py-7 mt-5"
          >
            <IoMail size={100} /> Почта
          </Button>
        </div>

      </div>
    </div>
  );
}

export default Support;
