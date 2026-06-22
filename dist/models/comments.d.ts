import mongoose from "mongoose";
declare const _default: mongoose.Model<{
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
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
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
    postId?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
    postId?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    first_name?: string | null;
    date?: string | null;
    comment?: string | null;
    last_name?: string | null;
    userId?: string | null;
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