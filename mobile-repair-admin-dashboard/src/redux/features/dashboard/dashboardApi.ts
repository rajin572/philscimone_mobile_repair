import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const dashboardApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStaticContent: builder.query({
      query: () => ({
        url: `/settings`,
        method: "GET",
      }),
      providesTags: [tagTypes.staticContent],
    }),
    updateStaticContent: builder.mutation({
      query: (req) => ({
        url: `/settings`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.staticContent],
    }),
    getOverallStatistics: builder.query({
      query: ({ year }) => ({
        url: `/users/monthly-statistics?year=${year}`,
        method: "GET",
      }),
      providesTags: [tagTypes.staticContent],
    }),
    getMonthlyStatistics: builder.query({
      query: ({ year }) => ({
        url: `/users/total-statistics?year=${year}`,
        method: "GET",
      }),
      providesTags: [tagTypes.staticContent],
    }),
  }),
});

export const {
  useGetStaticContentQuery,
  useUpdateStaticContentMutation,
  useGetOverallStatisticsQuery,
  useGetMonthlyStatisticsQuery,
} = dashboardApi;
