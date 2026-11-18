import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from "@reduxjs/toolkit/query";
import jwtDecode from "jwt-decode";

export interface Credentials {
    email: string;
    password: string;
    first_name: string;
    last_name: string;
    birthday: string;
}
export interface LoginCredentials {
    email: string;
    password: string;
}
export interface UserBio {
    relationship_status?: string;
    country?: string;
    state?: string;
    city?: string;
    key?: string;
    gender?: string
}
export interface Following {
    first_name: string;
    last_name: string;
    profile_pic: string;
    user_id: string;
}
export interface Followed {
    first_name: string;
    last_name: string;
    profile_pic?: string;
    user_id?: string;
}
export interface Email {
    email: string;
}

export interface User {
    _id: string;
    first_name: string;
    last_name: string;
    birthday: string;
    email: string;
    following?: Following[];
    bio: UserBio;
    exp: number;
}
export interface Post {
    _id?: string;
    post_msg: string;
    user?: {
        _id: string;
        first_name: string;
        last_name: string;
        bio: UserBio;
    },
    s3_img?: string;
    likes?: string[];
    comments?: Comment[]
    createdAt?: string;
    updatedAt?: string;
}

export interface CreatePostPayload {
    post_msg: string;
    user: string;
    s3_img?: string;
}

export interface Comment {
    _id: string;
    user: User;
    comment_msg: string;
    createdAt: string;
}
export interface CreateCommentPayload {
    postId: string;
    comment_msg: string;
    user: string;
}


export interface UpdatedPost {
    post_msg: string;
}

export interface LogoutResponse {
    message: string;
}


const baseUrl = import.meta.env.NODE_ENV === "production"
    ? `${import.meta.env.VITE_API}`
    : "http://localhost:3000/api";

const baseQuery = fetchBaseQuery({
    baseUrl,
    credentials: "include",
    prepareHeaders: (headers) => {
        const token = localStorage.getItem("accessToken");
        if (token) {
            headers.set("Authorization", `Bearer ${token}`);
        }
        return headers;
    },
});


const baseQueryWithReauth: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (args, api, extraOptions) => {
    let result = await baseQuery(args, api, extraOptions);

    if (
        result.error &&
        result.error.status === 401 &&
        (result.error.data as any)?.code === "TOKEN_EXPIRED"
    ) {
        try {
            const refreshResult = await baseQuery(
                { url: "/refresh", method: "POST", body: {} },
                api,
                extraOptions
            );

            if (refreshResult.data) {
                const { accessToken } = refreshResult.data as { accessToken: string };
                localStorage.setItem("accessToken", accessToken);

                result = await baseQuery(args, api, extraOptions);
            } else {
                localStorage.removeItem("accessToken");
                window.location.href = "/";
            }
        } catch (refreshError) {
            localStorage.removeItem("accessToken");
            window.location.href = "/";
        }
    }

    return result;
};


