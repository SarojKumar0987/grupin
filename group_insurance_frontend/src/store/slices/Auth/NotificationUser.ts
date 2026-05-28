import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Notification type
export interface Notification {
  id: number;
  user_id: number;
  org_id: number;
  type: string;
  message: string;
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

// Response interface
interface NotificationResponse {
  status: boolean;
  message: string;
  data: Notification[];
}

// Slice state
interface NotificationState {
  loading: boolean;
  data: Notification[];
  error: string | null;
}

// Initial state
const initialState: NotificationState = {
  loading: false,
  data: [],
  error: null,
};

// Async thunk
export const fetchUserNotifications = createAsyncThunk<
  NotificationResponse,
  void,
  { rejectValue: string }
>(
  "notificationUser/fetchUserNotifications",
  async (_, { rejectWithValue }) => {
    try {
      const response = await authApi.get(
        `${BASE_URL}${siteConfig.NOTIFICATIONS_USER}`
      );

      if (response?.status === 200 || response?.status === 201) {
        return response.data as NotificationResponse;
      } else {
        return rejectWithValue(
          response.data?.message || "Failed to fetch user notifications"
        );
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message || "Something went wrong"
      );
    }
  }
);

// Slice
const notificationUserSlice = createSlice({
  name: "notificationUser",
  initialState,
  reducers: {
    clearUserNotifications: (state) => {
      state.loading = false;
      state.data = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserNotifications.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
      })
      .addCase(fetchUserNotifications.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearUserNotifications } = notificationUserSlice.actions;
export default notificationUserSlice.reducer;
