import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface OrganizationUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "org_admin" | "employee";
  org_id: number | null;
  otp_expires_at: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

interface OrganizationUserListResponse {
  status: boolean;
  message: string;
  users: OrganizationUser[];
  pagination: Pagination;
}

interface OrganizationUserListState {
  loading: boolean;
  data: OrganizationUser[];
  pagination: Pagination | null;
  error: string | null;
}

// Initial state
const initialState: OrganizationUserListState = {
  loading: false,
  data: [],
  pagination: null,
  error: null,
};

// Async thunk
export const fetchOrganizationUserList = createAsyncThunk<
  OrganizationUserListResponse,
  { page?: number; per_page?: number },
  { rejectValue: string }
>(
  "organization/fetchUserList",
  async ({ page = 1, per_page = 10 }, { rejectWithValue }) => {
    try {
      const response = await authApi.get(
        `${BASE_URL}${siteConfig.ORGANIZATION_USER_LIST}`,
        { params: { page, per_page } }
      );

      if (response?.status === 200 || response?.status === 201) {
        return response.data as OrganizationUserListResponse;
      } else {
        return rejectWithValue(
          response.data?.message || "Failed to fetch organization users"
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

// Slice
const organizationUserSlice = createSlice({
  name: "organizationUsers",
  initialState,
  reducers: {
    clearOrganizationUserList: (state) => {
      state.loading = false;
      state.data = [];
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrganizationUserList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrganizationUserList.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.users;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchOrganizationUserList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearOrganizationUserList } = organizationUserSlice.actions;
export default organizationUserSlice.reducer;
