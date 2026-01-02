import Cerebras from '@cerebras/cerebras_cloud_sdk';
import env from '../config/env.config.js'

const cerebras = new Cerebras({ apiKey: env.cerebrasApiKey });

const cerebrasService = {
    name: 'Cerebras',
    async chat(messages) {
        const stream = await cerebras.chat.completions.create({
            messages,
            model: 'gpt-oss-120b',
            stream: true,
            max_completion_tokens: 32768,
            temperature: 1,
            top_p: 1,
            reasoning_effort: "medium"
        });

        return (async function* () {
            for await (const chunk of stream) {
                yield chunk.choices[0]?.delta?.content || '';
            };
        })();
    }
};

export { cerebrasService };