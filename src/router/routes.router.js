import { Router } from "express";
import { groqService } from "../services/groq.service.js";
import {cerebrasService} from "../services/cerebras.service.js";

const router = Router();

const services = [
    groqService,
    cerebrasService
    // google Gemini
    // Servicios. que sean gratuitos ....
];

let currentServiceIndex = 0;

function getNextService() {
    const service = services[currentServiceIndex];
    currentServiceIndex = (currentServiceIndex + 1) % services.length;
    return service
};

router.post('/', async (req, res) => {
    try {
        const { messages } = req.body;
        const service = getNextService();

        res.set({
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });

        res.flushHeaders();

        console.log(`Using ${service?.name} service`);
        const stream = await service.chat(messages);

        for await (const chunk of stream) {
            res.write(`data: ${chunk}\n\n`);
        }

        res.end();
    } catch (err) {
        res.write(`event: error\ndata: ${err.message}\n\n`);
        res.end();
    }
});

export default router;