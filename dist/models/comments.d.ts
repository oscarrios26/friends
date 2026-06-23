import mongoose from "mongoose";
declare const _default: mongoose.Model<{
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    userId?: string | null;
    comment?: string | null;
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    postId?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=comments.d.ts.map