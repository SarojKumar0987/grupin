import { Navigate } from "react-router-dom";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";
import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";
import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
import FormElements from "./pages/Forms/FormElements";
import Blank from "./pages/Blank";
import AppLayout from "./layout/AppLayout";
import MemberMasterList from "./pages/memberMaster/MemberMasterList";
import ProtectedRoute from "./pages/AuthPages/ProtectedRoute";
import QrScannerPage from "./components/QrScanner/QrScannerPage";
import OrganizationForm from "./components/OrgForm/OrganizationForm";
import MemberMasterAddUpdate from "./pages/memberMaster/MemberMasterUpdateAdd";
import SupportExecutiveList from "./pages/SupportExecutive/SupportExecutiveList";
import OrganizationList from "./pages/Organization/OrganizationList";
import SupportExecutiveForm from "./pages/SupportExecutive/SupportExecutveAddUpdate";
import OrgMemberList from "./pages/OrgAdmin/OrgMemberList";
import OrgMemberAddUpdate from "./pages/OrgAdmin/OrgMemberAddUpdate";
import Tickets from "./pages/Support/Tickets";
import GroupInSestion from "./components/GroupIn/GroupInSestion";
import TicketAddUpdate from "./pages/Support/TicketAddUpdate";
import ChatBox from "./pages/Support/ChatBox";
import PolicyList from "./pages/Policies/PolicyList";
import HeaderFooterLayout from "./layout/HeaderFooterLayout";
import Enquiry from "./pages/Enquiry/Enquiry";
import AboutUs from "./pages/GroupInLeout/AboutUs";
import NotificationList from "./pages/Newsletter/NotificationList";
import PolicyAddUpdate from "./pages/Policies/PolicyAddUpdate";
import InvoiceUpload from "./pages/InvoiceManagement/InvoiceUpload";
import InvoiceManagement from "./pages/InvoiceManagement/InvoiceManagement";
import DashboardHome from "./pages/Dashboard/DashboardHome";
import ECardView from "./pages/E-card/ECardView";
import ContactUs from "./pages/GroupInLeout/ContactUs";
import EcardUpload from "./pages/Policies/EcardUpload";
import Services from "./pages/GroupInLeout/Services";
import CustomServices1 from "./pages/GroupInLeout/CustomServices1";
import bg_img from "./images/logo/page-header-bg2.jpg";
import lifeInsurance from "./images/logo/life-insurance.jpg";
import healthInsurance from "./images/logo/health-insurance.jpg";
import wellnessEmployeeBenefits from "./images/logo/wellness-employee-benefits.jpg";
import customCorporatePlans from "./images/logo/custom-corporate-plans.jpg";
import affinityPlans from "./images/logo/affinity-plans.jpg";
import accidentInsurance from "./images/logo/accident-insurance.jpg";
import PolicyView from "./pages/Policies/PolicyView";
import NewsLetterList from "./pages/Newsletter/NewsLetterList";

