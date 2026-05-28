import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import CustomPageHeader from "../../components/common/CustomPageHeader";
import siteConfig from "../../utils/siteConfig";
import { authApi } from "../../utils/api";
import { useNavigate, useParams } from "react-router";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import { clearAdminSupportById, getAdminSupportById } from "../../store/slices/Auth/GetAdminSupportByIdSlice";
import { toast } from "react-toastify";

const SupportExecutiveForm: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { data: adminSupportDataById } = useSelector(
    (state: RootState) => state.adminSupportByID
  );

  const initialValues = {
    name: adminSupportDataById?.name || "",
    email: adminSupportDataById?.email || "",
    phone: adminSupportDataById?.phone || "",
    role: adminSupportDataById?.role || "support",
    password: "",
    confirm_password: "",
  };

  useEffect(() => {
    if (id) {
      dispatch(getAdminSupportById(id as unknown as number));
    }

    return () => {
      dispatch(clearAdminSupportById());
    }
  }, [dispatch, id]);

  console.log("employeeDataById", adminSupportDataById);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string()
      .matches(/^\d{10}$/, "Enter valid 10 digit phone")
      .required("Phone is required"),
    role: Yup.string().required("Role is required"),
    password: Yup.string().when([], {
      is: () => !id,
      then: (schema) =>
        schema
          .min(6, "Password must be at least 6 characters")
          .required("Password is required"),
      otherwise: (schema) => schema.notRequired(),
    }),

    confirm_password: Yup.string().when("password", {
      is: (password: string | undefined) => !!password,
      then: (schema) =>
        schema
          .oneOf([Yup.ref("password")], "Passwords must match")
          .required("Confirm Password is required"),
      otherwise: (schema) => schema.notRequired(),
    }),
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleSubmit = async (values: typeof initialValues) => {
    console.log("Submitted Values:", values);

    const payload: Partial<typeof initialValues & { org_id: string | number }> =
      {
        name: values.name,
        email: values.email,
        phone: values.phone,
        role: values.role,
      };

    if (!id) {
      payload.password = values.password;
    }

    try {
      if (!id) {
        const response = await authApi.post(
          `${siteConfig.REGISTER_USERS}`,
          payload
        );

        console.log("response", response);

        if (response.status === 201 || response.status === 200) {
          toast.success(
            response?.data?.message || "User registered successfully!"
          );
          navigate("/app/support/support-executive");
        }
      } else {
        const response = await authApi.put(
          `${siteConfig.UPDATE_SUPPORT_ADMIN}/${id}`,
          payload
        );
        console.log("response", response);
        if (response.status === 201 || response.status === 200) {
          toast.success(
            response?.data?.message || "User updated successfully!"
          );
          navigate("/app/support/support-executive");
        }
      }
    } catch (error) {
      console.error("Error creating support executive:", error);
      if (axios.isAxiosError(error)) {
        // Safe access to .response
        toast.error(
          error.response?.data?.message ||
            "Failed to register user. Please try again."
        );
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div>
      <CustomPageHeader
        pageName={id ? "Edit Support Executive" : "Add Support Executive"}
        backRoute="/app/support/support-executive"
      />
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:bg-gray-900">
        <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Support Executive Registration
                  </h1>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-6 mb-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Name
                    </label>
                    <div className="relative">
                      <FiUser className="absolute top-3 left-3 text-gray-400" />
                      <Field
                        name="name"
                        placeholder="Full Name"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] focus:border-[#526eff] outline-none"
                      />
                    </div>
                    <ErrorMessage
                      name="name"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Email
                    </label>
                    <div className="relative">
                      <FiMail className="absolute top-3 left-3 text-gray-400" />
                      <Field
                        name="email"
                        placeholder="Email"
                        type="email"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                      />
                    </div>
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone
                    </label>
                    <div className="relative">
                      <FiPhone className="absolute top-3 left-3 text-gray-400" />
                      <Field
                        name="phone"
                        placeholder="Phone Number"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                      />
                    </div>
                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Role (pre-filled as super_admin) */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Role
                    </label>
                    <Field
                      as="select"
                      name="role"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                      dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                      focus:ring-2 focus:ring-[#526eff] outline-none"
                    >
                      <option value="support">Support Executive</option>
                    </Field>
                  </div>
                  {!id && (
                    <>
                      {/* Password */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Password
                        </label>
                        <div className="relative">
                          <FiLock className="absolute top-3 left-3 text-gray-400" />
                          <Field
                            name="password"
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                          />
                          <span
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute top-3 right-3 cursor-pointer text-gray-500"
                          >
                            {showPassword ? <FiEyeOff /> : <FiEye />}
                          </span>
                        </div>
                        <ErrorMessage
                          name="password"
                          component="div"
                          className="text-red-400 text-xs mt-1"
                        />
                      </div>

                      {/* Confirm Password */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Confirm Password
                        </label>
                        <div className="relative">
                          <FiLock className="absolute top-3 left-3 text-gray-400" />
                          <Field
                            name="confirm_password"
                            type={showConfirmPassword ? "text" : "password"}
                            placeholder="Confirm Password"
                            className="w-full pl-10 pr-10 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                          />
                          <span
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                            className="absolute top-3 right-3 cursor-pointer text-gray-500"
                          >
                            {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
                          </span>
                        </div>
                        <ErrorMessage
                          name="confirm_password"
                          component="div"
                          className="text-red-400 text-xs mt-1"
                        />
                      </div>
                    </>
                  )}
                </div>
                {/* Submit */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526eff] to-[#3d52d9] 
                    text-white text-sm font-semibold shadow-lg hover:opacity-90 transition mt-6"
                >
                  {id ? "Update" : "Save"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default SupportExecutiveForm;
