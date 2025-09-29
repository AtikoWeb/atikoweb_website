import React, { useState, useEffect } from "react";
import { Modal, ModalBody, ModalContent } from "@nextui-org/modal";
import { Input } from "@nextui-org/input";
import { Button } from "@nextui-org/button";
import { IoCloseSharp } from "react-icons/io5";
import { Checkbox } from "@nextui-org/checkbox";
import axios from "axios";
import Lottie from "lottie-react";

import errorAnimation from "../../public/error.json"; // Путь к анимации ошибки
import successAnimation from "../../public/success.json"; // Путь к анимации успеха

interface CallBackFormProps {
  selectedTariff?: string;
  isOpen: boolean;
  onClose: () => void;
  isPartner?: boolean;
}

interface FormData {
  name: string;
  phone: string;
  city: string;
  agreed: boolean;
}

const CallBackForm: React.FC<CallBackFormProps> = ({
  selectedTariff = "none",
  isOpen,
  onClose,
  isPartner = false,
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    city: "",
    agreed: false,
  });

  const [loading, setLoading] = useState(false); // Состояние загрузки
  const [error, setError] = useState(false); // Для ошибки
  const [success, setSuccess] = useState(false); // Для успешной отправки

  // Обработчики изменения данных формы (имя, телефон, город, согласие)
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      name: e.target.value,
    }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let formattedPhone = e.target.value.replace(/\D/g, "");

    if (formattedPhone.length > 10) {
      formattedPhone = formattedPhone.slice(0, 10);
    }
    if (formattedPhone.length >= 7) {
      formattedPhone = `(${formattedPhone.slice(0, 3)}) ${formattedPhone.slice(3, 6)}-${formattedPhone.slice(6)}`;
    } else if (formattedPhone.length >= 4) {
      formattedPhone = `(${formattedPhone.slice(0, 3)}) ${formattedPhone.slice(3)}`;
    }
    setFormData((prevState) => ({
      ...prevState,
      phone: formattedPhone,
    }));
  };

  const handleCityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prevState) => ({
      ...prevState,
      city: e.target.value,
    }));
  };

  const handleAgreedChange = (value: boolean) => {
    setFormData((prevState) => ({
      ...prevState,
      agreed: value,
    }));
  };

  // Сброс формы при закрытии модала
  useEffect(() => {
    if (!isOpen) {
      setFormData({ name: "", phone: "", city: "", agreed: false });
      setError(false);
      setSuccess(false); // Сброс успешного состояния при закрытии модала
    }
  }, [isOpen]);

  // Обработчик отправки данных формы
  const handleSubmit = async () => {
    if (!formData.agreed) {
      setError(true);

      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(isPartner ? "/partner-mail" : "/mail", {
        [isPartner ? "partnerPhone" : "clientPhone"]: `+7 ${formData.phone}`,
        city: formData.city,
        ...(isPartner
          ? {}
          : {
              selectedTariff:
                selectedTariff === "none" ? undefined : selectedTariff,
            }),
      });

      // Успешная отправка
      setLoading(false);
      setSuccess(true); // Устанавливаем состояние успеха
      console.log("Response:", response.data);
    } catch (error) {
      // Обработка ошибки
      setLoading(false);
      setError(true);
      console.error("Error:", error);
    }
  };

  // Сброс данных формы и ошибок
  const handleReset = () => {
    setError(false);
    setSuccess(false); // Сброс состояния успеха
  };

  return (
    <Modal
      className={"bg-white backdrop-blur-2xl"}
      hideCloseButton={true}
      isOpen={isOpen}
      size={"lg"}
      onClose={onClose}
    >
      <ModalContent>
        {() => (
          <>
            <div
              className="absolute z-50 bg-black/60 cursor-pointer right-3 top-3 overflow-y-scroll backdrop-blur-md p-1.5 shadow-2xl rounded-full"
              onClick={onClose}
            >
              <IoCloseSharp className="text-2xl font-semibold text-white/80" />
            </div>

            {/* Ошибка или успех */}
            {error ? (
              <div className="mt-4 mx-[5%] mb-8">
                <Lottie
                  animationData={errorAnimation}
                  className={"h-60"}
                  loop={false}
                />
                <div className={"flex flex-col justify-center items-center"}>
                  <span className="text-black mb-2 md:text-2xl text-xl font-semibold">
                    Ошибка при отправке формы
                  </span>
                  {!formData.agreed && (
                    <span className="text-black/50 mb-3 text-center text-sm">
                      Пожалуйста дайте согласие
                      <br />
                      на обработку персональных данных
                    </span>
                  )}
                  {!formData.name && (
                    <span className="text-black/50 mb-3 text-center text-sm">
                      Пожалуйста, укажите ваше имя
                    </span>
                  )}
                  {!formData.phone && (
                    <span className="text-black/50 mb-3 text-center text-sm">
                      Пожалуйста, укажите номер телефона
                    </span>
                  )}
                  {!formData.city && (
                    <span className="text-black/50 mb-8 text-center text-sm">
                      Пожалуйста, укажите город
                    </span>
                  )}
                  <Button
                    className={"text-white px-8 h-12 bg-black text-xl"}
                    onPress={handleReset}
                  >
                    Попробовать снова
                  </Button>
                </div>
              </div>
            ) : success ? (
              <div className="mt-4 mx-[5%] mb-8">
                <Lottie
                  animationData={successAnimation}
                  className={"h-60"}
                  loop={false}
                  onComplete={() => onClose()}
                />
                <div
                  className={"flex flex-col gap-3 justify-center items-center"}
                >
                  <span className="text-black text-2xl font-semibold">
                    Форма успешно отправлена!
                  </span>
                  <span className="text-black/50 text-xl">
                    Менеджер скоро с вами свяжется
                  </span>
                </div>
              </div>
            ) : (
              <>
                <ModalBody className={"mb-5 mt-14"}>
                  <span className="text-black/80 font-semibold text-2xl">
                    {isPartner
                      ? "Заявка на партнерство"
                      : "Заявка на автоматизацию"}
                  </span>

                  <Input
                    fullWidth
                    isRequired
                    className="mb-3"
                    label="Имя"
                    size="lg"
                    type="text"
                    value={formData.name}
                    onChange={handleNameChange}
                  />

                  <Input
                    fullWidth
                    isRequired
                    className="mb-3"
                    label="Телефон"
                    placeholder="( XXX ) XXX XX"
                    size="lg"
                    startContent={<span>+7</span>}
                    type="tel"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                  />

                  <Input
                    fullWidth
                    isRequired
                    className="mb-3"
                    label="Город"
                    placeholder="Введите ваш город"
                    size="lg"
                    value={formData.city}
                    onChange={handleCityChange}
                  />

                  {selectedTariff !== "none" && (
                    <div className="bg-black/80 flex flex-col w-fit mb-5 px-5 py-3 rounded-xl">
                      <span className={"text-white/60"}>Выбранный тариф:</span>
                      <span className={"text-white"}>{selectedTariff}</span>
                    </div>
                  )}

                  <Checkbox
                    isSelected={formData.agreed}
                    onValueChange={handleAgreedChange}
                  >
                    <span className={"text-sm"}>
                      Согласен (а) на обработку персональных данных
                    </span>
                  </Checkbox>

                  <Button
                    className="bg-black text-white text-xl font-semibold px-5 py-6 mt-5"
                    disabled={loading}
                    onPress={handleSubmit}
                  >
                    {loading ? "Отправка..." : "Отправить"}
                  </Button>
                </ModalBody>
              </>
            )}
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default CallBackForm;
