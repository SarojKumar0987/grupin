import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FiUser, FiHash } from "react-icons/fi";
import Select from "react-select";
import { Country, State, City } from "country-state-city";
import CustomPageHeader from "../common/CustomPageHeader";
import { authApi } from "../../utils/api";
import { toast } from "react-toastify";
import siteConfig, { IMG_URL } from "../../utils/siteConfig";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store/storeRout";
import {
  clearSuperAdminSupportUsers,
  fetchSuperAdminAndSupportUsers,
} from "../../store/slices/Auth/AdminList";

const InputField = ({
  name,
  label,
  placeholder,
  icon: Icon,
  type = "text",
}: {
  name: string;
  label: string;
  placeholder?: string;
  icon?: React.ElementType;
  type?: string;
}) => (
  <div>
    <label className="block text-sm mb-1">{label}</label>
    <div className="relative">
      {Icon && <Icon className="absolute top-3 left-3 text-gray-400" />}
      <Field
        name={name}
        type={type}
        placeholder={placeholder}
        className={`w-full ${
          Icon ? "pl-10" : "px-4"
        } pr-4 py-3 rounded-lg border text-sm bg-transparent`}
      />
    </div>
    <ErrorMessage
      name={name}
      component="div"
      className="text-red-400 text-xs mt-1"
    />
  </div>
);

const OrganizationForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const [logoPreview, setLogoPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const { data: orgList } = useSelector((state: RootState) => state.adminlist);

  useEffect(() => {
    dispatch(fetchSuperAdminAndSupportUsers({}));
    return () => {
      dispatch(clearSuperAdminSupportUsers());
    };
  }, [dispatch]);

  const initialValues = {
    name: "",
    relationship_manager: "",
    logo_url: null as File | null,
    status: "active",
    address_line1: "",
    address_line2: "",
    city: "",
    state: "",
    org_code: "",
    pincode: "",
    country: "IN",
    contact_person_name: "",
    contact_person_email: "",
    contact_person_phone: "",
  };

  const [formValues, setFormValues] = useState(initialValues);

  useEffect(() => {
    if (id) {
      fetchOrganization(setFormValues);
    }
  }, [id]);

  const validationSchema = Yup.object().shape({
    name: Yup.string().required("Organization name is required"),
    relationship_manager: Yup.string().required("Relationship manager is required"),
    org_code: Yup.string().required("Org code is required"),
    status: Yup.string().oneOf(["active", "inactive"]),
    pincode: Yup.string().matches(/^[0-9]{6}$/, "Invalid pincode"),
    contact_person_email: Yup.string()
      .email("Invalid email")
      .required("Email is required"),
    contact_person_phone: Yup.string()
      .matches(/^\+?\d{7,15}$/, "Invalid phone number")
      .required("Phone is required"),
    contact_person_name: Yup.string().required("contact person is required"),
    country: Yup.string().required("Country is required"),
    state: Yup.string().required("State is required"),
    city: Yup.string().required("City is required"),
  });

  const normalizeValue = (value: any) => {
    if (value === null || value === undefined || value === "") {
      return "N/A";
    }
    return value;
  };

  const relationshipManagerOptions = orgList.map((user) => ({
    value: user.id, // ID stored
    label: user.name, // Name shown
  }));

  const fetchOrganization = async (setValues: any) => {
    try {
      setLoading(true);
      const res = await authApi.get(`${siteConfig.ORGANIZATION_DETAILS}/${id}`);
      if (res.data?.organization) {
        const org = res.data.organization;
        const normalizedOrg = {
          ...initialValues,
          ...Object.keys(initialValues).reduce((acc: any, key) => {
            // keep logo_url as-is (File/null)
            if (key === "logo_url") {
              acc[key] = org[key] ?? null;
            } else if (key === "relationship_manager") {
              acc[key] = org.relationship_manager_id ?? "";
            } else {
              acc[key] = normalizeValue(org[key]);
            }
            return acc;
          }, {}),
        };
        setValues(normalizedOrg); // keep logo_url from API
        if (org.logo_url) setLogoPreview(`${IMG_URL}/${org.logo_url}`);
      }
    } catch (err) {
      console.log("Error: ", err);
      toast.error("Failed to load organization details");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (values: typeof initialValues) => {
    try {
      const formData = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (key === "logo_url") {
        if (value instanceof File) {
          formData.append("logo_url", value);
        }
        return;
      }

      if (value === null || value === undefined || value === "") return;

      //  map relationship_manager → relationship_manager_id
      if (key === "relationship_manager") {
        formData.append("relationship_manager_id", String(value));
        return;
      }

      formData.append(key, String(value));
    });

      const response = await authApi.post(
        id
          ? `${siteConfig.UPDATE_ORGANIZATION}/${id}`
          : siteConfig.REGISTER_ORGANIZATION,
        formData
      );

      if (response.data.status || response.data.success) {
        toast.success(
          id
            ? "Organization updated successfully!"
            : "Organization created successfully!"
        );
        navigate("/app/organization/organization-list");
      } else {
        toast.error(response.data.message || "Operation failed");
      }
    } catch (error: any) {
      toast.error(
        error.response?.data?.error ||
          "Something went wrong. Please try again!"
      );
    }
  };

  const selectStyles = {
    control: (provided: any, state: any) => {
      const isDark = document.documentElement.classList.contains("dark");
      return {
        ...provided,
        backgroundColor: isDark ? "rgb(15 23 42)" : "#fff",
        borderColor: state.isFocused
          ? "#526eff"
          : isDark
          ? "rgb(55 65 81)"
          : "#d1d5db",
        boxShadow: state.isFocused ? "0 0 0 1px #526eff" : "none",
        "&:hover": { borderColor: "#526eff" },
        color: isDark ? "#fff" : "#000",
      };
    },
    menu: (provided: any) => {
      const isDark = document.documentElement.classList.contains("dark");
      return {
        ...provided,
        backgroundColor: isDark ? "rgb(15 23 42)" : "#fff",
        color: isDark ? "#fff" : "#000",
      };
    },
    singleValue: (provided: any) => {
      const isDark = document.documentElement.classList.contains("dark");
      return { ...provided, color: isDark ? "#fff" : "#000" };
    },
    input: (provided: any) => {
      const isDark = document.documentElement.classList.contains("dark");
      return { ...provided, color: isDark ? "#fff" : "#000" };
    },
    option: (provided: any, state: any) => {
      const isDark = document.documentElement.classList.contains("dark");
      return {
        ...provided,
        backgroundColor: state.isSelected
          ? "#526eff"
          : state.isFocused
          ? isDark
            ? "rgb(30 41 59)"
            : "#f3f4f6"
          : "transparent",
        color: isDark ? "#fff" : "#000",
      };
    },
  };

  return (
    <div>
      <CustomPageHeader
        pageName={id ? "Edit Organization" : "Add Organization"}
        backRoute="/app/organization/organization-list"
      />

      <div className="rounded-sm border bg-white shadow-default dark:bg-gray-900">
        <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
          <Formik
            initialValues={formValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
          >
            {({ setFieldValue, isSubmitting, values }) => {
              if (loading) return <p className="text-center">Loading...</p>;

              const selectedManager =
                relationshipManagerOptions.find(
                  (o: any) => o.value === values.relationship_manager
                ) || null;

              return (
                <Form className="space-y-6">
                  <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                    <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                      {id
                        ? "Update Organization Details"
                        : "Organization Registration"}
                    </h1>
                  </div>

                  {/* Org Name + Code */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <InputField
                      name="name"
                      label="Organization Name"
                      placeholder="Organization Name"
                      icon={FiUser}
                    />
                    <InputField
                      name="org_code"
                      label="Organization Code"
                      placeholder="Org Code"
                      icon={FiHash}
                    />
                  </div>

                  {/* Address Details */}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <InputField
                      name="address_line1"
                      label="Address Line 1"
                      placeholder="Address Line 1"
                    />
                    <InputField
                      name="address_line2"
                      label="Address Line 2"
                      placeholder="Address Line 2"
                    />
                  </div>

                  <div className="grid sm:grid-cols-3 gap-6">
                    <InputField
                      name="pincode"
                      label="Pincode"
                      placeholder="Enter Pincode"
                    />

                    <div>
                      <label className="block text-sm mb-1">Status</label>
                      <Field
                        as="select"
                        name="status"
                        className="w-full px-4 py-3 rounded-lg border text-sm 
                                bg-white text-gray-800 
                                dark:bg-gray-800 dark:text-white dark:border-gray-800"
                      >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                      </Field>
                      <ErrorMessage
                        name="status"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm mb-1">
                        Relationship Manager
                      </label>
                      <Select
                        options={relationshipManagerOptions}
                        value={selectedManager}
                        onChange={(opt) =>
                          setFieldValue(
                            "relationship_manager",
                            opt?.value || ""
                          )
                        }
                        isClearable
                        styles={selectStyles}
                      />

                      <ErrorMessage
                        name="relationship_manager"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                  </div>

                  {/* Country - State - City */}
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm mb-1">Country</label>
                      <Select
                        options={Country.getAllCountries().map((c) => ({
                          value: c.isoCode,
                          label: c.name,
                        }))}
                        isDisabled={true} // Disable country selection
                        value={
                          values.country
                            ? {
                                value: values.country,
                                label: Country.getCountryByCode(values.country)
                                  ?.name,
                              }
                            : null
                        }
                        onChange={(o) => {
                          setFieldValue("country", o?.value || "");
                          setFieldValue("state", "");
                          setFieldValue("city", "");
                          console.log("ooooo", o)
                        }}
                        styles={selectStyles}
                      />
                      <ErrorMessage
                        name="country"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">State</label>
                      <Select
                        options={
                          values.country
                            ? State.getStatesOfCountry(values.country).map(
                                (s) => ({
                                  value: s.isoCode,
                                  label: s.name,
                                })
                              )
                            : []
                        }
                        value={
                          values.state
                            ? {
                                value: values.state,
                                label: State.getStateByCodeAndCountry(
                                  values.state,
                                  values.country
                                )?.name,
                              }
                            : null
                        }
                        onChange={(o) => {
                          setFieldValue("state", o?.value || "");
                          setFieldValue("city", "");
                        }}
                        isDisabled={!values.country}
                        styles={selectStyles}
                      />
                      <ErrorMessage
                        name="state"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>

                    <div>
                      <label className="block text-sm mb-1">City</label>
                      <Select
                        options={
                          values.country && values.state
                            ? City.getCitiesOfState(
                                values.country,
                                values.state
                              ).map((ct) => ({
                                value: ct.name,
                                label: ct.name,
                              }))
                            : []
                        }
                        value={
                          values.city
                            ? { value: values.city, label: values.city }
                            : null
                        }
                        onChange={(o) => setFieldValue("city", o?.value || "")}
                        isDisabled={!values.state}
                        styles={selectStyles}
                      />
                      <ErrorMessage
                        name="city"
                        component="div"
                        className="text-red-400 text-xs mt-1"
                      />
                    </div>
                  </div>

                  {/* contact Details */}
                  <div className="grid sm:grid-cols-3 gap-6">
                    <InputField
                      name="contact_person_name"
                      label="contact Person"
                      placeholder="Full Name"
                    />
                    <InputField
                      name="contact_person_email"
                      label="Email"
                      placeholder="Email"
                      type="email"
                    />
                    <InputField
                      name="contact_person_phone"
                      label="Phone"
                      placeholder="Phone Number"
                    />
                  </div>

                  {/* Logo Upload */}
                  <div>
                    <label className="block text-sm mb-2">Upload Logo</label>
                    <div className="border-2 border-dashed rounded-xl p-4 flex flex-col items-center">
                      {logoPreview ? (
                        <img
                          src={logoPreview}
                          alt="logo"
                          className="h-24 object-contain mb-2"
                        />
                      ) : (
                        <span className="text-gray-400 text-sm">
                          Drag & drop or choose file
                        </span>
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        id="logoInput"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            // Replace only when user selects new file
                            setFieldValue("logo_url", file);
                            const reader = new FileReader();
                            reader.onload = () =>
                              setLogoPreview(reader.result as string);
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                      <label
                        htmlFor="logoInput"
                        className="mt-2 cursor-pointer px-4 py-2 bg-[#526eff] text-white text-sm rounded-lg shadow hover:bg-[#3d52d9]"
                      >
                        Browse
                      </label>
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526eff] to-[#3d52d9] text-white text-sm font-semibold shadow-lg hover:opacity-90 transition mt-6"
                  >
                    {id ? "Update" : "Submit"}
                  </button>
                </Form>
              );
            }}
          </Formik>
        </div>
      </div>
    </div>
  );
};

export default OrganizationForm;
