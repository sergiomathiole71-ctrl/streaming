class LunaAI {
    constructor() {
        this.isListening = false;
        this.recognition = null;
        this.messages = [];
        this.context = {
            userName: '',
            preferences: [],
            lastQuery: ''
        };
        
        this.initializeAI();
        this.setupVoiceRecognition();
        this.setupEventListeners();
        this.startBackgroundMovies();
    }

    initializeAI() {
        this.messagesContainer = document.getElementById('messages');
        this.userInput = document.getElementById('userInput');
        this.sendBtn = document.getElementById('sendBtn');
        this.voiceIndicator = document.getElementById('voiceIndicator');
        
        // Mensagem inicial com animação
        setTimeout(() => {
            this.addMessage('Olá! Eu sou a Luna, sua assistente de streaming inteligente. Posso te ajudar a escolher o melhor plano, recomendar filmes e séries, ou até mesmo fazer uma análise personalizada do seu perfil de streaming!', 'ai');
        }, 1000);
    }

    setupVoiceRecognition() {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            this.recognition = new SpeechRecognition();
            this.recognition.lang = 'pt-BR';
            this.recognition.continuous = false;
            this.recognition.interimResults = false;

            this.recognition.onstart = () => {
                this.isListening = true;
                this.voiceIndicator.classList.add('recording');
                this.voiceIndicator.innerHTML = '<i class="fas fa-stop"></i> Gravando...';
            };

            this.recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                this.userInput.value = transcript;
                this.processMessage(transcript);
            };

            this.recognition.onend = () => {
                this.isListening = false;
                this.voiceIndicator.classList.remove('recording');
                this.voiceIndicator.innerHTML = '<i class="fas fa-microphone"></i> Pressione para falar';
            };

            this.recognition.onerror = (event) => {
                console.error('Erro no reconhecimento de voz:', event.error);
                this.addMessage('Desculpe, não consegui entender. Por favor, tente novamente ou digite sua mensagem.', 'ai');
            };
        }
    }

    setupEventListeners() {
        // Botão de enviar
        this.sendBtn.addEventListener('click', () => {
            const message = this.userInput.value.trim();
            if (message) {
                this.processMessage(message);
            }
        });

        // Enter para enviar
        this.userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const message = this.userInput.value.trim();
                if (message) {
                    this.processMessage(message);
                }
            }
        });

        // Botão de voz
        this.voiceIndicator.addEventListener('click', () => {
            if (this.recognition && !this.isListening) {
                this.recognition.start();
            } else if (this.isListening) {
                this.recognition.stop();
            }
        });

        // Avatar interativo
        document.querySelector('.avatar-face').addEventListener('click', () => {
            this.triggerAvatarAnimation();
        });
    }

    async processMessage(message) {
        this.addMessage(message, 'user');
        this.userInput.value = '';
        
        // Animação de pensamento
        this.showThinkingAnimation();
        
        // Processar mensagem com IA
        const response = await this.generateAIResponse(message);
        
        this.hideThinkingAnimation();
        this.addMessage(response, 'ai');
        
        // Atualizar contexto
        this.updateContext(message, response);
    }

    async generateAIResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Análise de sentimento simples
        const sentiment = this.analyzeSentiment(lowerMessage);
        
        // Respostas baseadas em intenções
        if (lowerMessage.includes('plano') || lowerMessage.includes('preço')) {
            return this.getPlanRecommendation(lowerMessage);
        } else if (lowerMessage.includes('filme') || lowerMessage.includes('série')) {
            return this.getContentRecommendation(lowerMessage);
        } else if (lowerMessage.includes('perfil') || lowerMessage.includes('análise')) {
            return this.getProfileAnalysis();
        } else if (lowerMessage.includes('obrigado') || lowerMessage.includes('valeu')) {
            return this.getGratitudeResponse(sentiment);
        } else if (lowerMessage.includes('oi') || lowerMessage.includes('olá')) {
            return this.getGreetingResponse(sentiment);
        } else {
            return this.getGeneralResponse(sentiment);
        }
    }

    analyzeSentiment(message) {
        const positiveWords = ['bom', 'ótimo', 'excelente', 'amei', 'incrível', 'fantástico'];
        const negativeWords = ['ruim', 'péssimo', 'horrível', 'odeio', 'terrível'];
        
        let score = 0;
        positiveWords.forEach(word => {
            if (message.includes(word)) score += 1;
        });
        negativeWords.forEach(word => {
            if (message.includes(word)) score -= 1;
        });
        
        return score > 0 ? 'positive' : score < 0 ? 'negative' : 'neutral';
    }

    getPlanRecommendation(message) {
        const plans = {
            starter: {
                name: 'Starter',
                price: 'R$ 29,90',
                features: '3 serviços, HD, 1 dispositivo'
            },
            premium: {
                name: 'Premium',
                price: 'R$ 49,90',
                features: '8 serviços, 4K, 4 dispositivos'
            },
            ultimate: {
                name: 'Ultimate',
                price: 'R$ 79,90',
                features: 'Todos serviços, 8K, 8 dispositivos'
            }
        };

        if (message.includes('barato') || message.includes('barato')) {
            return `Baseado no seu orçamento, recomendo o plano **${plans.starter.name}** por ${plans.starter.price}/mês. Você terá acesso a ${plans.starter.features}.`;
        } else if (message.includes('melhor') || message.includes('completo')) {
            return `Para a melhor experiência, sugiro o plano **${plans.ultimate.name}** por ${plans.ultimate.price}/mês. ${plans.ultimate.features} e acesso a conteúdo exclusivo!`;
        } else {
            return `Nosso plano mais popular é o **${plans.premium.name}** por ${plans.premium.price}/mês, com ${plans.premium.features}. É o equilíbrio perfeito entre custo e benefício!`;
        }
    }

    getContentRecommendation(message) {
        const genres = {
            'ação': ['Extraction 2', 'The Gray Man', 'Top Gun: Maverick'],
            'comédia': ['The Office', 'Brooklyn 99', 'Ted Lasso'],
            'drama': ['The Crown', 'Succession', 'Breaking Bad'],
            'sci-fi': ['Stranger Things', 'Black Mirror', 'The Expanse']
        };

        let recommendations = [];
        for (const [genre, titles] of Object.entries(genres)) {
            if (message.includes(genre)) {
                recommendations = titles;
                break;
            }
        }

        if (recommendations.length > 0) {
            return `Baseado no seu interesse, recomendo: **${recommendations.join('**, **')}**. Posso criar uma playlist personalizada para você!`;
        } else {
            return 'Que tipo de conteúdo você está procurando? Posso recomendar filmes e séries baseados no seu humor e preferências!';
        }
    }

    getProfileAnalysis() {
        const analysis = {
            watchTime: Math.floor(Math.random() * 100) + 50,
            favoriteGenre: ['Ação', 'Comédia', 'Drama', 'Sci-Fi'][Math.floor(Math.random() * 4)],
            peakHours: `${Math.floor(Math.random() * 12) + 12}:00 - ${Math.floor(Math.random() * 3) + 21}:00`
        };

        return `📊 **Análise do seu perfil:**
        
        - Tempo médio de assistida: ${analysis.watchTime}h/semana
        - Gênero favorito: ${analysis.favoriteGenre}
        - Horário de pico: ${analysis.peakHours}
        
        Com base nisso, posso otimizar suas recomendações!`;
    }

    getGratitudeResponse(sentiment) {
        const responses = [
            'Fico feliz em ajudar! Se precisar de mais alguma coisa, é só chamar! 😊',
            'Obrigado pela preferência! Estou sempre aqui para tornar sua experiência de streaming perfeita! ✨',
            'É um prazer ajudar! Aproveite seu conteúdo favorito! 🎬'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getGreetingResponse(sentiment) {
        const responses = [
            'Olá! Pronto para descobrir novos mundos de entretenimento? 🌟',
            'Oi! Que bom te ver por aqui! O que posso fazer por você hoje? 🎭',
            'Saudações! Vamos encontrar o conteúdo perfeito para você! 🚀'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    getGeneralResponse(sentiment) {
        const responses = [
            'Posso te ajudar com recomendações de filmes e séries, informações sobre planos, ou criar uma análise personalizada do seu perfil. O que você gostaria?',
            'Sou especialista em streaming! Posso sugerir conteúdos, comparar planos ou até prever o que você vai adorar assistir. Qual sua dúvida?',
            'Estou aqui para tornar sua experiência de streaming incrível! Posso recomendar, analisar e até prever suas preferências. O que deseja?'
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }

    addMessage(content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${type}-message`;
        
        const avatar = type === 'ai' ? '🤖' : '👤';
        
        messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <p>${this.formatMessage(content)}</p>
            </div>
        `;
        
        this.messagesContainer.appendChild(messageDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        
        // Animação de digitação para mensagens AI
        if (type === 'ai') {
            this.typeWriterEffect(messageDiv.querySelector('p'), content);
        }
    }

    formatMessage(content) {
        return content
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/📊|🎬|✨|🌟|🎭|🚀|😊/g, '<span style="font-size: 1.2em;">$&</span>');
    }

    typeWriterEffect(element, text) {
        element.style.opacity = '0';
        element.innerHTML = '';
        let index = 0;
        
        const typeInterval = setInterval(() => {
            if (index < text.length) {
                element.innerHTML += text[index];
                element.style.opacity = '1';
                index++;
            } else {
                clearInterval(typeInterval);
            }
        }, 20);
    }

    showThinkingAnimation() {
        const thinkingDiv = document.createElement('div');
        thinkingDiv.className = 'message ai-message thinking';
        thinkingDiv.id = 'thinkingMessage';
        thinkingDiv.innerHTML = `
            <div class="message-avatar">🤖</div>
            <div class="message-content">
                <div class="voice-wave">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
        
        this.messagesContainer.appendChild(thinkingDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
    }

    hideThinkingAnimation() {
        const thinkingMessage = document.getElementById('thinkingMessage');
        if (thinkingMessage) {
            thinkingMessage.remove();
        }
    }

    updateContext(message, response) {
        this.context.lastQuery = message;
        
        // Extrair nome se mencionado
        const nameMatch = message.match(/meu nome é ([a-zA-Z]+)/i);
        if (nameMatch) {
            this.context.userName = nameMatch[1];
        }
        
        // Extrair preferências
        const genres = ['ação', 'comédia', 'drama', 'romance', 'terror', 'sci-fi'];
        genres.forEach(genre => {
            if (message.includes(genre) && !this.context.preferences.includes(genre)) {
                this.context.preferences.push(genre);
            }
        });
    }

    triggerAvatarAnimation() {
        const avatar = document.querySelector('.avatar-face');
        avatar.style.transform = 'scale(1.1)';
        setTimeout(() => {
            avatar.style.transform = 'scale(1)';
        }, 200);
        
        // Adicionar efeito especial
        this.addMessage('Olá! Estou animada para conversar com você! ✨', 'ai');
    }

    startBackgroundMovies() {
        // Simular mudança de filmes no background
        const movies = [
            'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
            'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
            'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4'
        ];
        
        let currentIndex = 0;
        const video = document.querySelector('.bg-video');
        
        setInterval(() => {
            currentIndex = (currentIndex + 1) % movies.length;
            video.src = movies[currentIndex];
            video.load();
        }, 30000); // Muda a cada 30 segundos
    }

    // Comandos de voz personalizados
    executeVoiceCommand(command) {
        const commands = {
            'mostrar planos': () => this.processMessage('quais são os planos disponíveis'),
            'recomendar filme': () => this.processMessage('recomende um filme'),
            'analisar perfil': () => this.processMessage('faça uma análise do meu perfil'),
            'ajuda': () => this.processMessage('preciso de ajuda')
        };
        
        const lowerCommand = command.toLowerCase();
        for (const [trigger, action] of Object.entries(commands)) {
            if (lowerCommand.includes(trigger)) {
                action();
                break;
            }
        }
    }
}

// Inicializar a IA quando o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    const lunaAI = new LunaAI();
    
    // Adicionar comandos de voz globais
    if (window.lunaAIInstance) {
        window.lunaAIInstance = lunaAI;
    }
});

// Easter Eggs
document.addEventListener('keydown', (e) => {
    if (e.key === 'l' && e.ctrlKey) {
        console.log('🎬 Easter Egg: Luna AI ativada!');
        const luna = new LunaAI();
        luna.addMessage('Você descobriu um Easter Egg! Parabéns! 🎉', 'ai');
    }
});

// Console Easter Egg
console.log(`
    %c🤖 Luna AI Assistant
    %cComandos de voz disponíveis:
    - "mostrar planos"
    - "recomendar filme" 
    - "analisar perfil"
    - "ajuda"
    
    %cPressione Ctrl+L para Easter Egg!
`, 
    'color: #00f5ff; font-size: 16px; font-weight: bold;',
    'color: #ff0080; font-size: 12px;',
    'color: #7b68ee; font-size: 10px;'
);
