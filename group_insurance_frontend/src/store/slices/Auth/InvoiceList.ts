import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Organization } from "../../types"; 

export interface Invoice {
  invoice_id: number;
  org_id: number;
  invoice_number: string;
  invoice_date: string;
  amount: number;
  status: "Pending" | "Paid" | "Overdue";
  pdf_file: string;
  created_at: string;
  updated_at: string;
  organization?: Organization;
}

interface Pagination {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
  data: Invoice[];
}

interface InvoiceListResponse {
  status: boolean;
  message: string;
  data: Pagination;
}

interface InvoiceListState {
  loading: boolean;
  invoices: Invoice[];
  pagination: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  error: string | null;
}

const initialState: InvoiceListState = {
  loading: false,
  invoices: [],
  pagination: {
    current_page: 1,
    last_page: 1,
    per_page: 10,
    total: 0,
  },
  error: null,
};

// Async thunk with page & per_page support
export const fetchInvoices = createAsyncThunk<
  InvoiceListResponse,
  { page?: number; per_page?: number },
  { rejectValue: string }
>(
  "invoice/fetchList",
  async ({ page = 1, per_page = 10 }, { rejectWithValue }) => {
    try {
      const response = await authApi.get(`${BASE_URL}${siteConfig.INVOICE_LIST}`, {
        params: { page, per_page },
      });

      if (response?.status === 200 || response?.status === 201) {
        return response.data as InvoiceListResponse;
      } else {
        return rejectWithValue(response.data?.message || "Failed to fetch invoices");
      }
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message || "Something went wrong"
      );
    }
  }
);

const invoiceSlice = createSlice({
  name: "invoice",
  initialState,
  reducers: {
    clearInvoices: (state) => {
      state.loading = false;
      state.invoices = [];
      state.pagination = { current_page: 1, last_page: 1, per_page: 10, total: 0 };
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoices.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.loading = false;
        state.invoices = action.payload.data.data; // actual invoices
        state.pagination = {
          current_page: action.payload.data.current_page,
          last_page: action.payload.data.last_page,
          per_page: action.payload.data.per_page,
          total: action.payload.data.total,
        };
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearInvoices } = invoiceSlice.actions;
export default invoiceSlice.reducer;
