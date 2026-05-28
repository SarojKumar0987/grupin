import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Organization } from "../../types";
import { User } from "./AdminList";
interface OrganizationResponse {
  status: boolean;
  message: string;
  organization: Organization;
  users: User[];
}

interface OrganizationState {
  loading: boolean;
  organization: Organization | null;
  users: User[];
  error: string | null;
}

const initialState: OrganizationState = {
  loading: false,
  organization: null,
  users: [],
  error: null,
};

// Async thunk
export const fetchOrganizationDetails = createAsyncThunk<
  OrganizationResponse,
  number,
  { rejectValue: string }
>("organization/fetchDetails", async (id, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.GET_ORG_BY_ID}/${id}`
    );

    if (response?.status === 200 || response?.status === 201) {
      return response.data as OrganizationResponse;
    } else {
      return rejectWithValue(
        response.data?.message || "Failed to fetch organization details"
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
const organizationDetailSlice = createSlice({
  name: "organizationDetail",
  initialState,
  reducers: {
    clearOrganizationDetails: (state) => {
      state.loading = false;
      state.organization = null;
      state.users = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrganizationDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrganizationDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.organization = action.payload.organization;
        state.users = action.payload.users;
      })
      .addCase(fetchOrganizationDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearOrganizationDetails } = organizationDetailSlice.actions;
export default organizationDetailSlice.reducer;
