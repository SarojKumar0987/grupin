import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit";
import { authApi } from "../../../utils/api";
import siteConfig from "../../../utils/siteConfig";

export interface Organization {
  id: number;
  name: string;
  org_code: string;
  logo_url?: string;
  qr_code_url?: string;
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
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

interface OrganizationState {
  data: Organization[];
  pagination: Pagination | null;
  loading: boolean;
  error: string | null;
}


const initialState: OrganizationState = {
  data: [],
  pagination: null,
  loading: false,
  error: null,
};


// Define the arguments type
type FetchOrganizationsArgs = {
  page?: number;
  perPage?: number;
};

export const fetchOrganizations = createAsyncThunk(
  "organization/fetchOrganizations",
  async (
    args: FetchOrganizationsArgs | void = {},
    { rejectWithValue }
  ) => {
    const { page = 1, perPage = 10 } = (args || {}) as FetchOrganizationsArgs; 

    try {
      const { data } = await authApi.get(
        `${siteConfig.GET_ALL_ORGANIZATION}?page=${page}&per_page=${perPage}`
      );

      if (data?.status) {
        return {
          data: data.organizations.data,
          pagination: {
            current_page: data.organizations.current_page,
            last_page: data.organizations.last_page,
            per_page: data.organizations.per_page,
            total: data.organizations.total,
          },
        };
      } else {
        return rejectWithValue("Failed to fetch organizations");
      }
    } catch (error: any) {
      return rejectWithValue(error.message || "Something went wrong");
    }
  }
);


const OrganizationSlice = createSlice({
  name: "organization",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrganizations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchOrganizations.fulfilled,
        (state, action: PayloadAction<{ data: Organization[]; pagination: Pagination }>) => {
          state.loading = false;
          state.data = action.payload.data;
          state.pagination = action.payload.pagination;
        }
      )
      .addCase(fetchOrganizations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default OrganizationSlice.reducer;
