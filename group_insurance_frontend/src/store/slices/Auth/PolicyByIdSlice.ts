import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Policy } from "./PolicyList"; // reuse Policy type

// Response type
interface PolicyByIdResponse {
  status: boolean;
  message: string;
  policy: Policy;
}

// State type
interface PolicyByIdState {
  loading: boolean;
  data: Policy | null;
  error: string | null;
}

// Initial state
const initialState: PolicyByIdState = {
  loading: false,
  data: null,
  error: null,
};

// Thunk (with policyId as payload)
export const fetchPolicyById = createAsyncThunk<
  PolicyByIdResponse,
  number | string,
  { rejectValue: string }
>("policies/fetchById", async (policyId, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.POLICY_BY_ID}/${policyId}`
    );

    if (response?.status === 200 || response?.status === 201) {
      return response?.data as PolicyByIdResponse;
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
const policyByIdSlice = createSlice({
  name: "policyById",
  initialState,
  reducers: {
    clearPolicyById: (state) => {
      state.loading = false;
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPolicyById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPolicyById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.policy;
      })
      .addCase(fetchPolicyById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearPolicyById } = policyByIdSlice.actions;
export default policyByIdSlice.reducer;
