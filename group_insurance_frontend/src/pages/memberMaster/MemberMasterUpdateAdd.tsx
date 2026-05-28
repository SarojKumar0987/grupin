import React, { useEffect, useState } from "react";
import { Formik, Form, ErrorMessage, Field } from "formik";
import * as Yup from "yup";
import { FiHash } from "react-icons/fi";
import Select from "react-select";
import { useLocation, useNavigate } from "react-router-dom";
import siteConfig, { BASE_URL, IMG_URL } from "../../utils/siteConfig";
import { authApi } from "../../utils/api";
import { fetchOrganizationList } from "../../store/slices/Auth/OrganisationList";
import { fetchMemberById } from "../../store/slices/Auth/SingleMember";
import { AppDispatch, RootState } from "../../store/storeRout";
import { useDispatch, useSelector } from "react-redux";
import CustomPageHeader from "../../components/common/CustomPageHeader";
import { toast } from "react-toastify";
import { fetchOrganizationDetails } from "../../store/slices/Auth/GetOrganisationByID";
import DatePicker from "../../components/form/date-picker";
import FileUploadInput from "../../components/ui/FileUploadInput";
import { fetchPolicyList } from "../../store/slices/Auth/PolicyList";
import ECard from "../../components/ui/Ecard";
import { FaEdit } from "react-icons/fa";
import Notice from "../../components/ui/notice/Notice";
import { AiFillEdit, AiOutlineLoading3Quarters } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { formatDate } from "../../utils/CommonUtilityFunction";
import Loading from "../../components/Loader/LoaderComponent";

