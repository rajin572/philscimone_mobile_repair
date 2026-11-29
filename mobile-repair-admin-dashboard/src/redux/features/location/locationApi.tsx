import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const locationApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllLocations: builder.query({
      query: () => ({
        url: `/manage_location/all`,
        method: "GET",
      }),
      providesTags: [tagTypes.location],
    }),

    addNewLocation: builder.mutation({
      query: (req) => ({
        url: `/manage_location/add`,
        method: "POST",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.location],
    }),
    updateLocation: builder.mutation({
      query: (req) => ({
        url: `/manage_location/update/${req.params}`,
        method: "PUT",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.location],
    }),
    deleteLocation: builder.mutation({
      query: (req) => ({
        url: `/manage_location/${req.params}`,
        method: "DELETE",
        body: req.body,
      }),
      invalidatesTags: [tagTypes.location],
    }),
  }),
});

export const {
  useGetAllLocationsQuery,
  useAddNewLocationMutation,
  useUpdateLocationMutation,
  useDeleteLocationMutation,
} = locationApi;
