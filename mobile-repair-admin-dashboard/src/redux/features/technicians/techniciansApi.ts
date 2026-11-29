import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const techniciansApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllTechnicians: builder.query({
      query: ({
        page,
        limit,
        searchTerm,
      }: {
        page: number;
        limit: number;
        searchTerm: string;
      }) => ({
        url: `/users/technicians`,
        method: "GET",
        params: {
          page,
          limit,
          searchTerm,
        },
      }),
      providesTags: [tagTypes.technicians],
    }),
    getAllPendingTechnicians: builder.query({
      query: ({
        page,
        limit,
        searchTerm,
      }: {
        page: number;
        limit: number;
        searchTerm: string;
      }) => ({
        url: `/users/pending-technicians`,
        method: "GET",
        params: {
          page,
          limit,
          searchTerm,
        },
      }),
      providesTags: [tagTypes.technicians],
    }),
    blockAndUnblockTechnician: builder.mutation({
      query: (req) => ({
        url: `/users/block/${req.params}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.technicians],
    }),
    approveTechnician: builder.mutation({
      query: (req) => ({
        url: `/users/verified/${req.params}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.technicians],
    }),
    rejectTechnician: builder.mutation({
      query: (req) => ({
        url: `/users/declined/${req.params}`,
        method: "PATCH",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.technicians],
    }),
  }),
});

export const {
  useGetAllTechniciansQuery,
  useGetAllPendingTechniciansQuery,
  useBlockAndUnblockTechnicianMutation,
  useApproveTechnicianMutation,
  useRejectTechnicianMutation,
} = techniciansApi;
