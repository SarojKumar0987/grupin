import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { AxiosError } from "axios";
import siteConfig, { BASE_URL } from "../../../utils/siteConfig";
import { authApi } from "../../../utils/api";
import { Organization } from "../../types";

/* =======================
   Types
======================= */

export interface Invoice {
  invoice_id: number;
  org_id: number;
  invoice_number: string;
  invoice_date: string;
  amount: string;
  status: "Pending" | "Paid" | "Overdue";
  pdf_file: string;
  created_at: string;
  updated_at: string;
  organization?: Organization;
}

interface InvoiceByNumberResponse {
  success: boolean;
  message: string;
  invoice: Invoice;
}

interface InvoiceByNumberState {
  loading: boolean;
  invoice: Invoice | null;
  error: string | null;
}

/* =======================
   Initial State
======================= */

const initialState: InvoiceByNumberState = {
  loading: false,
  invoice: null,
  error: null,
};

/* =======================
   Async Thunk
======================= */

export const getInvoiceByInvoiceNumber: any = createAsyncThunk<
  InvoiceByNumberResponse,
  { invoice_number: string },
  { rejectValue: string }
>(
  "invoice/getByInvoiceNumber",
  async (id, { rejectWithValue }) => {
    try {
      const response = await authApi.get(
        `${BASE_URL}${siteConfig.INVOICE_BY_INVOICE_NUMBER}/${id}`,
      );

      if (response.status === 200 || response.status === 201) {
        return response.data as InvoiceByNumberResponse;
      }

      return rejectWithValue(
        response.data?.message || "Failed to fetch invoice"
      );
    } catch (err: unknown) {
      const axiosError = err as AxiosError<{ message: string }>;
      return rejectWithValue(
        axiosError.response?.data?.message || "Something went wrong"
      );
    }
  }
);

/* =======================
   Slice
======================= */

const invoiceByNumberSlice = createSlice({
  name: "invoiceByNumber",
  initialState,
  reducers: {
    clearInvoiceByNumber: (state) => {
      state.loading = false;
      state.invoice = null;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getInvoiceByInvoiceNumber.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInvoiceByInvoiceNumber.fulfilled, (state, action) => {
        state.loading = false;
        state.invoice = action.payload.invoice;
      })
      .addCase(getInvoiceByInvoiceNumber.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Something went wrong";
      });
  },
});

export const { clearInvoiceByNumber } = invoiceByNumberSlice.actions;
export default invoiceByNumberSlice.reducer;
