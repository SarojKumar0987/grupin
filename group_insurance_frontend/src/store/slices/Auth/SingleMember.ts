import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";

// Interfaces
interface Organization {
  id: number;
  name: string;
  logo_url?: string | null;
  qr_code_url?: string | null;
  status: "active" | "inactive";
  address_line1: string;
  address_line2?: string | null;
  city: string;
  state: string;
  pincode: string;
  country: string;
  contact_person_name: string;
  contact_person_email: string;
  contact_person_phone: string;
  created_at: string;
  updated_at: string;
}

interface Policy {
  id: number;
  org_id: number;
  type: "health" | "pa" | "term" | "affinity";
  document_url: string;
  start_date: string;
  end_date: string;
  status: "active" | "inactive" | "expired";
  created_at: string;
  updated_at: string;
  organization?: Organization;
}

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: "super_admin" | "org_admin" | "employee" | "support";
  org_id?: number | null;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface Member {
  id: number;
  org_id: number;
  user_id: number;
  dob: string;
  policy_id: number;
  employee_code?: string | null;
  coverage_details?: Record<string, any>;
  status: "active" | "inactive";
  created_at: string;
  updated_at: string;
  organization?: Organization;
  user?: User;
  policy?: Policy;
  member_number: string | null;
}

interface MemberResponse {
  status: boolean;
  message: string;
  member: Member;
}

// Slice state
interface MemberState {
  loading: boolean;
  data: Member | null;
  error: string | null;
}

const initialState: MemberState = {
  loading: false,
  data: null,
  error: null,
};

// Async thunk
export const fetchMemberById:any = createAsyncThunk<
  MemberResponse,
  number,
  { rejectValue: string }
>("member/fetchById", async (id, { rejectWithValue }) => {
  try {
    const response = await authApi.get(
      `${BASE_URL}${siteConfig.CREATE_MEMBER}/${id}`
    );

    if (response?.status === 200 || response?.status === 201) {
      return response.data as MemberResponse;
    } else {
      return rejectWithValue(
        response.data?.message || "Failed to fetch member"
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
const memberDetailSlice = createSlice({
  name: "memberDetail",
  initialState,
  reducers: {
    clearMember: (state) => {
      state.loading = false;
      state.data = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMemberById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMemberById.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.member;
      })
      .addCase(fetchMemberById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearMember } = memberDetailSlice.actions;
export default memberDetailSlice.reducer;
