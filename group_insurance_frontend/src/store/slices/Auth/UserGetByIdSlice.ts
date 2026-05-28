import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
export interface Employee {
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

interface GetEmployeeByIdResponse {
  status: boolean;
  message: string;
  data: {
    user: Employee;
  };
}

interface GetEmployeeByIdState {
  loading: boolean;
  data: Employee | null;
  error: string | null;
}

const initialState: GetEmployeeByIdState = {
  loading: false,
  data: null,
  error: null,
};

// Async thunk
export const getEmployeeById = createAsyncThunk<
  GetEmployeeByIdResponse,
  number, // employee ID as argument
  { rejectValue: string }
>("employee/getById", async (id, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.GET_EMPLOYEE_BY_ID}/${id}`
    );
    console.log("response", response);

    if (response?.status === 200 || response?.status === 201) {
      return response.data as GetEmployeeByIdResponse;
    } else {
      return rejectWithValue(response.data?.message || "Failed to fetch user");
    }
  } catch (err: unknown) {
    const axiosError = err as AxiosError<{ message: string }>;
    return rejectWithValue(
      axiosError.response?.data?.message || "Something went wrong"
    );
  }
});

// Slice
const getEmployeeByIdSlice = createSlice({
  name: "employeeById",
  initialState,
  reducers: {
    clearEmployeeById: (state) => {
      state.loading = false;
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getEmployeeById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getEmployeeById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data.user;
      })
      .addCase(getEmployeeById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearEmployeeById } = getEmployeeByIdSlice.actions;
export default getEmployeeByIdSlice.reducer;
