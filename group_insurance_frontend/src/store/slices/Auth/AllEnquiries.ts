import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

export interface Enquiry {
  id: number;
  name: string;
  phone: string;
  email?: string | null;
  status: string;
  pincode?: string | null;
  created_at: string;
  updated_at: string;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}

interface EnquiryListResponse {
  message: string;
  data: Enquiry[];
  pagination: Pagination;
}

interface EnquiryListState {
  loading: boolean;
  enquiries: Enquiry[];
  pagination: Pagination | null;
  error: string | null;
}

const initialState: EnquiryListState = {
  loading: false,
  enquiries: [],
  pagination: null,
  error: null,
};

export const fetchEnquiries = createAsyncThunk<
  EnquiryListResponse,
  { page?: number; per_page?: number },
  { rejectValue: string }
>("enquiry/fetchList", async ({ page = 1, per_page = 10 }, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.LIST_ENQUIRY}?page=${page}&per_page=${per_page}`
    );

    if (response?.status === 200 || response?.status === 201) {
      return response.data as EnquiryListResponse;
    } else {
      return rejectWithValue(response.data?.message || "Failed to fetch enquiries");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

const enquirySlice = createSlice({
  name: "enquiry",
  initialState,
  reducers: {
    clearEnquiries: (state) => {
      state.loading = false;
      state.enquiries = [];
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchEnquiries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchEnquiries.fulfilled, (state, action) => {
        state.loading = false;
        state.enquiries = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchEnquiries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearEnquiries } = enquirySlice.actions;
export default enquirySlice.reducer;