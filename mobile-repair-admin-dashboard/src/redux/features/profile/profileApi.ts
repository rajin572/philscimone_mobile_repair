import { baseApi } from "../../api/baseApi";
import { tagTypes } from "../../tagTypes";

const profileApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getProfile: builder.query({
      query: () => ({
        url: `/users/my-profile`,
        method: "GET",
      }),
      providesTags: [tagTypes.profile],
    }),
    updateProfile: builder.mutation({
      query: (req) => {
        return {
          url: `/users/update-my-profile`,
          method: "PATCH",
          body: req.body, // Passing the body from the request
        };
      },
      invalidatesTags: [tagTypes.profile],
    }),
    createAdmin: builder.mutation({
      query: (req) => {
        return {
          url: `/users/create-superadmin`,
          method: "POST",
          body: req.body, // Passing the body from the request
        };
      },
      invalidatesTags: [tagTypes.admin],
    }),
    updateAdmin: builder.mutation({
      query: (req) => {
        return {
          url: `/users/update-super-admin-profile/${req.params}`,
          method: "PATCH",
          body: req.body, // Passing the body from the request
        };
      },
      invalidatesTags: [tagTypes.admin],
    }),
    getAllAdmins: builder.query({
      query: () => ({
        url: `/users/super_admins`,
        method: "GET",
      }),
      providesTags: [tagTypes.admin],
    }),
    deleteAdmin: builder.mutation({
      query: (req) => {
        return {
          url: `/users/delete-user/${req.params}`,
          method: "DELETE",
          body: req.body, // Passing the body from the request
        };
      },
      invalidatesTags: [tagTypes.admin],
    }),
  }),
});

export const {
  useGetProfileQuery,
  useUpdateProfileMutation,
  useCreateAdminMutation,
  useUpdateAdminMutation,
  useGetAllAdminsQuery,
  useDeleteAdminMutation,
} = profileApi;
