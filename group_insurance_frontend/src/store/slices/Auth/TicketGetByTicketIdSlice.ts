import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface TicketReply {
  // can extend later if replies contain user info, timestamps etc.
  [key: string]: any;
}

export interface TicketById {
  id: number | string;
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
  replies: TicketReply[];
}

interface TicketByIdState {
  loading: boolean;
  data: TicketById | null;
  error: string | null;
}

const initialState: TicketByIdState = {
  loading: false,
  data: null,
  error: null,
};

// Async thunk
export const fetchTicketById = createAsyncThunk<
  TicketById,
  string | number,
  { rejectValue: string }
>("tickets/fetchById", async (ticketId, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.GET_TICKET_BY_ID}/${ticketId}`
    );
    console.log("ticket by id response", response);

    if (response?.status === 200 || response?.status === 201) {
      return response.data as TicketById; // ✅ return single ticket object
    } else {
      return rejectWithValue("Failed to fetch ticket details");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

// Slice
const ticketByIdSlice = createSlice({
  name: "ticketById",
  initialState,
  reducers: {
    clearTicketById: (state) => {
      state.loading = false;
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTicketById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTicketById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchTicketById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearTicketById } = ticketByIdSlice.actions;
export default ticketByIdSlice.reducer;
