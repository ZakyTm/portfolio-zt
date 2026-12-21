import nextCoreWebVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

const eslintConfig = [
    {
        ignores: [
            ".next/**",
            ".agent/**",
            "node_modules/**",
            "out/**",
            "build/**",
            "public/**",
            "next-env.d.ts",
        ],
    },
    ...nextCoreWebVitals,
    ...nextTypeScript,
    {
        rules: {
            // Standard hydration-guard pattern (setMounted(true) in an effect).
            // Disabled to avoid false positives from the React Compiler rule.
            "react-hooks/set-state-in-effect": "off",
        },
    },
];

export default eslintConfig;
