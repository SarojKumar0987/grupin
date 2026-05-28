import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";

interface VerifyOtpPayload {
  phone: string;
  otp: string;
}

interface VerifyOtpState {
  loading: boolean;
  success: boolean;
  error: string | null;
  accessToken: string | null;
  refreshToken: string | null;
  expiresIn: number | null;
  refreshTokenExpires: number | null;
}

interface VerifyOtpResponse {
  status: boolean;
  message: string;
  data: {
    access_token: string;
    expires_in: number;
    refresh_token: string;
    refresh_token_expires: number;
  };
}

const initialState: VerifyOtpState = {
  loading: false,
  success: false,
  error: null,
  accessToken: null,
  refreshToken: null,
  expiresIn: null,
  refreshTokenExpires: null,
};

// -------- verifyOtp thunk ----------
export const verifyOtp = createAsyncThunk<
  VerifyOtpResponse,
  VerifyOtpPayload,
  { rejectValue: string }
>("auth/verifyOtp", async (payload, { rejectWithValue }) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${siteConfig.VERIFY_OTP}`,
      payload
    );
    if (response?.status === 200 || response?.status === 201) {
      return response.data as VerifyOtpResponse;
    } else {
      return rejectWithValue(response.data?.message || "Failed to verify OTP");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

const verifyOtpSlice = createSlice({
  name: "verifyOtp",
  initialState,
  reducers: {
    clearVerifyOtp: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.accessToken = null;
      state.refreshToken = null;
      state.expiresIn = null;
      state.refreshTokenExpires = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(verifyOtp.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(verifyOtp.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.accessToken = action.payload.data.access_token;
        state.refreshToken = action.payload.data.refresh_token;
        state.expiresIn = action.payload.data.expires_in;
        state.refreshTokenExpires = action.payload.data.refresh_token_expires;
      })
      .addCase(verifyOtp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearVerifyOtp } = verifyOtpSlice.actions;
export default verifyOtpSlice.reducer;
