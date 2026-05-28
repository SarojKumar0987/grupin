import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface ProfileUser {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "super_admin" | "org_admin" | "employee" | "support";
  org_id?: number | null;
  otp_expires_at?: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface MemberProfile {
  id: number;
  org_id: number;
  user_id: number;
  policy_id: number;
  employee_code: string;
  dob: string;
  member_number: string;
  ecard_url: string;
  coverage_details: string | null;
  status: string;
  created_at: string;
  updated_at: string;
  user_details: ProfileUser;
}

// Union response
type ProfileData = { user: ProfileUser } | { member: MemberProfile };

interface GetProfileResponse {
  status: boolean;
  message: string;
  data: ProfileData;
}

interface ProfileState {
  loading: boolean;
  data: ProfileUser | null;
  error: string | null;
}

const initialState: ProfileState = {
  loading: false,
  data: null,
  error: null,
};

// Helper to normalize response
export const normalizeProfile = (res: GetProfileResponse): ProfileUser => {
  if ("user" in res.data) {
    return res.data.user;
  } else {
    return res.data.member.user_details;
  }
};

// Async thunk
export const fetchUserProfile = createAsyncThunk<
  GetProfileResponse,
  void,
  { rejectValue: string }
>("profile/fetch", async (_, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.GET_USER_PROFILE}`
    );
    console.log("fetchUserProfile response", response);

    if (response?.status === 200 || response?.status === 201) {
      return response.data as GetProfileResponse;
    } else {
      return rejectWithValue(
        (response.data as any)?.message || "Failed to fetch profile"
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
const useProfileSlice = createSlice({
  name: "userProfile",
  initialState,
  reducers: {
    clearUserProfile: (state) => {
      state.loading = false;
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        // Works for both { user } and { member }
        state.data = normalizeProfile(action.payload);
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearUserProfile } = useProfileSlice.actions;
export default useProfileSlice.reducer;
