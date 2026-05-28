import organizationReducer from "./slices/Auth/OrganisationList";
import MemberListReducer from "./slices/Auth/MemberList";
import PolicyReducer from "./slices/Auth/PolicyList";
import MemberReducer from "./slices/Auth/SingleMember";
import AdminListReducer from "./slices/Auth/AdminList";
import OrgUserListReducer from "./slices/Auth/OrgListSlice";
import organizationByIDReducer from "./slices/Auth//GetOrganisationByID";
import organizationReducerNew from "./slices/Auth/OrganizationSlice";
import getEmployeeByIdReducer from "./slices/Auth/UserGetByIdSlice";
import adminSupportByIDReducer from "./slices/Auth/GetAdminSupportByIdSlice";
import MemberDetailsOrgIDDetails from "./slices/Auth/MemberDetailsOrgID";
import getUserProfileDetails from "./slices/Auth/UserProfileSlice";
import getPolicyOrgID from "./slices/Auth/PolicyListById";
import getEnquiries from "./slices/Auth/AllEnquiries";
import getPolicyByIdReducer from "./slices/Auth/PolicyByIdSlice";
import fetchNotificationsReducer from "./slices/Auth/NotificationSlice";
import invoiceReducer from "./slices/Auth/InvoiceList";
import fetchTicketsReducer from "./slices/Auth/GetAllTicketSlice";
import fetchTicketByIdReducer from "./slices/Auth/TicketGetByTicketIdSlice";
import userNotificaationReducer from "./slices/Auth/NotificationUser";
import newsletterReducer from "./slices/Auth/GetNewsLetter";
import scrollReducer from "./slices/Auth/scrollSlice";
import invoiceByInvoiveNumberReducer from "./slices/Auth/InvoicesByInvoiveNoSlice";

const rootReducer = {
  organization: organizationReducer,
  memberList: MemberListReducer,
  policylist: PolicyReducer,
  singleuser: MemberReducer,
  adminlist: AdminListReducer,
  orgUserlist: OrgUserListReducer,
  organizationNew: organizationReducerNew,
  getEmployeeById: getEmployeeByIdReducer,
  orgByID: organizationByIDReducer,
  adminSupportByID: adminSupportByIDReducer,
  memberDetailsOrgID: MemberDetailsOrgIDDetails,
  getUserProfile: getUserProfileDetails,
  getPolicyOrgID: getPolicyOrgID,
  allEnquiries: getEnquiries,
  getPolicyById: getPolicyByIdReducer,
  fetchNotifications: fetchNotificationsReducer,
  invoicelist: invoiceReducer,
  fetchTickets: fetchTicketsReducer,
  fetchTicketById: fetchTicketByIdReducer,
  userNotificaation: userNotificaationReducer,
  newsletter: newsletterReducer,
  scroll: scrollReducer,
  invoiceByInvoiveNumber: invoiceByInvoiveNumberReducer,
};

export default rootReducer;
