import type { Request, Response, NextFunction } from 'express';
declare const verifyPost: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const verifyPut: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const verifyUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { verifyPost, verifyPut, verifyUser };
//# sourceMappingURL=isLoggedIn.d.ts.map