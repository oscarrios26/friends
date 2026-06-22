import mongoose from "mongoose";
declare const _default: mongoose.Model<{
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    email: string;
    roles: ("basic" | "admin")[];
    password_digest: string;
    following: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    followed: mongoose.Types.DocumentArray<{
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, mongoose.Types.Subdocument<mongoose.mongo.ObjectId, unknown, {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }, {}, {}> & {
        first_name?: string | null;
        last_name?: string | null;
        profile_pic?: string | null;
        userId?: string | null;
    }>;
    first_name?: string | null;
    last_name?: string | null;
    birthday?: string | null;
    reset_token?: string | null;
    bio?: {
        gender?: string | null;
        relationshipStatus?: string | null;
        country?: string | null;
        state?: string | null;
        city?: string | null;
        key?: string | null;
    } | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=user.d.ts.map