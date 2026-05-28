import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// --- Interfaces ---
export interface Newsletter {
  id: number;
  email: string;
  status: "subscribed" | "unsubscribed";
  created_at: string;
  updated_at: string;
}

export interface Pagination {
  current_page: number;
  per_page: number;
  total: number;
  last_page: number;
}

interface NewsletterListResponse {
  status: boolean;
  data: {
    data: Newsletter[]; // Laravel's paginate() wraps list in 'data'
    current_page: number;
    per_page: number;
    total: number;
    last_page: number;
  };
}

interface NewsletterListState {
  loading: boolean;
  newsletters: Newsletter[];
  pagination: Pagination | null;
  error: string | null;
}

const initialState: NewsletterListState = {
  loading: false,
  newsletters: [],
  pagination: null,
  error: null,
};

// --- Thunk ---
export const fetchNewsletters = createAsyncThunk<
  NewsletterListResponse,
  { page?: number; per_page?: number; status?: string },
  { rejectValue: string }
>(
  "newsletter/fetchList",
  async ({ page = 1, per_page = 10, status }, { rejectWithValue }) => {
    try {
      let url = `${BASE_URL}${siteConfig.LIST_NEWSLETTER}?page=${page}&per_page=${per_page}`;
      if (status) url += `&status=${status}`;

      const response = await authApi.get(url);

      if (response?.status === 200 || response?.status === 201) {
        return response.data as NewsletterListResponse;
      } else {
        return rejectWithValue(
          response.data?.message || "Failed to fetch newsletters"
        );
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// --- Slice ---
const newsletterSlice = createSlice({
  name: "newsletter",
  initialState,
  reducers: {
    clearNewsletters: (state) => {
      state.loading = false;
      state.newsletters = [];
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchNewsletters.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchNewsletters.fulfilled, (state, action) => {
        state.loading = false;
        const payload = action.payload.data;

        // Laravel paginate() structure
        state.newsletters = payload.data;
        state.pagination = {
          current_page: payload.current_page,
          per_page: payload.per_page,
          total: payload.total,
          last_page: payload.last_page,
        };
      })
      .addCase(fetchNewsletters.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearNewsletters } = newsletterSlice.actions;
export default newsletterSlice.reducer;
