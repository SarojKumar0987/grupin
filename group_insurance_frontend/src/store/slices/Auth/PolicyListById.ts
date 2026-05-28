import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Organization } from "../../types";

// Policy type
export interface Policy {
  id: number;
  org_id: number;
  type: "health" | "pa" | "term" | "affinity";
  document_url: string;
  start_date: string;
  end_date: string;
  status: "active" | "inactive" | "expired";
  created_at: string;
  updated_at: string;
}

// Response type
interface PolicyDetailsResponse {
  status: boolean;
  message: string;
  organization: Organization;
  Policy: Policy[];
}

// Slice state type
interface PolicyDetailsState {
  loading: boolean;
  organization: Organization | null;
  policies: Policy[];
  error: string | null;
}

const initialState: PolicyDetailsState = {
  loading: false,
  organization: null,
  policies: [],
  error: null,
};

// Thunk
export const fetchPolicyDetails = createAsyncThunk<
  PolicyDetailsResponse,
  number,
  { rejectValue: string }
>("policies/fetchDetails", async (id, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.POLICY_LIST_BY_ORGID}/${id}`
    );

    if (response?.status === 200 || response?.status === 201) {
      return response.data as PolicyDetailsResponse;
    } else {
      return rejectWithValue(
        response.data?.message || "Failed to fetch policy details"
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
const policyDetailsSlice = createSlice({
  name: "policyDetails",
  initialState,
  reducers: {
    clearPolicyDetails: (state) => {
      state.loading = false;
      state.organization = null;
      state.policies = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPolicyDetails.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPolicyDetails.fulfilled, (state, action) => {
        state.loading = false;
        state.organization = action.payload.organization;
        state.policies = action.payload.Policy;
      })
      .addCase(fetchPolicyDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearPolicyDetails } = policyDetailsSlice.actions;
export default policyDetailsSlice.reducer;
