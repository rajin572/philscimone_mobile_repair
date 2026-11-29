import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const pricesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllPrices: builder.query({
      query: () => ({
        url: `/managePrice`,
        method: "GET",
      }),
      providesTags: [tagTypes.staticContent],
    }),

    addNewPrice: builder.mutation({
      query: (req) => ({
        url: `/managePrice`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
    updatePrice: builder.mutation({
      query: (req) => ({
        url: `/managePrice/update/${req.params}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
    deletePrice: builder.mutation({
      query: (req) => ({
        url: `/managePrice/${req.params}`,
        method: "DELETE",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
  }),
});

export const {
  useGetAllPricesQuery,
  useAddNewPriceMutation,
  useUpdatePriceMutation,
  useDeletePriceMutation,
} = pricesApi;
