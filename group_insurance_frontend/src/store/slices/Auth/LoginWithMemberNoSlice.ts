import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";

interface LoginPayload {
  member_number: string;
  dob: string;
}

interface Member {
  id: number;
  org_id: number;
  user_id: number;
  policy_id: number;
  employee_code: string;
  dob: string;
  member_number: string;
  ecard_url: string;
  coverage_details: any;
  status: string;
  created_at: string;
  updated_at: string;
}

interface LoginResponse {
  status: boolean;
  message: string;
  member: Member;
  access_token: string;
  expires_in: number;
  refresh_token: string;
  refresh_token_expires: number;
}

interface LoginState {
  loading: boolean;
  success: boolean;
  error: string | null;
  data: LoginResponse | null;
}

const initialState: LoginState = {
  loading: false,
  success: false,
  error: null,
  data: null,
};

// Async thunk for login by member number
export const loginByMemberNumber = createAsyncThunk<
  LoginResponse, // fulfilled return type
  LoginPayload, // argument type
  { rejectValue: string } // rejected value
>("auth/loginByMemberNumber", async (payload, { rejectWithValue }) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${siteConfig.SIGN_IN_BY_MEMBER_NO}`,
      payload
    );
    if (response?.status === 200 || response?.status === 201) {
      return response.data as LoginResponse;
    } else {
      return rejectWithValue(response.data?.message || "Login failed");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

const loginByMemberSlice = createSlice({
  name: "loginByMember",
  initialState,
  reducers: {
    clearLoginState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.data = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginByMemberNumber.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(loginByMemberNumber.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.data = action.payload;
      })
      .addCase(loginByMemberNumber.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearLoginState } = loginByMemberSlice.actions;
export default loginByMemberSlice.reducer;