const routes = [
  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
  {
    path: "/app",
    element: (
      <ProtectedRoute>
        <AppLayout />
      </ProtectedRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "profile", element: <UserProfiles /> },
      { path: "calendar", element: <Calendar /> },
      { path: "blank", element: <Blank /> },
      { path: "form-elements", element: <FormElements /> },
      { path: "basic-tables", element: <BasicTables /> },
      { path: "alerts", element: <Alerts /> },
      { path: "avatars", element: <Avatars /> },
      { path: "badge", element: <Badges /> },
      { path: "buttons", element: <Buttons /> },
      { path: "images", element: <Images /> },
      { path: "videos", element: <Videos /> },
      { path: "line-chart", element: <LineChart /> },
      { path: "bar-chart", element: <BarChart /> },
      { path: "member-master", element: <MemberMasterList /> },
      { path: "member-master/add-member/", element: <MemberMasterAddUpdate /> },
      { path: "support/support-executive", element: <SupportExecutiveList /> },
      {
        path: "support/support-executive/add",
        element: <SupportExecutiveForm />,
      },
      {
        path: "support/support-executive/update/:id",
        element: <SupportExecutiveForm />,
      },
      {
        path: "organization/organization-list",
        element: <OrganizationList />,
      },
      { path: "organization/add-organization", element: <OrganizationForm /> },
      {
        path: "organization/add-organization/:id",
        element: <OrganizationForm />,
      },
      { path: "organization-admin/org-list", element: <OrgMemberList /> },
      { path: "organization-admin/add", element: <OrgMemberAddUpdate /> },
      {
        path: "organization-admin/update/:id",
        element: <OrgMemberAddUpdate />,
      },
      // { path: "/member-management", element: <MemberManagement /> },
      { path: "support/tickets", element: <Tickets /> },
      { path: "support/tickets-form", element: <TicketAddUpdate /> },
      { path: "chat/:id", element: <ChatBox /> },
      { path: "policy/policy-list", element: <PolicyList /> },
      { path: "policy/policy-add", element: <PolicyAddUpdate /> },
      { path: "policy/policy-update/:id", element: <PolicyAddUpdate /> },
      { path: "policy/policy-view/:id", element: <PolicyView /> },
      { path: "support/enquiry", element: <Enquiry /> },
      { path: "notification", element: <NotificationList /> },
      { path: "invoice-management", element: <InvoiceManagement /> },
      { path: "invoice-upload", element: <InvoiceUpload /> },
      { path: "invoice-update/:id", element: <InvoiceUpload /> },
      { path: "ecard-view", element: <ECardView /> },
      { path: "policy/ecard", element: <EcardUpload /> },
      { path:"newsletter-list", element:<NewsLetterList />}
    ],
  },
  {
    path: "/",
    element: <HeaderFooterLayout />,
    children: [
      { index: true, element: <GroupInSestion /> },
      { path: "contact-us", element: <ContactUs /> },
      { path: "about-us", element: <AboutUs /> },
      {
        path: "services",
        element: (
          <Services
            title="Services"
            breadcrumbs={[
              { label: "Home", path: "/" },
              { label: "Services", path: "/services" },
            ]}
          />
        ),
      },
      // {
      //   path: "health-insurance",
      //   element: (
      //     <CustomServices
      //       title="Group Health Insurance"
      //       breadcrumbs={[
      //         { label: "Home", path: "/" },
      //         { label: "Group Health Insurance", path: "/health-insurance" },
      //       ]}
      //     />
      //   ),
      // },
      {
        path: "health-insurance",
        element: (
          <CustomServices1
            title="Group Health Insurance"
            breadcrumbs={[
              { label: "Home", path: "/" },
              { label: "Group Health Insurance", path: "/health-insurance" },
            ]}
            bannerImage={bg_img}
            serviceImage={healthInsurance}
            introText={[
              "Group Health Insurance protects employees and their families against unexpected medical expenses. It ensures timely access to quality healthcare without financial stress.",
              "Our plans cover hospitalization, maternity, day-care treatments, and more — offering complete wellness solutions for organizations of all sizes.",
            ]}
            highlights={[
              {
                title: "Complete Healthcare Protection",
                desc: "Covers medical expenses including pre and post-hospitalization, day-care procedures, and OPD.",
              },
              {
                title: "Cashless Hospital Network",
                desc: "Access 10,000+ hospitals across India for smooth, cashless treatment.",
              },
              {
                title: "Tailored for Corporates",
                desc: "Custom plan designs suited to your company’s workforce and budget.",
              },
              {
                title: "Digital Policy Management",
                desc: "Manage policy, add members, and file claims online with ease.",
              },
            ]}
            features={[
              {
                title: "Hassle-Free Claim Process",
                desc: "Streamlined, paperless claim handling and real-time support.",
                iconType: "timer",
              },
              {
                title: "24×7 Helpline Support",
                desc: "Round-the-clock assistance for HRs and employees.",
                iconType: "support",
              },
            ]}
            benefits={[
              { title: "Covers Pre-existing Diseases" },
              { title: "Maternity & Newborn Benefits" },
              { title: "Wellness & Preventive Health Checkups" },
              { title: "Customizable Add-on Covers" },
            ]}
            faqs={[
              {
                q: "What is covered under Group Health Insurance?",
                a: "Hospitalization, surgeries, maternity, and other medical treatments as per the chosen plan.",
              },
              {
                q: "Can dependents be added?",
                a: "Yes, employees can include spouse, children, and parents depending on company policy.",
              },
              {
                q: "Is there any waiting period?",
                a: "Most group policies have no or minimal waiting periods, depending on the insurer.",
              },
            ]}
          />
        ),
      },

      {
        path: "life-insurance",
        element: (
          <CustomServices1
            title="Group Life Insurance"
            breadcrumbs={[
              { label: "Home", path: "/" },
              { label: "Group Life Insurance", path: "/life-insurance" },
            ]}
            bannerImage={bg_img}
            serviceImage={lifeInsurance}
            introText={[
              "Group Life Insurance offers financial protection to employees' families in case of unforeseen events.",
              "This benefit not only safeguards employees but also builds long-term trust and loyalty within your organization.",
            ]}
            highlights={[
              {
                title: "Employee Financial Security",
                desc: "Offers death benefits ensuring family stability during tough times.",
              },
              {
                title: "Flexible Sum Insured Options",
                desc: "Choose between fixed or salary-linked coverage options.",
              },
              {
                title: "No Medicals Required",
                desc: "Simplified enrollment without medical checkups for most groups.",
              },
              {
                title: "Tax Benefits for Employer",
                desc: "Premiums paid by employers qualify for tax deductions.",
              },
            ]}
            features={[
              {
                title: "Quick Claim Settlement",
                desc: "Fast and transparent claim processing through dedicated experts.",
                iconType: "timer",
              },
              {
                title: "24×7 Assistance",
                desc: "Expert helpdesk to guide HR and employees through claim steps.",
                iconType: "support",
              },
            ]}
            benefits={[
              { title: "Accidental Death & Disability Cover" },
              { title: "Critical Illness Rider" },
              { title: "Tax Deduction for Employers" },
              { title: "Peace of Mind for Employees" },
            ]}
            faqs={[
              {
                q: "What is Group Life Insurance?",
                a: "It’s a life cover policy that protects employees under one master plan.",
              },
              {
                q: "Is medical check-up required?",
                a: "Not required for most corporate groups with sufficient member size.",
              },
              {
                q: "Can coverage vary by employee grade?",
                a: "Yes, sum insured can differ by designation or salary level.",
              },
            ]}
          />
        ),
      },

      {
        path: "accident-insurance",
        element: (
          <CustomServices1
            title="Employee Accident Insurance"
            breadcrumbs={[
              { label: "Home", path: "/" },
              {
                label: "Employee Accident Insurance",
                path: "/accident-insurance",
              },
            ]}
            bannerImage={bg_img}
            serviceImage={accidentInsurance}
            introText={[
              "Employee Accident Insurance protects your workforce from unforeseen injuries, disabilities, or death due to accidents.",
              "It ensures financial security for employees and their families while enhancing your company’s welfare portfolio.",
            ]}
            highlights={[
              {
                title: "24x7 Worldwide Coverage",
                desc: "Protection against accidental death or disability anywhere, anytime.",
              },
              {
                title: "Income Replacement Benefit",
                desc: "Provides financial support during temporary or permanent disability.",
              },
              {
                title: "Low Premium, High Value",
                desc: "Comprehensive protection at very affordable premium rates.",
              },
              {
                title: "Supports Company CSR Goals",
                desc: "Helps build a culture of safety and care within the organization.",
              },
            ]}
            features={[
              {
                title: "Instant Claim Support",
                desc: "Dedicated accident claim desk for fast settlements.",
                iconType: "timer",
              },
              {
                title: "24/7 Assistance",
                desc: "Helpline for claim updates and emergency guidance.",
                iconType: "support",
              },
            ]}
            benefits={[
              { title: "Covers Accidental Death" },
              { title: "Partial & Permanent Disability" },
              { title: "Accidental Medical Expenses" },
              { title: "Repatriation & Funeral Benefits" },
            ]}
            faqs={[
              {
                q: "Does this policy cover road accidents?",
                a: "Yes, it covers all types of accidental injuries and deaths, including road mishaps.",
              },
              {
                q: "Are employees covered outside India?",
                a: "Yes, global coverage is available under most plans.",
              },
              {
                q: "Can temporary employees be covered?",
                a: "Yes, depending on company policy and insurer terms.",
              },
            ]}
          />
        ),
      },

      {
        path: "affinity-plans",
        element: (
          <CustomServices1
            title="Affinity Group Plans"
            breadcrumbs={[
              { label: "Home", path: "/" },
              { label: "Affinity Group Plans", path: "/affinity-plans" },
            ]}
            bannerImage={bg_img}
            serviceImage={affinityPlans}
            introText={[
              "Affinity Plans are insurance solutions designed for associations, clubs, unions, or member groups.",
              "They offer exclusive benefits, discounted premiums, and easy onboarding for group members.",
            ]}
            highlights={[
              {
                title: "Customizable Coverage",
                desc: "Tailor policies as per member needs and risk profiles.",
              },
              {
                title: "Discounted Premium Rates",
                desc: "Get access to lower premiums negotiated for large affinity groups.",
              },
              {
                title: "Flexible Plan Options",
                desc: "Health, Life, Accident — all available under one umbrella plan.",
              },
              {
                title: "Member Retention Advantage",
                desc: "Enhances group loyalty through value-added protection.",
              },
            ]}
            features={[
              {
                title: "Quick Member Enrollment",
                desc: "Bulk addition of members with easy digital onboarding.",
                iconType: "timer",
              },
              {
                title: "Dedicated Relationship Manager",
                desc: "End-to-end policy and claims support for group admins.",
                iconType: "support",
              },
            ]}
            benefits={[
              { title: "Affordable Group Rates" },
              { title: "Flexible Coverage Choices" },
              { title: "Multi-policy Options (Health, Life, Accident)" },
              { title: "Digital Enrollment & Claims" },
            ]}
            faqs={[
              {
                q: "Who can buy an Affinity Plan?",
                a: "Any association, society, club, or professional network can avail affinity-based group cover.",
              },
              {
                q: "What benefits do members get?",
                a: "Exclusive coverage, lower premiums, and faster service access.",
              },
              {
                q: "Can non-members join?",
                a: "No, only verified group members are eligible for the plan.",
              },
            ]}
          />
        ),
      },

      {
        path: "custom-corporate-plans",
        element: (
          <CustomServices1
            title="Custom Corporate Plans"
            breadcrumbs={[
              { label: "Home", path: "/" },
              {
                label: "Custom Corporate Plans",
                path: "/custom-corporate-plans",
              },
            ]}
            bannerImage={bg_img}
            serviceImage={customCorporatePlans}
            introText={[
              "Custom Corporate Plans empower businesses to design their own combination of insurance and wellness benefits.",
              "From small startups to large enterprises, we build flexible group insurance programs that fit perfectly with organizational goals.",
            ]}
            highlights={[
              {
                title: "Mix & Match Coverage",
                desc: "Combine Life, Health, and Accident covers into one tailored policy.",
              },
              {
                title: "Budget-Optimized Plans",
                desc: "Create plans that fit your company’s cost structure without compromising coverage.",
              },
              {
                title: "Seamless HR Integration",
                desc: "APIs and dashboards for easy employee data management.",
              },
              {
                title: "Multi-Insurer Collaboration",
                desc: "We collaborate with top insurers to get you the best deals.",
              },
            ]}
            features={[
              {
                title: "Smart Customization",
                desc: "Choose benefits, limits, and riders as per your company’s need.",
                iconType: "timer",
              },
              {
                title: "Dedicated Account Manager",
                desc: "Personalized assistance throughout the policy lifecycle.",
                iconType: "support",
              },
            ]}
            benefits={[
              { title: "Comprehensive Employee Protection" },
              { title: "HR Dashboard for Policy Management" },
              { title: "Cost Control & Transparency" },
              { title: "Multi-insurer Quote Comparison" },
            ]}
            faqs={[
              {
                q: "What are Custom Corporate Plans?",
                a: "They are tailor-made insurance packages combining multiple cover types under one umbrella.",
              },
              {
                q: "Can we choose multiple insurers?",
                a: "Yes, we help negotiate and integrate plans from multiple insurers.",
              },
              {
                q: "Are these plans suitable for SMEs?",
                a: "Absolutely! Plans can be designed even for small groups of 10+ employees.",
              },
            ]}
          />
        ),
      },

      {
        path: "wellness-employee-benefits",
        element: (
          <CustomServices1
            title="Wellness & Employee Benefits"
            breadcrumbs={[
              { label: "Home", path: "/" },
              {
                label: "Wellness & Employee Benefits",
                path: "/wellness-employee-benefits",
              },
            ]}
            bannerImage={bg_img}
            serviceImage={wellnessEmployeeBenefits}
            introText={[
              "Wellness & Employee Benefits programs focus on preventive care and holistic employee well-being.",
              "They go beyond insurance — covering health checkups, mental wellness, fitness sessions, and more.",
            ]}
            highlights={[
              {
                title: "Preventive Health Focus",
                desc: "Annual health check-ups and wellness initiatives for employees.",
              },
              {
                title: "Mental Health Support",
                desc: "Access to professional counseling and stress management sessions.",
              },
              {
                title: "Rewards for Healthy Living",
                desc: "Engagement programs that reward healthy habits.",
              },
              {
                title: "Improved Productivity",
                desc: "Boosts morale, retention, and overall workplace performance.",
              },
            ]}
            features={[
              {
                title: "Digital Wellness Portal",
                desc: "Track health stats, book sessions, and access rewards.",
                iconType: "timer",
              },
              {
                title: "Dedicated Health Coach Support",
                desc: "Personalized guidance for employees on fitness and nutrition.",
                iconType: "support",
              },
            ]}
            benefits={[
              { title: "Comprehensive Health & Fitness Programs" },
              { title: "Mental & Emotional Well-being" },
              { title: "Workplace Wellness Initiatives" },
              { title: "Preventive Health Checkups" },
            ]}
            faqs={[
              {
                q: "Are wellness benefits included in group insurance?",
                a: "Yes, many plans integrate wellness programs as part of the coverage.",
              },
              {
                q: "Do employees need to pay extra?",
                a: "It depends on the package — some wellness benefits are fully covered by employers.",
              },
              {
                q: "How do wellness programs help companies?",
                a: "They reduce absenteeism, improve retention, and enhance employee satisfaction.",
              },
            ]}
          />
        ),
      },
    ],
  },
  { path: "/signin", element: <SignIn /> },
  { path: "/:companyCode/signin", element: <SignIn /> },
  { path: "/signup", element: <SignUp /> },
  { path: "/qr-scanner", element: <QrScannerPage /> },
  { path: "/404", element: <NotFound /> },
  { path: "*", element: <Navigate to="/404" replace /> },
];

export default routes;
