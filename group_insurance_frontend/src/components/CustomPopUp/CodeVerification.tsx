import React, { useState, useEffect, useRef } from "react";
import CustomPopup from "./CustomPopup";

type VerificationData =
  | {
      mobileNumber?: string;
      email?: string;
    }
  | string;

interface CodeVerificationProps {
  isOpen: boolean;
  initialTimer?: number;
  inputLength?: number; // 6 for OTP, 4 for PIN
  loginType?: number; // 1 = Mobile, 2 = Email (for OTP context)
  verificationData?: VerificationData; // mobile/email value
  onSuccess: (data: string) => void;
  onFailure?: () => void;
  closeModal: () => void;
  handleReSend?: () => void; // only for OTP
  wrongCodeValue?: string;
  description?: string;
}

const CodeVerification: React.FC<CodeVerificationProps> = ({
  isOpen,
  initialTimer = 30,
  inputLength = 6,
  // loginType,
  verificationData,
  onSuccess,
  closeModal,
  handleReSend,
  wrongCodeValue,
  description,
}) => {
  const [timer, setTimer] = useState<number>(initialTimer);
  // const [resendOtp, setResendOtp] = useState<boolean>(false);
  const [enteredCode, setEnteredCode] = useState<string>("");
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Start timer for OTP
  useEffect(() => {
    if (inputLength === 6) {
      const interval = setInterval(() => {
        setTimer((prev) => (prev > 0 ? prev - 1 : 0));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer, inputLength]);

  // Focus first input on popup open
  useEffect(() => {
    if (isOpen) {
      setEnteredCode("");
      inputRefs.current.forEach((el) => {
        if (el) el.value = ""; // ✅ el is an HTMLInputElement, not a ref
      });
      setTimeout(() => {
        inputRefs.current[0]?.focus();
      }, 400);
    }
  }, [isOpen]);

  const handleInputChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    if (value.length > 1) value = value.slice(0, 1);

    const currentInput = inputRefs.current[index];
    if (currentInput) currentInput.value = value;

    const updatedCode = inputRefs.current.map((el) => el?.value || "").join("");
    setEnteredCode(updatedCode);

    if (value && index < inputLength - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (event.key === "Backspace" && !event.currentTarget.value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const resendCode = () => {
    if (handleReSend) {
      handleReSend();
      setTimer(initialTimer);
      // setResendOtp(true);
    }
  };

  const handleSubmit = () => {
    onSuccess(enteredCode);
  };

  return (
    <CustomPopup
      isOpen={isOpen}
      onClose={closeModal}
      onSave={handleSubmit}
      title={inputLength === 4 ? "Enter PIN" : "Verify OTP"}
      description={
        description ||
        `We have sent an OTP to your Mobile Number : ${
          typeof verificationData === "string"
            ? verificationData
            : verificationData?.mobileNumber || verificationData?.email || ""
        }`
      }
      showSaveButton={false}
      showCancelButton={false}
      isForm={false}
      className="max-w-sm w-full m-4"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
      >
        <div className="flex justify-center items-center mt-1 mb-1">
          {Array.from({ length: inputLength }).map((_, index) => (
            <input
              key={index}
              type="number"
              ref={(el) => {
                inputRefs.current[index] = el;
              }}
              inputMode="numeric"
              maxLength={1}
              autoFocus={index === 0}
              className="w-10 h-10 text-center text-lg font-bold bg-white mx-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-150
        [&::-webkit-inner-spin-button]:appearance-none 
        [&::-webkit-outer-spin-button]:appearance-none 
        [-moz-appearance:textfield]"
              onChange={(e) => handleInputChange(index, e.target.value)}
              onKeyDown={(e) => handleKeyDown(index, e)}
            />
          ))}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white rounded-md py-2 px-4 font-bold mt-4"
        >
          {inputLength === 4 ? "Verify PIN" : "Verify"}
        </button>

        {wrongCodeValue && (
          <div className="text-red-500 text-sm mt-2 text-center">
            {wrongCodeValue}
          </div>
        )}

        {inputLength === 6 && (
          <p className="mt-3 text-center text-sm">
            {timer === 0 ? (
              <button
                type="button"
                className="text-blue-500 font-semibold"
                onClick={(e) => {
                  e.preventDefault();
                  resendCode();
                }}
              >
                Re-send OTP
              </button>
            ) : (
              <>Resend OTP in {timer} sec</>
            )}
          </p>
        )}
      </form>
    </CustomPopup>
  );
};

export default CodeVerification;