const MemberMasterAddUpdate: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { data: orgs } = useSelector((state: RootState) => state.organization);
  const { data: user, loading: userLoading } = useSelector(
    (state: RootState) => state.singleuser
  );
  const [members, setMembers] = useState<any[]>([]);
  const [dependents, setDependents] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const { data: policies } = useSelector(
    (state: RootState) => state.policylist
  );

  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);
  const id = searchParams.get("id");
  const action = searchParams.get("action");
  const [uploadInput, setUploadInput] = useState(!id);

  useEffect(() => {
    dispatch(fetchOrganizationList());
    if (id && id !== "") {
      dispatch(fetchMemberById(Number(id)));
    }
    dispatch(fetchOrganizationDetails(Number(user?.org_id)));
    dispatch(fetchPolicyList());
  }, [dispatch, id, user?.org_id]);

  const validationSchema = Yup.object().shape({
    org_id: Yup.string().required("Organization is required"),
    policy_id: Yup.string().required("Policy ID is required"),
    employee_code: Yup.string(),
    coverage_details: Yup.string(),
    status: Yup.string().required("Status is required"),
    member_number: Yup.string().required("Member Number is required"),
    email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),
    full_name: Yup.string().required("Full Name is required"),
    phone: Yup.string()
      .matches(/^[0-9]+$/, "Phone number must be numeric")
      .min(10, "Phone number must be at least 10 digits")
      .max(15, "Phone number must be at most 15 digits"),
    member_dob: Yup.string().required("Date of Birth is required"),
    relation: Yup.string(),
    dob: Yup.string(),
    gender: Yup.string(),
    dependent_name: Yup.string(),
    pdf: Yup.mixed().nullable(),
  });

  const handleRegister = async (val: any) => {
    const isUpdate = !!id && id !== "";
    const url = BASE_URL + siteConfig.CREATE_MEMBER;

    const formdata = new FormData();
    formdata.append("policy_id", String(val.policy_id));
    formdata.append("employee_code", val.employee_code);
    formdata.append("coverage_details", val.coverage_details);
    formdata.append("status", val.status);
    formdata.append("org_id", val.org_id);
    formdata.append("member_number", val.member_number);
    formdata.append("email", val.email);
    formdata.append("name", val.full_name);
    formdata.append("phone", val.phone);
    formdata.append("password", val.password);
    formdata.append("gender", val.gender);
    formdata.append("member_dob", val.member_dob);

    formdata.append("ecard_url", val.pdf);

    dependents.forEach((dep) => {
      formdata.append("dependent_name", dep.name);
      formdata.append("relation", dep.relation);
      formdata.append("dob", dep.dob);
      formdata.append("gender", dep.gender);
    });

    try {
      const response = isUpdate
        ? await authApi.put(`${url}/${id}`, formdata, {
            headers: { "Content-Type": "multipart/form-data" },
          })
        : await authApi.post(url, formdata, {
            headers: { "Content-Type": "multipart/form-data" },
          });

      if (response.data.status || response.data.success) {
        toast.success(
          isUpdate
            ? "Member updated successfully!"
            : "Member created successfully!"
        );
        navigate("/app/member-master");
      }
    } catch (error) {
      console.error(
        isUpdate ? "Error updating member:" : "Error creating member:",
        error
      );
      toast.error(
        isUpdate ? "Failed to update member!" : "Failed to create member!"
      );
    }
  };

  // console.log("user: ", user);

  const initialValues = {
    org_id: user?.org_id || "",
    policy_id: user?.policy_id ? String(user.policy_id) : "",
    employee_code: user?.employee_code || "",
    coverage_details: "",
    status: user?.status || "active",
    member_number: user?.member_number || "",
    full_name: user?.user?.name || "",
    email: user?.user?.email || "",
    phone: user?.user?.phone || "",
    member_dob: user?.dob || "",
    relation: (user as any)?.dependents?.[0]?.relation || "",
    dob: (user as any)?.dependents?.[0]?.dob
      ? new Date((user as any).dependents[0].dob).toISOString().split("T")[0]
      : "",
    gender: (user as any)?.dependents?.[0]?.gender || "",
    dependent_name: (user as any)?.dependents?.[0]?.name || "",
    pdf: null,
  };
  const Orgoptions = orgs.map((org: any) => ({
    label: org.name,
    value: org.id,
  }));

  type Option = { label: string; value: string };
  const statusOptions: Option[] = [
    { label: "Active", value: "active" },
    { label: "Inactive", value: "inactive" },
  ];

  const GenderOptions: Option[] = [
    { label: "Male", value: "male" },
    { label: "Female", value: "female" },
    { label: "Other", value: "other" },
  ];

  const RelationOptions: Option[] = [
    { label: "Spouse", value: "spouse" },
    { label: "Son", value: "son" },
    { label: "Daughter", value: "daughter" },
    { label: "Mother", value: "mother" },
    { label: "Father", value: "father" },
  ];

  const policiesOptions: Option[] = policies.map((policy) => ({
    label: `${policy.name ?? "Unnamed Policy"} (${policy.type})`,
    value: String(policy.id),
  }));

  // console.log("Policy options: ", policiesOptions);

  useEffect(() => {
    if (user) {
      const member = user as any;

      // Flatten main member + dependents
      const formattedData = [
        {
          id: member.id,
          member_number: member.member_number,
          employee_code: member.employee_code,
          dob: member.dob
            ? new Date(member.dob).toISOString().split("T")[0]
            : "",
          status: member.status,
          ecard_url: `${IMG_URL}/${member.ecard_url}`,
        },
      ];

      setMembers(formattedData);
    }

    if (user) {
      const existingDependents = (user as any)?.dependents || [];
      setDependents(existingDependents);
      if (existingDependents.length > 0) {
        setShowForm(true); // show form when dependents exist
      }
    }
  }, [user]);

  const handleView = (url: string) => {
    if (!url) return;
    window.open(url, "_blank");
  };

  const handleEdit = () => {
    setUploadInput((prevState) => !prevState);
  };

  const handleSaveDependent = (values: any, setFieldValue: any) => {
    const newDependent = {
      name: values.dependent_name,
      relation: values.relation,
      gender: values.gender,
      dob: values.dob,
    };

    if (editIndex !== null) {
      // update existing
      const updated = [...dependents];
      updated[editIndex] = newDependent;
      setDependents(updated);
      setEditIndex(null);
      setShowForm(false);
    } else {
      setDependents([...dependents, newDependent]);
      setShowForm(true);
    }
    setFieldValue("dependent_name", "");
    setFieldValue("relation", "");
    setFieldValue("gender", "");
    setFieldValue("dob", "");
    // reset form fields
    setShowForm(true); // keep form open to add more
  };

  if (userLoading) {
    return <Loading icon={AiOutlineLoading3Quarters} size={50} />;
  }

  return (
    <>
      <div>
        <CustomPageHeader
          pageName={
            action === "view"
              ? "View Member"
              : id
              ? "Update Member"
              : "Add Member"
          }
          backRoute={-1 as any}
        />

        <div className="rounded-sm border border-stroke bg-white shadow-default dark:bg-gray-900">
          <div className="w-full p-4 sm:p-12.5 xl:p-17.5">
            <Formik
              initialValues={initialValues}
              validationSchema={validationSchema}
              onSubmit={handleRegister}
              enableReinitialize={true}
            >
              {({ setFieldValue, values, isSubmitting }) => (
                <Form className="space-y-6">
                  <div>
                    <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                        Member Details
                      </h1>
                    </div>

                    {/* Organization - User - Policy */}
                    <div className="grid sm:grid-cols-3 gap-6 mb-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Organization
                        </label>
                        <Select
                          options={Orgoptions}
                          onChange={(option) => {
                            setFieldValue("org_id", option?.value || "");
                            if (option?.value) {
                              dispatch(fetchOrganizationDetails(option.value));
                            }
                          }}
                          placeholder="Select Organization"
                          className="text-sm dark:text-black"
                          value={
                            Orgoptions.find((o) => o.value === values.org_id) ||
                            null
                          }
                        />
                        <ErrorMessage
                          name="org_id"
                          component="div"
                          className="text-red-400 text-xs mt-1"
                        />
                      </div>

                      <div>
                        <div>
                          <DatePicker
                            id="member_dob"
                            label="Date of Birth"
                            mode="single"
                            placeholder="Date of Birth"
                            value={values.member_dob}
                            onChange={(selectedDates) => {
                              if (selectedDates[0]) {
                                const d = selectedDates[0];
                                const year = d.getFullYear();
                                const month = String(d.getMonth() + 1).padStart(
                                  2,
                                  "0"
                                );
                                const day = String(d.getDate()).padStart(
                                  2,
                                  "0"
                                );

                                const formatted = `${year}/${month}/${day}`;
                                setFieldValue("member_dob", formatted);
                              } else {
                                setFieldValue("member_dob", "");
                              }
                            }}
                          />
                          <ErrorMessage
                            name="member_dob"
                            component="div"
                            className="text-red-400 text-xs mt-1"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Policy
                        </label>
                        <Select
                          options={policiesOptions}
                          onChange={(option) => {
                            setFieldValue("policy_id", option?.value || "");
                          }}
                          placeholder="Select Policy"
                          className="text-sm dark:text-black"
                          value={
                            policiesOptions.find(
                              (o) => o.value === values.policy_id
                            ) || null
                          }
                        />
                        <ErrorMessage
                          name="org_id"
                          component="div"
                          className="text-red-400 text-xs mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-6 mb-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Employee Code
                        </label>
                        <div className="relative">
                          <FiHash className="absolute top-3 left-3 text-gray-400" />
                          <Field
                            name="employee_code"
                            placeholder="Enter Employee Code"
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Phone
                          </label>
                          <Field
                            name="phone"
                            placeholder="Enter Mobile Number"
                            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Status
                        </label>
                        <Select
                          options={statusOptions}
                          onChange={(option) => {
                            setFieldValue("status", option?.value || "");
                          }}
                          placeholder="Select Status"
                          className="text-sm dark:text-black"
                          value={
                            statusOptions.find(
                              (o) => o.value === values.status
                            ) || null
                          }
                        />
                        <ErrorMessage
                          name="status"
                          component="div"
                          className="text-red-400 text-xs mt-1"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6 mb-2">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Member Number
                        </label>
                        <Field
                          name="member_number"
                          placeholder="Enter Member Number"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Full Name
                        </label>
                        <Field
                          name="full_name"
                          placeholder="Enter Full Name"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                          Email
                        </label>
                        <Field
                          name="email"
                          placeholder="Enter Email"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-3 gap-6 mb-2"></div>
                    {id && (
                      <>
                        <div className="bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                            Card Details
                          </h1>
                        </div>
                        <div>
                          <ECard
                            loading={false}
                            data={members}
                            fields={[
                              { label: "Member #", key: "member_number" },
                              { label: "Employee Code", key: "employee_code" },
                              { label: "DOB", key: "dob" },
                              {
                                label: "Status",
                                key: "status",
                                capitalize: true,
                              },
                            ]}
                            ecardUrlKey="ecard_url"
                            onView={handleView}
                            onEdit={handleEdit}
                            editIcon={FaEdit}
                          />
                        </div>
                      </>
                    )}

                    {uploadInput && (
                      <div>
                        <FileUploadInput name="pdf" label="E-card" />
                      </div>
                    )}
                  </div>
                  <div>
                    <div className="flex items-center justify-between bg-slate-50 p-3 rounded-md mb-4 dark:bg-slate-700">
                      <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
                        Dependent Details
                      </h1>

                      <button
                        type="button"
                        onClick={() => {
                          setEditIndex(null);
                          setFieldValue("dependent_name", "");
                          setFieldValue("relation", "");
                          setFieldValue("gender", "");
                          setFieldValue("dob", "");
                          setShowForm((prev) => !prev);
                        }}
                        className="ml-auto bg-[#526eff] text-white px-4 py-2 rounded-md text-sm hover:bg-blue-700 transition flex-shrink-0"
                      >
                        + Add Dependent
                      </button>
                    </div>

                    {/* Show form only when Add Dependent is clicked */}
                    {dependents.length === 0 && !showForm ? (
                      <Notice
                        message="No dependents added yet"
                        type="warning"
                      />
                    ) : (
                      // Show form + table
                      <div className="mt-4 overflow-x-auto">
                        <table className="min-w-full border border-gray-300 text-sm">
                          <thead>
                            <tr className="bg-gray-100 text-center">
                              <th className="p-2 border">Name</th>
                              <th className="p-2 border">Relation</th>
                              <th className="p-2 border">Gender</th>
                              <th className="p-2 border">DOB</th>
                              <th className="p-2 border">Actions</th>
                            </tr>
                          </thead>

                          <tbody>
                            {/* Form row for add/edit */}
                            {(showForm || editIndex !== null) && (
                              <tr className="bg-white text-center">
                                <td className="p-2 border">
                                  <Field
                                    name="dependent_name"
                                    placeholder="Enter Name"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                                  />
                                  <ErrorMessage
                                    name="dependent_name"
                                    component="div"
                                    className="text-red-400 text-xs mt-1"
                                  />
                                </td>
                                <td className="p-2 border">
                                  <Field
                                    as="select"
                                    name="relation"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                                  >
                                    <option value="">Select Relation</option>
                                    {RelationOptions.map((opt) => (
                                      <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                      </option>
                                    ))}
                                  </Field>
                                  <ErrorMessage
                                    name="relation"
                                    component="div"
                                    className="text-red-400 text-xs mt-1"
                                  />
                                </td>
                                <td className="p-2 border">
                                  <Field
                                    as="select"
                                    name="gender"
                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 dark:bg-gray-700 dark:text-white text-sm focus:ring-2 focus:ring-[#526eff] outline-none"
                                  >
                                    <option value="">Select Gender</option>
                                    {GenderOptions.map((opt) => (
                                      <option key={opt.value} value={opt.value}>
                                        {opt.label}
                                      </option>
                                    ))}
                                  </Field>
                                  <ErrorMessage
                                    name="gender"
                                    component="div"
                                    className="text-red-400 text-xs mt-1"
                                  />
                                </td>
                                <td className="p-2 border">
                                  <DatePicker
                                    id="dob"
                                    mode="single"
                                    placeholder="Date of Birth"
                                    value={values.dob}
                                    onChange={(selectedDates) => {
                                      if (selectedDates[0]) {
                                        const d = selectedDates[0];
                                        const formatted = `${d.getFullYear()}/${String(
                                          d.getMonth() + 1
                                        ).padStart(2, "0")}/${String(
                                          d.getDate()
                                        ).padStart(2, "0")}`;
                                        setFieldValue("dob", formatted);
                                      } else {
                                        setFieldValue("dob", "");
                                      }
                                    }}
                                  />
                                </td>
                                <td className="p-2 border text-center">
                                  <button
                                    type="button"
                                    disabled={
                                      !values.dependent_name ||
                                      !values.relation ||
                                      !values.gender ||
                                      !values.dob
                                    }
                                    className="bg-green-500 text-white px-4 py-2 rounded text-sm hover:bg-green-600 transition"
                                    onClick={() =>
                                      handleSaveDependent(values, setFieldValue)
                                    }
                                  >
                                    {editIndex !== null ? "Update" : "Save"}
                                  </button>
                                </td>
                              </tr>
                            )}

                            {/* Existing dependents */}
                            {dependents.map((dep, idx) => (
                              <tr key={idx} className="bg-gray-50">
                                <td className="p-2 border">{dep.name}</td>
                                <td className="p-2 border">{dep.relation}</td>
                                <td className="p-2 border">{dep.gender}</td>
                                <td className="p-2 border">
                                  {formatDate(dep.dob)}
                                </td>
                                <td className="p-2 border text-center">
                                  <button
                                    type="button"
                                    className="bg-blue-500 text-white px-2 py-1 rounded text-xs mr-2 hover:bg-blue-600 transition"
                                    onClick={() => {
                                      setEditIndex(idx);
                                      setFieldValue("dependent_name", dep.name);
                                      setFieldValue("relation", dep.relation);
                                      setFieldValue("gender", dep.gender);
                                      setFieldValue("dob", dep.dob);
                                      setShowForm(true); // ensure form row is visible
                                    }}
                                  >
                                    <AiFillEdit />
                                  </button>
                                  <button
                                    type="button"
                                    className="bg-red-500 text-white px-2 py-1 rounded text-xs hover:bg-red-600 transition"
                                    onClick={() => {
                                      const filtered = dependents.filter(
                                        (_, i) => i !== idx
                                      );
                                      setDependents(filtered);
                                    }}
                                  >
                                    <MdDelete />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                  {action !== "view" && (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 rounded-lg bg-gradient-to-r from-[#526eff] to-[#3d52d9] text-white text-sm font-semibold shadow-lg hover:opacity-90 transition mt-6"
                    >
                      {id ? "Update Member" : "Add Member"}
                    </button>
                  )}
                </Form>
              )}
            </Formik>
          </div>
        </div>
      </div>
    </>
  );
};

export default MemberMasterAddUpdate;
