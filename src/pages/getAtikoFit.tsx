import { useEffect } from "react";

function GetAtikoFit() {

  useEffect(() => {
    if (typeof navigator !== "undefined") {
      const userAgent = navigator.userAgent.toLowerCase();

      if (/android/.test(userAgent)) {
        window.location.replace(
          "https://play.google.com/store/apps/details?id=com.zero0ne.atikofit&hl=ru",
        );
      } else if (/iphone|ipad|ipod/.test(userAgent)) {
        window.location.replace(
          "https://apps.apple.com/kz/app/atikofit/id6741753279",
        );
      }
    }
  }, []);

  return (
    <div className="flex flex-col h-[70vh] justify-center mx-5 items-center">
      <div className="mb-5 mt-24 grid place-items-center">
        <span className="text-4xl font-extrabold">
          Atiko
          <span className="text-4xl text-orange-500 font-extrabold ml-1">
            Fit
          </span>
        </span>

        <span className="text-xl text-center font-medium text-black/50 mt-5">
          Ваш лучший<br/>фитнес помощник
        </span>
      </div>
    </div>
  );
}

export default GetAtikoFit;
