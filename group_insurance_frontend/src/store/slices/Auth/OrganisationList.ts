import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

interface Organization {
  id: number;
  name: string;
  org_code?: string | null;
  logo_url?: string | null;
  qr_code_url?: string | null;
  status: "active" | "inactive";
  address_line1: string;
  address_line2?: string | null;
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

interface OrganizationListResponse {
  status: boolean;
  message: string;
  organizations: {
    data: Organization[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

interface OrganizationListPayload {
  per_page?: number;
  page?: number;
}

interface OrganizationListState {
  loading: boolean;
  data: Organization[];
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
  error: string | null;
}

// Initial state
const initialState: OrganizationListState = {
  loading: false,
  data: [],
  currentPage: 1,
  lastPage: 1,
  perPage: 10,
  total: 0,
  error: null,
};

// Async thunk for fetching organizations
export const fetchOrganizationList = createAsyncThunk<
  OrganizationListResponse,
  OrganizationListPayload | undefined,
  { rejectValue: string }
>("organization/fetchList", async (payload = {}, { rejectWithValue }) => {
  try {
    const { per_page = 10, page = 1 } = payload;
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.ORGANIZATION_LIST}`,
      {
        params: { per_page, page },
      }
    );

    if (response?.status === 200 || response?.status === 201) {
      return response.data as OrganizationListResponse;
    } else {
      return rejectWithValue(
        response.data?.message || "Failed to fetch organizations"
      );
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

// Slice
const organizationSlice = createSlice({
  name: "organization",
  initialState,
  reducers: {
    clearOrganizationList: (state) => {
      state.loading = false;
      state.data = [];
      state.currentPage = 1;
      state.lastPage = 1;
      state.perPage = 10;
      state.total = 0;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrganizationList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrganizationList.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.organizations.data;
        state.currentPage = action.payload.organizations.current_page;
        state.lastPage = action.payload.organizations.last_page;
        state.perPage = action.payload.organizations.per_page;
        state.total = action.payload.organizations.total;
      })
      .addCase(fetchOrganizationList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearOrganizationList } = organizationSlice.actions;
export default organizationSlice.reducer;
