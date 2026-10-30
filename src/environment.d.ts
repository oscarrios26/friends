declare global {
    namespace NodeJS {
        interface ProcessEnv {
            ACCESS_TOKEN_SECRET: string;
            MONGODB_URI: string;
            NODE_ENV: 'development' | 'production';
            PORT?: string;
            SALT_ROUNDS: string;
        }
    }
}

export { };
