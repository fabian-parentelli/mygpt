import { loadEnvFile } from "process";

loadEnvFile();

export default {
    port: process.env.PORT,
    frontUrl: process.env.FRONT_URL,
    groqApiKey: process.env.GROQ_API_KEY,
    cerebrasApiKey: process.env.CEREBRAS_API_KEY,
};