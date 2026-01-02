import { Groq } from 'groq-sdk';
import env from '../config/env.config.js';

const groq = new Groq({ apiKey: env.groqApiKey });

const groqService = {
    name: 'Groq',
    async chat(messages) {
        const chatCompletion = await groq.chat.completions.create({
            messages,
            "model": "moonshotai/kimi-k2-instruct-0905",
            "temperature": 0.6,
            "max_completion_tokens": 4096,
            "top_p": 1,
            "stream": true,
        });

        return (async function* () {
            for await (const chunk of chatCompletion) {
                // Obtenemos el contenido. Si es null o undefined, usamos string vacío.
                const content = chunk.choices[0]?.delta?.content || '';
                yield content; 
            }
        })();
    }
};

export { groqService };