import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const postApi = createApi({
  reducerPath: 'postApi',
  baseQuery: fetchBaseQuery({
    baseUrl: 'https://gamify.stackup.solutions/api/',
  }),
  endpoints: builder => ({
    post: builder.mutation({
      query: ({url, method, body, token}) => {
        console.log('Data:::', url, method, body, token);
        return {
          url: url,
          method: method,
          body: body,
          headers: !token
            ? {
                Accept: 'application/json',
              }
            : {Authorization: 'Bearer ' + token},
        };
      },
    }),
    get: builder.mutation({
      query: ({url, method, data, token}) => {
        return {
          url: `${url}?${data}`,
          method,
          headers: !token
            ? {
                Accept: 'application/json',
              }
            : {Authorization: 'Bearer ' + token},
        };
      },
    }),
  }),
});
export const {usePostMutation, useGetMutation} = postApi;
