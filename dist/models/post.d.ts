import mongoose from "mongoose";
declare const _default: mongoose.Model<{
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
} & mongoose.DefaultTimestampProps, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, {
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, {
    timestamps: true;
}> & Omit<{
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
} & mongoose.DefaultTimestampProps, mongoose.Document<unknown, {}, {
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
} & mongoose.DefaultTimestampProps, {
    id: string;
}, Omit<mongoose.DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
} & mongoose.DefaultTimestampProps & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, unknown, {
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>, {
    likes: string[];
    first_name?: string | null;
    date?: string | null;
    last_name?: string | null;
    userId?: string | null;
    post_msg?: string | null;
    s3Img?: string | null;
    createdAt: NativeDate;
    updatedAt: NativeDate;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
}>;
export default _default;
//# sourceMappingURL=post.d.ts.map