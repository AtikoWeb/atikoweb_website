import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@nextui-org/button";

gsap.registerPlugin(ScrollTrigger);

function Demo() {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

  useEffect(() => {
    // Плавное появление основного текста
    gsap.fromTo(
      "#demo-main-text",
      { opacity: 0, y: -50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#demo-main-text",
          start: "top 80%",
          end: "bottom top",
          toggleActions: "play none none none",
        },
      }
    );

    // Плавное появление iframe (если это не мобильное устройство)
    if (!isMobile) {
      gsap.fromTo(
        "#demo-iframe",
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "#demo-iframe",
            start: "top 80%",
            end: "bottom top",
            toggleActions: "play none none none",
          },
        }
      );
    }

    return () => {
      // Очистка триггеров при размонтировании компонента
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, [isMobile]);

  return (
    <div id="demo" className="w-screen mt-20 md:h-screen relative">
      <span
        id="demo-main-text"
        className="md:text-5xl text-3xl mx-[5%] font-semibold"
      >
        Попробуйте сами
      </span>

        <div
          className="flex justify-center items-center"
        >
          {isMobile && (
            <Button onPress={() => window.open('https://mpos.atikoweb.ru/?code=DTRADE&user=ATIKODEMO', '_blank')} className="mt-5 mx-[5%] text-2xl h-14 w-full text-white bg-black  font-medium">
              Открыть демо
            </Button>
          )}
        </div>

      {!isMobile && (
        <div
          id="demo-iframe"
          className="h-screen overflow-hidden flex items-center justify-center"
        >
          <iframe
            src="https://mpos.atikoweb.ru/?code=DTRADE&user=ATIKODEMO" // Замените на вашу ссылку
            className="w-[90%] h-[90%] border-[20px] border-neutral-800 rounded-2xl"
            title="Demo Iframe"
          />
        </div>
      )}

    </div>
  );
}

export default Demo;
