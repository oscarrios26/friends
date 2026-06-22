import type { Request, Response } from 'express';
export declare const getPosts: (req: Request, res: Response) => Promise<void>;
export declare const getPost: (req: Request, res: Response) => Promise<Response>;
export declare const getPhotos: (req: Request, res: Response) => Promise<void>;
export declare const createPost: (req: Request, res: Response) => Promise<void>;
export declare const updatePost: (req: Request, res: Response) => Promise<Response>;
export declare const updateLikes: (req: Request, res: Response) => Promise<Response>;
export declare const deletePost: (req: Request, res: Response) => Promise<Response>;
export declare const getUserPosts: (req: Request, res: Response) => Promise<Response>;
export declare const getComments: (req: Request, res: Response) => Promise<void>;
export declare const getComment: (req: Request, res: Response) => Promise<Response>;
export declare const createComment: (req: Request, res: Response) => Promise<Response>;
//# sourceMappingURL=post.d.ts.map