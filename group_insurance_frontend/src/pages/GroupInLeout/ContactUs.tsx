import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import CustomBanner from "../../components/common/CustomBanner";
import bg_img from "../../images/logo/page-header-bg2.jpg";
import siteConfig from "../../utils/siteConfig";
import { authApi } from "../../utils/api";
import { toast } from "react-toastify";
import MetaTags from "../../components/common/MetaTags";

// Validation schema
const ConsultationSchema = Yup.object().shape({
  fullName: Yup.string().required("Full Name is required"),
  organization: Yup.string().required("Organization Name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be exactly 10 digits")
    .required("Phone is required"),
  employees: Yup.string().required("Number of Employees is required"),
  insuranceType: Yup.string().required("Please select insurance type"),
});

const ContactUs: React.FC = () => {
  return (
    <>
      {/* ✅ SEO Meta Tags Section */}
      <MetaTags
        title="Contact Grupin – Get Free Group Insurance Consultation"
        description="Connect with our insurance experts for a free consultation. We’ll help you choose the right group insurance plan for your organization."
        keywords="contact insurance consultant, free insurance quote, group insurance India"
        ogTitle="Contact Grupin – Insurance Experts in India"
        ogDescription="Get in touch with Grupin’s insurance experts for free consultation and customized group plans."
        ogImage="https://grupin.in/images/og-image.jpg"
        ogUrl="https://grupin.in/contact-us"
        twitterTitle="Contact Grupin – Get Free Insurance Consultation"
        twitterDescription="Connect with Grupin’s experts for the best group health, life, and accident insurance plans in India."
      />

      {/* ✅ Page Banner */}
      <CustomBanner
        title="Contact Us"
        backgroundImage={bg_img}
        breadcrumbs={[
          { label: "Home", path: "/" },
          { label: "Contact Us", path: "/contact-us" },
        ]}
      />

      {/* ✅ Contact Section */}
      <section className="bg-white py-16 px-10">
        {/* <motion.img
          src="https://demo.awaikenthemes.com/levis/wp-content/uploads/2024/10/cta-contact-circle.svg"
          alt="Rotating Circle"
          className="w-32 h-32"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 10, ease: "linear" }}
        /> */}
        <div className="mx-auto max-w-[1280px] px-4 grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          {/* LEFT CONTENT */}
          <div>
            <p className="text-green-500 font-medium tracking-wide mb-2">
              CONTACT US
            </p>
            <h2 className="text-3xl md:text-4xl font-bold leading-snug mb-4 text-[#317dac]">
              Personalized <span className="text-[#113a5f]">insurance</span>{" "}
              support and assistance today
            </h2>
            <p className="text-gray-600 mb-6">
              Reach out to our team for tailored insurance solutions, expert
              advice, and prompt assistance with all your coverage needs.
            </p>

            {/* Address */}
            <p className="flex items-center text-gray-800 mb-6">
              <span className="text-xl mr-2">📍</span>
              UL-03, Eros EF3 Mal, Sector-20 A, Mathura Road, Faridabad,121001,
              Haryana.
            </p>

            {/* IMAGE CARD */}
            <div
              className="relative overflow-hidden shadow-md w-full max-w-lg"
              style={{ borderRadius: "20px 20px 20px 0px" }}
            >
              <img
                src="https://demo.awaikenthemes.com/levis/wp-content/uploads/2024/10/contact-cta-bg-img.jpg"
                alt="Contact Support"
                className="w-full h-50 object-cover"
              />

              {/* Overlay Info */}
              <div className="absolute inset-0 bg-gradient-to-r from-[#113a5f]/70 to-[#317dac]/40 flex flex-col justify-center p-6 text-white">
                <div className="mb-4">
                  <p className="flex items-center text-sm mb-1">
                    <span className="text-xl mr-2">📞</span> Contact Number:
                  </p>
                  <p className="text-lg font-bold">+91 90159 57370</p>
                </div>
                <hr className="border-white/40 mb-4" />
                <div>
                  <p className="flex items-center text-sm mb-1">
                    <span className="text-xl mr-2">📧</span> Email:
                  </p>
                  <p className="text-lg font-bold">support@antworksmoney.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div>
            <div className="bg-[#f9fafb] shadow-md p-8 sm:p-10 rounded-[30px_30px_30px_0px]">
              <h3 className="text-2xl font-bold text-[#317dac] mb-2">
                Request Your{" "}
                <span className="text-[#113a5f]">Free Consultation</span>
              </h3>
              <p className="text-gray-600 mb-6">
                Fill the form to get personalized advice from our expert
                consultants.
              </p>

              <Formik
                initialValues={{
                  fullName: "",
                  organization: "",
                  email: "",
                  phone: "",
                  employees: "",
                  insuranceType: "",
                }}
                validationSchema={ConsultationSchema}
                onSubmit={async (values, { resetForm }) => {
                  const formdata = new FormData();
                  formdata.append("org_name", values.organization);
                  formdata.append("phone", values.phone);
                  formdata.append("email", values.email);
                  formdata.append("full_name", values.fullName);
                  formdata.append("number_of_employee", values.employees);
                  formdata.append("insurance_type", values.insuranceType);
                  const response = await authApi.post(
                    siteConfig.STORE_ENQUIRY,
                    formdata
                  );
                  if (response.data.success) {
                    toast.success("Will contact you soon");
                    resetForm();
                  } else {
                    toast.error("Some error occurred");
                  }
                }}
              >
                {({ isSubmitting }) => (
                  <Form className="space-y-4">
                    <div className="grid grid-cols-1 gap-4">
                      <div>
                        <Field
                          type="text"
                          name="fullName"
                          placeholder="Full Name"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#113a5f]"
                        />
                        <ErrorMessage
                          name="fullName"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                      <div>
                        <Field
                          type="text"
                          name="organization"
                          placeholder="Organization Name"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#113a5f]"
                        />
                        <ErrorMessage
                          name="organization"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Field
                          type="email"
                          name="email"
                          placeholder="Email Address"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#113a5f]"
                        />
                        <ErrorMessage
                          name="email"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                      <div>
                        <Field
                          type="text"
                          name="phone"
                          placeholder="Phone No"
                          maxLength={10}
                          onInput={(e: React.ChangeEvent<HTMLInputElement>) => {
                            e.target.value = e.target.value.replace(
                              /[^0-9]/g,
                              ""
                            );
                          }}
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#113a5f]"
                        />
                        <ErrorMessage
                          name="phone"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Field
                          as="select"
                          name="employees"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#113a5f]"
                        >
                          <option value="">Number of Employees</option>
                          <option value="0 to 20">0 to 20</option>
                          <option value="20 to 50">20 to 50</option>
                          <option value="50 to 100">50 to 100</option>
                          <option value="100 and more">100 and more</option>
                        </Field>
                        <ErrorMessage
                          name="employees"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                      <div>
                        <Field
                          as="select"
                          name="insuranceType"
                          className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#113a5f]"
                        >
                          <option value="">Select Insurance Type</option>
                          <option value="Health">Health</option>
                          <option value="Life">Life</option>
                          <option value="Accident">Accident</option>
                          <option value="SME">SME</option>
                          <option value="Institutional">Institutional</option>
                          <option value="Affinity">Affinity</option>
                        </Field>
                        <ErrorMessage
                          name="insuranceType"
                          component="div"
                          className="text-red-500 text-sm mt-1"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-[#317dac] hover:bg-[#113a5f] text-white font-semibold py-3 transition duration-300 rounded-[12px_12px_12px_0px]"
                    >
                      {isSubmitting
                        ? "Submitting..."
                        : "Submit & Get Personalized Consultation"}
                    </button>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
