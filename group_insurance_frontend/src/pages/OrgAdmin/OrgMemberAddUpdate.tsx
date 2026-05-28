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
import { fetchOrganizations } from "../../store/slices/Auth/OrganizationSlice";
import { toast } from "react-toastify";
import { clearEmployeeById, getEmployeeById } from "../../store/slices/Auth/UserGetByIdSlice";

const OrgMemberAddUpdate: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const { data: organizations } = useSelector(
    (state: RootState) => state.organizationNew
  );

  const { data: employeeDataById } = useSelector(
    (state: RootState) => state.getEmployeeById
  );

  useEffect(() => {
    dispatch(fetchOrganizations());
  }, [dispatch]);

  useEffect(() => {
    if (id) {
      dispatch(getEmployeeById(id as unknown as number));
    }

    return () => {
      // Cleanup if needed
      dispatch(clearEmployeeById());
    };
  }, [dispatch, id]);

  const initialValues = {
    name: employeeDataById?.name || "",
    email: employeeDataById?.email || "",
    phone: employeeDataById?.phone || "",
    role: employeeDataById?.role || "",
    org_name: employeeDataById?.org_id || "",
    password: "",
    confirm_password: "",
  };

  // console.log("employeeDataById", employeeDataById);

  const validationSchema = (id?: number) =>
    Yup.object().shape({
      name: Yup.string().required("Name is required"),
      email: Yup.string().email("Invalid email").required("Email is required"),
      phone: Yup.string()
        .matches(/^\d{10}$/, "Enter valid 10 digit phone")
        .required("Phone is required"),
      role: Yup.string().required("Role is required"),
      org_name: Yup.string().required("Organization is required"),

      // password required only if id is not passed (create mode)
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

  const handleSubmit = async (values: typeof initialValues) => {
    const payload: Partial<typeof initialValues & { org_id: string | number }> =
      {
        name: values.name,
        email: values.email,
        phone: values.phone,
        role: values.role,
        org_id: values.org_name,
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

        if (response.status === 201 || response.status === 200) {
          toast.success(
            response?.data?.message ||
              "Organization Admin registered successfully!"
          );
          navigate("/app/organization-admin/org-list");
        }
      } else {
        const response = await authApi.put(
          `${siteConfig.UPDATE_ORG_EMPLOYEE}/${id}`,
          payload
        );
        console.log("response", response);
        if (response.status === 201 || response.status === 200) {
          toast.success(
            response?.data?.message ||
              "Organization Admin updated successfully!"
          );
          navigate("/app/organization-admin/org-list");
        }
      }
    } catch (error) {
      console.error("Error creating org admin:", error);
      if (axios.isAxiosError(error)) {
        toast.error(
          error.response?.data?.message ||
            "Failed to register Org Admin. Please try again."
        );
      } else {
        toast.error("An unexpected error occurred.");
      }
    }
  };

  return (
    <div>
      <CustomPageHeader
        pageName={id ? "Edit Organization Member" : "Add Organization Member"}
        backRoute="/app/organization-admin/org-list"
      />
      <div className="rounded-sm border border-stroke bg-white shadow-default dark:bg-gray-900">
        <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
          <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema(id ? Number(id) : undefined)}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                  <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                    Organization Member Registration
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
                        type="email"
                        placeholder="Email"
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
                        type="tel"
                        placeholder="Phone Number"
                        className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                        maxLength={10}
                      />
                    </div>
                    <ErrorMessage
                      name="phone"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>

                  {/* Organization Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Organization Name
                    </label>
                    <Field
                      as="select"
                      name="org_name"
                      className="w-full px-4 py-3 rounded-lg border border-gray-300 
                        dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm 
                        focus:ring-2 focus:ring-[#526eff] outline-none"
                    >
                      <option value="">Select Organization</option>
                      {Array.isArray(organizations) &&
                      organizations.length > 0 ? (
                        organizations.map((org) => (
                          <option key={org.id} value={org.id}>
                            {org.name}
                          </option>
                        ))
                      ) : (
                        <option disabled>No organizations available</option>
                      )}
                    </Field>
                    <ErrorMessage
                      name="org_name"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
                  </div>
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
                      <option value="">Select role</option>

                      <option value="org_admin"> Org. Admin </option>
                      <option value="employee"> Employee </option>
                    </Field>
                    <ErrorMessage
                      name="org_name"
                      component="div"
                      className="text-red-400 text-xs mt-1"
                    />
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

export default OrgMemberAddUpdate;