export const userApi = createApi({
    reducerPath: "userApi",
    baseQuery: baseQueryWithReauth,
    tagTypes: ["User", "Friends", "Posts", "Comments", "Photos"],
    endpoints: (builder) => ({

        signUp: builder.mutation<User, Credentials>({
            query: (credentials) => ({
                url: "/sign-up",
                method: "POST",
                body: credentials,
            }),
            transformResponse: (response: { accessToken: string }) => {
                localStorage.setItem("accessToken", response.accessToken);
                return jwtDecode(response.accessToken);
            },
            invalidatesTags: ["User"],
        }),

        signIn: builder.mutation<User, LoginCredentials>({
            query: (loginCredentials) => ({
                url: "/sign-in",
                method: "POST",
                body: loginCredentials,
            }),
            transformResponse: (response: { accessToken: string }) => {
                localStorage.setItem("accessToken", response.accessToken);
                return jwtDecode(response.accessToken);
            },
            invalidatesTags: ["User"],
        }),

        logoutUser: builder.mutation<LogoutResponse, void>({
            query: () => ({
                url: "/logout",
                method: "POST",
            }),
            transformResponse: (response: LogoutResponse) => {
                localStorage.removeItem("accessToken");
                return response;
            },
            invalidatesTags: ["User", "Friends", "Posts", "Comments", "Photos"],
        }),

        verifyUser: builder.query<User, void>({
            query: () => ({
                url: "/verify",
                method: "GET",
            }),
            providesTags: ["User"],
        }),

        getUsers: builder.query<User[], void>({
            query: () => "/users",
        }),

        getUser: builder.query<User, string>({
            query: (id) => `/users/${id}`,
            providesTags: (result, error, id) => [{ type: "User", id }],
        }),

        getSearchUsers: builder.query<User[], { first: string; last: string; id: string }>({
            query: ({ first, last, id }) => `/search/${first}/${last}/${id}`,
        }),

        getSearchBarUsers: builder.query<User[], { first: string }>({
            query: ({ first }) => {
                let url = `/search-bar/${encodeURIComponent(first)}`;
                return url;
            },
        }),

        getUserSuggestions: builder.query<User[], string>({
            query: (id) => `/suggestions/${id}`,
        }),

        getUserFriends: builder.query<User[], string>({
            query: (id) => `/friends/${id}`,
            providesTags: (result, error, id) => [{ type: "Friends", id }],
        }),

        getFriend: builder.query<any, { userId: string; friendId: string }>({
            query: ({ userId, friendId }) => `/friends/${userId}/${friendId}`,
            providesTags: ["Friends"],
        }),

        editUser: builder.mutation<User, { id: string; body: UserBio }>({
            query: ({ id, body }) => ({
                url: `/users/${id}`,
                method: "PUT",
                body,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: "User", id }],
        }),

        updateFollowing: builder.mutation<any, { id: string; following: Following }>({
            query: ({ id, following }) => ({
                url: `/users/following/${id}`,
                method: "PUT",
                body: following,
            }),
            invalidatesTags: ["Friends"],
        }),

        updateFollowed: builder.mutation<any, { id: string; followed: Followed }>({
            query: ({ id, followed }) => ({
                url: `/users/followed/${id}`,
                method: "PUT",
                body: followed,
            }),
            invalidatesTags: ["Friends"],
        }),



        createLink: builder.mutation<any, Email>({
            query: (email) => ({
                url: "/email-link",
                method: "POST",
                body: email,
            }),
        }),

        updatePassword: builder.mutation<any, { userId: string; password: string }>({
            query: ({ userId, password }) => ({
                url: `/reset-password/${userId}`,
                method: "PUT",
                body: { password },
            }),
        }),

        verifyLink: builder.query<any, { userId: string; token: string }>({
            query: ({ userId, token }) => `/auth-link/${userId}/${token}`,
        }),

        // Posts

        getAllPosts: builder.query<Post[], void>({
            query: () => "/posts",
            providesTags: ["Posts"],
        }),

        getPosts: builder.query<Post[], string>({
            query: (userId) => `/posts/user/${userId}`,
            providesTags: (result, error, userId) => [{ type: "Posts", id: userId }],
        }),

        getUserPosts: builder.query<Post[], string>({
            query: (userId) => `/posts/user/${userId}`,
            providesTags: (result, error, userId) => [{ type: "Posts", id: userId }],
        }),

        getFriendsPosts: builder.query<Post[], string>({
            query: (id) => `/friends-posts/${id}`,
            providesTags: (result, error, id) => [{ type: "Posts", id }],
        }),

        getPost: builder.query<Post, string>({
            query: (id) => `/posts/${id}`,
            providesTags: (result, error, id) => [{ type: "Posts", id }],
        }),

        createPost: builder.mutation<CreatePostPayload, CreatePostPayload>({
            query: (post) => ({
                url: "/posts",
                method: "POST",
                body: post,
            }),
            invalidatesTags: ["Posts", "Photos"],
        }),

        editPost: builder.mutation<Post, { id: string; newPost: UpdatedPost }>({
            query: ({ id, newPost }) => ({
                url: `/posts/${id}`,
                method: "PUT",
                body: newPost,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: "Posts", id }],
        }),

        deletePost: builder.mutation<any, string>({
            query: (id) => ({
                url: `/posts-delete/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Posts", "Photos"],
        }),

        triggerLike: builder.mutation<any, { id: string; user_id: string }>({
            query: ({ id, user_id }) => ({
                url: `/posts/likes/${id}`,
                method: "POST",
                body: { user_id },
            }),
            invalidatesTags: (result, error, { id }) => [{ type: "Posts", id }],
        }),

        deleteLike: builder.mutation<any, string>({
            query: (id) => ({
                url: `/posts/likes/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: (result, error, id) => [{ type: "Posts", id }],
        }),

        getPhotos: builder.query<Post[], string>({
            query: (id) => `/photos/${id}`,
            providesTags: (result, error, id) => [{ type: "Photos", id }],
        }),

        // Comments

        getComments: builder.query<Comment[], string>({
            query: (id) => `/comments/${id}`,
            providesTags: (result, error, id) => [{ type: "Comments", id }],
        }),


        createComment: builder.mutation<Comment, CreateCommentPayload>({
            query: ({ postId, comment_msg, user }) => ({
                url: "/comments",
                method: "POST",
                body: { comment_msg, user, postId },
            }),
            invalidatesTags: (result, error, arg) => [
                { type: "Comments", id: arg.postId },
                "Posts",
            ],
        }),

    }),
});

export const {
    useSignUpMutation,

    useSignInMutation,

    useLogoutUserMutation,

    useVerifyUserQuery,

    useGetUsersQuery,

    useGetUserQuery,
    useLazyGetUserQuery,

    useGetSearchUsersQuery,
    useLazyGetSearchUsersQuery,

    useLazyGetSearchBarUsersQuery,
    useGetSearchBarUsersQuery,

    useGetFriendsPostsQuery,

    useGetUserSuggestionsQuery,

    useGetUserFriendsQuery,

    useGetFriendQuery,

    useEditUserMutation,

    useUpdateFollowingMutation,

    useUpdateFollowedMutation,
    useCreateLinkMutation,

    useUpdatePasswordMutation,

    useVerifyLinkQuery,





    useGetAllPostsQuery,

    useGetPostsQuery,

    useGetUserPostsQuery,

    useGetPostQuery,

    useCreatePostMutation,

    useEditPostMutation,

    useDeletePostMutation,

    useTriggerLikeMutation,

    useDeleteLikeMutation,

    useGetPhotosQuery,

    useGetCommentsQuery,
    useLazyGetCommentsQuery,


    useCreateCommentMutation,
} = userApi;
