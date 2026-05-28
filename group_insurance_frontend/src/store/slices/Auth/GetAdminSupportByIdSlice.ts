import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface AdminSupport {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "support" | "org_admin" | "super_admin"; // allowed roles
  org_id?: number | null;
  otp_expires_at?: string | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

interface GetAdminSupportByIdResponse {
  status: boolean;
  message: string;
  data: {
    user: AdminSupport;
  };
}

interface GetAdminSupportByIdState {
  loading: boolean;
  data: AdminSupport | null;
  error: string | null;
}

const initialState: GetAdminSupportByIdState = {
  loading: false,
  data: null,
  error: null,
};

// Async thunk
export const getAdminSupportById = createAsyncThunk<
  GetAdminSupportByIdResponse,
  number, // support ID
  { rejectValue: string }
>("adminSupport/getById", async (id, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.GET_ADMIN_SUPPORT_BY_ID}/${id}`
    );
    console.log("getAdminSupportById response", response);

    if (response?.status === 200 || response?.status === 201) {
      return response.data as GetAdminSupportByIdResponse;
    } else {
      return rejectWithValue(response.data?.message || "Failed to fetch admin support user");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

// Slice
const getAdminSupportByIdSlice = createSlice({
  name: "adminSupportById",
  initialState,
  reducers: {
    clearAdminSupportById: (state) => {
      state.loading = false;
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getAdminSupportById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAdminSupportById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data.user;
      })
      .addCase(getAdminSupportById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearAdminSupportById } = getAdminSupportByIdSlice.actions;
export default getAdminSupportByIdSlice.reducer;
