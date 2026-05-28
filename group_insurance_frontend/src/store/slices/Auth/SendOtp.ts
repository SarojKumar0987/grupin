import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";

interface SendOtpPayload {
  phone: string;
}

interface SendOtpState {
  loading: boolean;
  success: boolean;
  error: string | null;
}

//  Assuming API returns any data on success
interface SendOtpResponse {
  status: boolean;
  message: string;
  data: {
    phone: string;
  };
}

const initialState: SendOtpState = {
  loading: false,
  success: false,
  error: null,
};

// Async thunk for sending OTP
export const sendOtp = createAsyncThunk<
  SendOtpResponse, // return type (fulfilled)
  SendOtpPayload, // argument type
  { rejectValue: string } // rejected value type
>("auth/sendOtp", async (payload, { rejectWithValue }) => {
  try {
    const response = await axios.post(
      `${BASE_URL}${siteConfig.SEND_OTP}`,
      payload
    );
    if (response?.status === 200 || response?.status === 201) {
      return response.data as SendOtpResponse;
    } else {
      return rejectWithValue(response.data?.message || "Failed to send OTP");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

const signInSlice = createSlice({
  name: "signIn",
  initialState,
  reducers: {
    clearSendOtp: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(sendOtp.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(sendOtp.fulfilled, (state) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(sendOtp.rejected, (state, action) => {
        state.loading = false;
        // action.payload is string | undefined
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearSendOtp } = signInSlice.actions;
export default signInSlice.reducer;
