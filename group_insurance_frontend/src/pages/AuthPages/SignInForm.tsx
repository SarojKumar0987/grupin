import React, { useState } from "react";
import { Link, useNavigate } from "react-router";
import grp_ins_logo from "../../images/logo/group_ins_logo.png";
import CodeVerification from "../../components/CustomPopUp/CodeVerification";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../store/storeRout";
import { sendOtp } from "../../store/slices/Auth/SendOtp";
import { verifyOtp } from "../../store/slices/Auth/VerifyOtp";
import {
  fetchUserProfile,
  normalizeProfile,
} from "../../store/slices/Auth/UserProfileSlice";
import { toast } from "react-toastify";
import { loginByMemberNumber } from "../../store/slices/Auth/LoginWithMemberNoSlice";
import Loading from "../../components/Loader/LoaderComponent";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const SignInForm: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const [signinType, setSigninType] = useState<1 | 2>(1);
  const [loading, setLoading] = useState<boolean>(false);

  const [fieldData, setFieldData] = useState({
    mobile: "",
    otp: "",
    memberNumber: "",
    dob: "",
  });
  const [popup, setPopup] = useState(false);
  const [wrongInput, setWrongInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const updateField = (key: keyof typeof fieldData, value: string) =>
    setFieldData((prev) => ({ ...prev, [key]: value }));

  const handleMobileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Keep only numbers
    const value = e.target.value.replace(/\D/g, "");

    // Allow only up to 10 digits
    if (value.length <= 10) {
      updateField("mobile", value);
      if (errorMsg) setErrorMsg("");
    }
  };

  // Mobile OTP Login
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signinType === 1) {
      if (!fieldData.mobile) {
        return toast.error("Enter mobile number");
      }

      try {
        setLoading(true);
        // wait for sendOtp result
        const responseData = await dispatch(
          sendOtp({ phone: fieldData.mobile })
        ).unwrap();
        // console.log("responseData: ", responseData);
        // success → navigate
        if (responseData.status === true) {
          toast.success(responseData.message || "OTP sent successfully");
          setPopup(true);
          setLoading(false);
        }
        // navigate("/app"); // make sure you imported useNavigate
      } catch (error) {
        console.log("error: ", error); // failure → show toast error
        setErrorMsg(
          (error as string) || "Failed to verify OTP. Please try again."
        );
        toast.error(
          (error as string) || "Failed to send OTP. Please try again."
        );
        setLoading(false);
      }
    } else {
      if (!fieldData.memberNumber) {
        return toast.error("Enter member number");
      }
      if (!fieldData.dob) {
        return toast.error("Enter dob");
      }

      const payload = {
        member_number: fieldData.memberNumber,
        dob: fieldData.dob,
      };

      try {
        setLoading(true);
        const responseData = await dispatch(
          loginByMemberNumber(payload)
        ).unwrap();

        if (responseData.status === true) {
          toast.success(responseData.message || "Login successful");

          // Save tokens
          localStorage.setItem("access_token", responseData.access_token);
          localStorage.setItem("refresh_token", responseData.refresh_token);

          // Fetch user profile
          const profileRes = await dispatch(fetchUserProfile()).unwrap();

          if (profileRes?.status === true) {
            const normalizedUser = normalizeProfile(profileRes);
            localStorage.setItem(
              "user_profile",
              JSON.stringify(normalizedUser)
            );
            navigate("/app");
            setLoading(false);
          }
        }
      } catch (error: any) {
        toast.error(error || "Login failed");
        setLoading(false);
      }
    }
  };

  // Dummy OTP Verify
  const handleVerifyOtp = async (otp: string) => {
    const payload = {
      phone: fieldData.mobile,
      otp,
    };
    // console.log("data to send: ", payload);

    if (otp) {
      setLoading(true);
      try {
        const responseData = await dispatch(verifyOtp(payload)).unwrap();
        if (responseData.status === true) {
          toast.success(responseData.message || "OTP verified successfully");

          // Save tokens
          localStorage.setItem("access_token", responseData.data.access_token);
          localStorage.setItem(
            "refresh_token",
            responseData.data.refresh_token
          );

          // Fetch user profile
          const profileRes = await dispatch(fetchUserProfile()).unwrap();

          if (profileRes?.status === true) {
            // Save user profile in localStorage
            const normalizedUser = normalizeProfile(profileRes);
            localStorage.setItem(
              "user_profile",
              JSON.stringify(normalizedUser)
            );

            // Navigate only after profile is set
            navigate("/app");
            setLoading(false);
          }
        } else {
          setWrongInput("Invalid OTP");
          toast.error("Invalid OTP");
        }
      } catch (error) {
        console.error("Error verifying OTP:", error);
        toast.error(
          (error as string) || "Failed to verify OTP. Please try again."
        );
        setLoading(false);
      }
    }
  };

  const handleReSendOtp = async () => {
    if (!fieldData.mobile) {
      return toast.error("Enter mobile number first");
    }

    try {
      const responseData = await dispatch(
        sendOtp({ phone: fieldData.mobile })
      ).unwrap();

      if (responseData.status === true) {
        toast.success(responseData.message || "OTP resent successfully");
      } else {
        toast.error(responseData.message || "Failed to resend OTP");
      }
    } catch (error) {
      console.error("Resend OTP error:", error);
      toast.error((error as string) || "Failed to resend OTP");
    }
  };

  if(loading && popup){
    return (
      <Loading icon={AiOutlineLoading3Quarters} size={50}  />
    )
  }

  return (
    <>
      {loading && <Loading icon={AiOutlineLoading3Quarters} size={50} />}
      <div className="flex min-h-screen justify-center items-center bg-[#c6e8ef] p-6">
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-6 sm:p-10">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <Link to="/home">
              <img
                src={grp_ins_logo}
                alt="Lend-Social Logo"
                className="h-16 sm:h-20"
              />
            </Link>
          </div>

          {/* Title */}
          <div className="flex gap-4 mb-6">
            <button
              onClick={() => setSigninType(1)}
              className={`w-full py-3 rounded-lg text-sm font-medium transition ${
                signinType === 1
                  ? "bg-[#05395c] text-white"
                  : "border border-[#05395c] text-[#05395c]"
              }`}
            >
              Login With OTP
            </button>
            <button
              onClick={() => setSigninType(2)}
              className={`w-full py-3 rounded-lg text-sm font-medium transition ${
                signinType === 2
                  ? "bg-[#05395c] text-white"
                  : "border border-[#05395c] text-[#05395c]"
              }`}
            >
              Login With Member No.
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {signinType === 1 ? (
              <>
                <input
                  type="tel"
                  placeholder="Enter your mobile number"
                  value={fieldData.mobile}
                  onChange={handleMobileChange}
                  maxLength={10}
                  className="w-full px-5 py-3 rounded-lg border border-gray-300 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#526eff] text-white text-sm font-semibold hover:bg-[#3d52d9]"
                >
                  Send OTP
                </button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Enter your member number"
                  value={fieldData.memberNumber}
                  onChange={(e) => updateField("memberNumber", e.target.value)}
                  className="w-full px-5 py-3 rounded-lg border border-gray-300 text-sm"
                />
                <input
                  type="text"
                  placeholder="YYYY-MM-DD"
                  value={fieldData.dob}
                  onChange={(e) => updateField("dob", e.target.value)}
                  className="w-full px-5 py-3 rounded-lg border border-gray-300 text-sm"
                />
                <button
                  type="submit"
                  className="w-full py-3 rounded-lg bg-[#526eff] text-white text-sm font-semibold hover:bg-[#3d52d9]"
                >
                  Sign In
                </button>
              </>
            )}
          </form>
          <span className="text-red-400 text-xs mt-1">{errorMsg}</span>
        </div>
      </div>

      {/* OTP Popup */}
      {popup && signinType === 1 && (
        <>
          <CodeVerification
            isOpen={popup}
            inputLength={6} // OTP (6 digits)
            loginType={1} // mobile only
            verificationData={fieldData.mobile}
            onSuccess={handleVerifyOtp}
            closeModal={() => setPopup(false)}
            handleReSend={handleReSendOtp}
            wrongCodeValue={wrongInput}
          />
        </>
      )}
    </>
  );
};

export default SignInForm;
