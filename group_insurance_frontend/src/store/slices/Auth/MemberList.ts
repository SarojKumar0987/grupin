import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Member } from "./SingleMember";

interface MemberListResponse {
  status: boolean;
  message: string;
  members: {
    data: Member[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

interface MemberListPayload {
  per_page?: number;
  page?: number;
}

interface MemberListState {
  loading: boolean;
  data: Member[];
  currentPage: number;
  lastPage: number;
  perPage: number;
  total: number;
  error: string | null;
}

// Initial state
const initialState: MemberListState = {
  loading: false,
  data: [],
  currentPage: 1,
  lastPage: 1,
  perPage: 10,
  total: 0,
  error: null,
};

// Async thunk
export const fetchMemberList = createAsyncThunk<
  MemberListResponse,
  MemberListPayload | undefined,
  { rejectValue: string }
>(
  "member/fetchList",
  async (payload = {}, { rejectWithValue }) => {
    try {
      const { per_page = 10, page = 1 } = payload;
      const response = await authApi.get(`${BASE_URL}${siteConfig.CREATE_MEMBER}`, {
        params: { per_page, page },
      });

      if (response?.status === 200 || response?.status === 201) {
        return response.data as MemberListResponse;
      } else {
        return rejectWithValue(response.data?.message || "Failed to fetch members");
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(axiosError.response?.data?.message || "Something went wrong");
    }
  }
);

// Slice
const memberSlice = createSlice({
  name: "member",
  initialState,
  reducers: {
    clearMemberList: (state) => {
      state.loading = false;
      state.data = [];
      state.currentPage = 1;
      state.lastPage = 1;
      state.perPage = 10;
      state.total = 0;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMemberList.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMemberList.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.members.data;
        state.currentPage = action.payload.members.current_page;
        state.lastPage = action.payload.members.last_page;
        state.perPage = action.payload.members.per_page;
        state.total = action.payload.members.total;
      })
      .addCase(fetchMemberList.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearMemberList } = memberSlice.actions;
export default memberSlice.reducer;
