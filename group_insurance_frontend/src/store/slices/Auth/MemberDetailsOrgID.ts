import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Member } from "../../types";

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  search?: string;
  total: number;
}

interface OrganizationMembersResponse {
  status: boolean;
  message: string;
  members: Member[];
  pagination: Pagination;
}

// Slice state type
interface OrganizationMembersState {
  loading: boolean;
  members: Member[];
  pagination: Pagination | null;
  error: string | null;
}

const initialState: OrganizationMembersState = {
  loading: false,
  members: [],
  pagination: null,
  error: null,
};

// Thunk
export const fetchMembersByOrgId = createAsyncThunk<
  OrganizationMembersResponse,
  { id: number; page?: number; perPage?: number, search?: string },
  { rejectValue: string }
>(
  "organization/fetchMembers",
  async ({ id, page = 1, perPage = 10, search }, { rejectWithValue }) => {
    try {
      const response = await authApi.get(
        `${BASE_URL}${siteConfig.MEMBER_DETAIL_ORGID}/${id}?page=${page}&per_page=${perPage}&search=${search || ""}`
      );

      if (response.status === 200 || response.status === 201) {
        return response.data as OrganizationMembersResponse;
      } else {
        return rejectWithValue(
          response.data?.message || "Failed to fetch organization members"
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
const organizationMembersSlice = createSlice({
  name: "organizationMembers",
  initialState,
  reducers: {
    clearOrganizationMembers: (state) => {
      state.loading = false;
      state.members = [];
      state.pagination = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMembersByOrgId.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMembersByOrgId.fulfilled, (state, action) => {
        state.loading = false;
        state.members = action.payload.members; // lowercase matches API
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchMembersByOrgId.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearOrganizationMembers } = organizationMembersSlice.actions;
export default organizationMembersSlice.reducer;
