import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const pricesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllOrders: builder.query({
      query: () => ({
        url: `/serviceOrder/all`,
        method: "GET",
      }),
      providesTags: [tagTypes.staticContent],
    }),
    getOrderDetails: builder.query({
      query: ({ id }) => ({
        url: `/serviceOrder/${id}`,
        method: "GET",
      }),
      providesTags: [tagTypes.staticContent],
    }),
    deleteOrders: builder.mutation({
      query: (req) => ({
        url: `/serviceOrder/${req.params}`,
        method: "DELETE",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
  }),
});

export const {
  useGetAllOrdersQuery,
  useGetOrderDetailsQuery,
  useDeleteOrdersMutation,
} = pricesApi;
