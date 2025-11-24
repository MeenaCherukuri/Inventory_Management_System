import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const api = createApi({
  baseQuery: fetchBaseQuery({ 
    baseUrl: "http://localhost:3000",
    prepareHeaders: (headers) => {
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  reducerPath: "adminApi",
  tagTypes: ["User", "Products", "Invoices", "Dashboard"],
  endpoints: (build) => ({
    login: build.mutation({
      query: (credentials) => ({
        url: "auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
    register: build.mutation({
      query: (user) => ({
        url: "auth/register",
        method: "POST",
        body: user,
      }),
    }),
    getProducts: build.query({
      query: () => "products",
      providesTags: ["Products"],
    }),
    createProduct: build.mutation({
      query: (product) => ({
        url: "products",
        method: "POST",
        body: product,
      }),
      invalidatesTags: ["Products", "Dashboard"],
    }),
    getInvoices: build.query({
      query: () => "invoices",
      providesTags: ["Invoices"],
    }),
    createInvoice: build.mutation({
      query: (invoice) => ({
        url: "invoices",
        method: "POST",
        body: invoice,
      }),
      invalidatesTags: ["Invoices", "Products", "Dashboard"],
    }),
    getDashboardStats: build.query({
      query: () => "dashboard",
      providesTags: ["Dashboard"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetProductsQuery,
  useCreateProductMutation,
  useGetInvoicesQuery,
  useCreateInvoiceMutation,
  useGetDashboardStatsQuery,
} = api;
