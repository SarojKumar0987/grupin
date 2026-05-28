import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Organization } from "../../types";

// Types
export interface Policy {
  id: number;
  org_id: number;
  name: string;
  type: "health" | "pa" | "term" | "affinity";
  document_urls: string[];
  start_date: string;
  end_date: string;
  status: "active" | "inactive" | "expired";
  created_at: string;
  updated_at: string;
  organization?: Organization;
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

interface PolicyListResponse {
  status: boolean;
  message: string;
  policies: Policy[];
  pagination: Pagination;
}

interface PolicyListState {
  loading: boolean;
  data: Policy[];
  pagination: Pagination | null;
  error: string | null;
}

// Initial state
const initialState: PolicyListState = {
  loading: false,
  data: [],
  pagination: null,
  error: null,
};

// Thunk with page parameter
// Thunk with optional page and per_page
export const fetchPolicyList = createAsyncThunk<
  PolicyListResponse,
  { page?: number | null; per_page?: number | null } | undefined,
  { rejectValue: string }
>(
  "policies/fetchList",
  async (args, { rejectWithValue }) => {
    const page = args?.page;
    const per_page = args?.per_page;

    const params = new URLSearchParams();
    if (page != null) params.append("page", page.toString());
    if (per_page != null) params.append("per_page", per_page.toString());

    const queryString = params.toString();
    const url = `${BASE_URL}${siteConfig.POLICY_LIST}${queryString ? `?${queryString}` : ""}`;

    try {
      const response = await authApi.get(url);
      if (response?.status === 200 || response?.status === 201) {
        return response?.data as PolicyListResponse;
      } else {
        return rejectWithValue(response.data?.message || "Failed to fetch policies");
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosError.response?.data?.message || "Something went wrong");
    }
  }
);



// Slice
const policySlice = createSlice({
  name: "policies",
  initialState,
  reducers: {
    clearPolicyList: (state) => {
      state.loading = false;
      state.data = [];
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPolicyList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPolicyList.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.policies;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchPolicyList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearPolicyList } = policySlice.actions;
export default policySlice.reducer;
