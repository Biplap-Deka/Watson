export class OpenAIService {
    private ws: WebSocket | null = null;
    private apiKey: string;
    private onAudioResponse: (audioData: string) => void;

    constructor(apiKey: string, onAudioResponse: (audioData: string) => void) {
        this.apiKey = apiKey;
        this.onAudioResponse = onAudioResponse;
    }

    public connect() {
        const url = 'wss://api.openai.com/v1/realtime?model=gpt-4o-realtime-preview-2024-10-01';
        this.ws = new WebSocket(url, [
            'realtime',
            `openai-insecure-api-key.${this.apiKey}`,
            'openai-beta.realtime-v1'
        ]);

        this.ws.onopen = () => {
            console.log('Connected to OpenAI Realtime API');
            this.initializeSession();
        };

        this.ws.onmessage = (event) => {
            const message = JSON.parse(event.data as string);
            this.handleMessage(message);
        };

        this.ws.onerror = (error) => {
            console.error('OpenAI WebSocket Error:', error);
        };
    }

    private initializeSession() {
        this.send({
            type: 'session.update',
            session: {
                modalities: ['text', 'audio'],
                voice: 'alloy',
            },
        });
    }

    public sendAudio(base64Audio: string) {
        this.send({
            type: 'input_audio_buffer.append',
            audio: base64Audio,
        });
    }

    public commitAudio() {
        this.send({
            type: 'input_audio_buffer.commit',
        });
        this.send({
            type: 'response.create',
        });
    }

    private handleMessage(message: any) {
        switch (message.type) {
            case 'response.audio.delta':
                if (message.delta) {
                    this.onAudioResponse(message.delta);
                }
                break;
            case 'response.text.delta':
                // Handle text output if needed for display
                break;
            case 'error':
                console.error('OpenAI Error:', message.error);
                break;
        }
    }

    private send(data: any) {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) {
            this.ws.send(JSON.stringify(data));
        }
    }

    public disconnect() {
        if (this.ws) {
            this.ws.close();
            this.ws = null;
        }
    }
}
