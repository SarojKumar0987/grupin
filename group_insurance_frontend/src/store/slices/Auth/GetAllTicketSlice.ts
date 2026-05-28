import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface TicketUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "super_admin" | "org_admin" | "employee" | "support";
  org_id: number;
  otp_expires_at: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface TicketOrganization {
  id: number;
  name: string;
  org_code: string;
  logo_url: string;
  qr_code_url: string;
  status: string;
  address_line1: string;
  address_line2: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  contact_person_name: string;
  contact_person_email: string;
  contact_person_phone: string;
  created_at: string;
  updated_at: string;
}

export interface Ticket {
  id: number;
  user_id: number;
  org_id: number;
  subject: string;
  description: string;
  category: string;
  status: "open" | "in_progress" | "resolved" | "closed";
  priority: "low" | "medium" | "high";
  sla_due_at: string | null;
  created_at: string;
  updated_at: string;
  user: TicketUser;
  organization: TicketOrganization;
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

interface TicketState {
  loading: boolean;
  data: Ticket[];
  error: string | null;
  pagination: Pagination | null;
}

const initialState: TicketState = {
  loading: false,
  data: [],
  error: null,
  pagination: null,
};


// Async thunk
export const fetchTickets = createAsyncThunk<
  { tickets: Ticket[]; pagination: Pagination },
  { page?: number; perPage?: number },
  { rejectValue: string }
>(
  "tickets/fetchAll",
  async ({ page = 1, perPage = 10 }, { rejectWithValue }) => {
    try {
      const response = await authApi.get(
        `${BASE_URL}${siteConfig.GET_ALL_TICKET}?page=${page}&per_page=${perPage}`
      );

      if (response?.status === 200 || response?.status === 201) {
        return {
          tickets: response.data.tickets,
          pagination: response.data.pagination,
        };
      } else {
        return rejectWithValue("Failed to fetch tickets");
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// Slice
const ticketSlice = createSlice({
  name: "tickets",
  initialState,
  reducers: {
    clearTickets: (state) => {
      state.loading = false;
      state.data = [];
      state.error = null;
      state.pagination = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTickets.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTickets.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.tickets;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchTickets.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearTickets } = ticketSlice.actions;
export default ticketSlice.reducer;