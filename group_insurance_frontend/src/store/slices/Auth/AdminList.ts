import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "super_admin" | "org_admin" | "employee" | "support";
  org_id?: number | null;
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

interface UserListResponse {
  status: boolean;
  message: string;
  users: User[];
  pagination: Pagination;
}

interface UserListState {
  loading: boolean;
  data: User[];
  pagination: Pagination | null;
  error: string | null;
}

const initialState: UserListState = {
  loading: false,
  data: [],
  pagination: null,
  error: null,
};

// Async thunk with pagination params
export const fetchSuperAdminAndSupportUsers = createAsyncThunk<
  UserListResponse,
  { page?: number; per_page?: number },
  { rejectValue: string }
>("user/fetchSuperAdminAndSupport", async (params, { rejectWithValue }) => {
  try {
    const { page = 1, per_page = 10 } = params || {};
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.ADMIN_LIST}?page=${page}&per_page=${per_page}`
    );

    if (response?.status === 200 || response?.status === 201) {
      return response.data as UserListResponse;
    } else {
      return rejectWithValue(response.data?.message || "Failed to fetch users");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

// Slice
const superAdminSupportSlice = createSlice({
  name: "superAdminSupportUsers",
  initialState,
  reducers: {
    clearSuperAdminSupportUsers: (state) => {
      state.loading = false;
      state.data = [];
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuperAdminAndSupportUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuperAdminAndSupportUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.users;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchSuperAdminAndSupportUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearSuperAdminSupportUsers } = superAdminSupportSlice.actions;
export default superAdminSupportSlice.reducer;
