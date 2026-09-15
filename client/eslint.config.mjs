import reactHooks from 'eslint-plugin-react-hooks';
import tsParser from '@typescript-eslint/parser';

export default [
    {
        // Tell ESLint to scan your JavaScript AND TypeScript files
        files: ['**/*.{js,jsx,ts,tsx}'],

        languageOptions: {
            // This tells ESLint how to read TypeScript syntax safely
            parser: tsParser,
            parserOptions: {
                ecmaFeatures: {
                    jsx: true, // Allows reading React JSX tags like <ModalPost />
                },
            },
        },

        plugins: {
            'react-hooks': reactHooks,
        },

        rules: {
            'react-hooks/rules-of-hooks': 'error',
            // This is the active trigger that will expose your dead useEffect dependencies
            'react-hooks/exhaustive-deps': 'warn',
        },
    },
];
