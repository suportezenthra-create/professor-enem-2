import { GoogleGenAI, Type, Chat, GenerateContentResponse } from "@google/genai";
import { Score, PerformanceAnalysis, StudyPlan, EssayAnalysis, Subject, QuizQuestion, ProvaoQuestion, ProvaoEvaluationFeedback, BehavioralProfile, DailyMission } from '../types';

if (!process.env.API_KEY) {
    console.warn("⚠️  GEMINI_API_KEY not set. AI features will not work.");
    // Don't throw error, just return mock responses or handle gracefully
}

const ai = process.env.API_KEY ? new GoogleGenAI({ apiKey: process.env.API_KEY }) : null;
const model = "gemini-2.5-flash";

// Helper function to check if AI is available
function isAIAvailable(): boolean {
    return ai !== null && !!process.env.API_KEY;
}

const analysisSchema = {
    type: Type.OBJECT,
    properties: {
        strengths: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pontos fortes do aluno." },
        weaknesses: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Pontos fracos do aluno." },
        summary: { type: Type.STRING, description: "Um resumo conciso do desempenho geral." },
        recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Recomendações práticas para os próximos estudos." },
    },
    required: ["strengths", "weaknesses", "summary", "recommendations"]
};

const studyPlanSchema = {
    type: Type.ARRAY,
    items: {
        type: Type.OBJECT,
        properties: {
            day: { type: Type.STRING, description: "O dia da semana (ex: Segunda-feira)." },
            tasks: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        subject: { type: Type.STRING, description: "A matéria a ser estudada." },
                        description: { type: Type.STRING, description: "Descrição específica da tarefa." },
                        duration: { type: Type.STRING, description: "Duração recomendada (ex: 1h 30m)." },
                    },
                    required: ["subject", "description", "duration"],
                },
            },
        },
        required: ["day", "tasks"],
    },
};

const essayAnalysisSchema = {
    type: Type.OBJECT,
    properties: {
        overallScore: { type: Type.INTEGER, description: "Nota geral da redação, de 0 a 1000." },
        competencies: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    name: { type: Type.STRING, description: "Nome da competência (ex: 'Competência 1: Domínio da norma culta')." },
                    score: { type: Type.INTEGER, description: "Nota para esta competência, de 0 a 200." },
                    feedback: { type: Type.STRING, description: "Feedback específico para esta competência." }
                },
                required: ["name", "score", "feedback"]
            },
            description: "Análise detalhada para cada uma das 5 competências do ENEM."
        },
        strengths: { type: Type.STRING, description: "Parágrafo resumindo os principais pontos fortes da redação." },
        weaknesses: { type: Type.STRING, description: "Parágrafo resumindo os principais pontos a serem melhorados." },
        suggestions: { type: Type.STRING, description: "Parágrafo com sugestões práticas para o aluno melhorar a escrita." }
    },
    required: ["overallScore", "competencies", "strengths", "weaknesses", "suggestions"]
};

export async function getPerformanceAnalysis(scores: Score[]): Promise<PerformanceAnalysis | null> {
    if (scores.length === 0) return null;
    
    if (!isAIAvailable()) {
        console.warn("AI not available, returning mock analysis");
        return {
            strengths: ["Análise não disponível sem API key"],
            weaknesses: ["Configure GEMINI_API_KEY para análise personalizada"],
            summary: "Análise de desempenho não disponível no momento.",
            recommendations: ["Adicione sua chave da API Gemini para obter análises personalizadas"]
        };
    }

    const scoresText = scores.map(s => `${s.subject}: ${s.score}`).join('\n');
    const prompt = `Analise as seguintes notas do simulado ENEM de um aluno. A pontuação máxima para matérias é 1000. Uma nota de "Simulado Geral" representa um desempenho consolidado de um provão recente. Identifique os pontos fortes e fracos, forneça um resumo e recomendações claras. Notas:\n${scoresText}`;

    try {
        const response: GenerateContentResponse = await ai!.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: analysisSchema,
            },
        });

        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as PerformanceAnalysis;

    } catch (error) {
        console.error("Error fetching performance analysis:", error);
        throw new Error("Failed to generate performance analysis.");
    }
}

export async function getStudyPlan(analysis: PerformanceAnalysis): Promise<StudyPlan | null> {
    const analysisText = `Pontos fracos: ${analysis.weaknesses.join(', ')}. Recomendações: ${analysis.recommendations.join('. ')}`;
    const prompt = `Com base na seguinte análise de desempenho de um aluno do ENEM, crie um plano de estudos detalhado e prático para os próximos 7 dias. O plano deve focar em melhorar os pontos fracos identificados e ser estruturado por dia, com tarefas, matérias e durações específicas.\n\nAnálise: ${analysisText}`;
    
    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: studyPlanSchema,
            },
        });
        
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as StudyPlan;

    } catch (error) {
        console.error("Error fetching study plan:", error);
        throw new Error("Failed to generate study plan.");
    }
}

export async function getEssayAnalysis(essayText: string): Promise<EssayAnalysis> {
    const prompt = `Aja como um corretor especialista do ENEM. Analise a redação a seguir com base nas 5 competências oficiais. Forneça uma nota de 0 a 200 para cada competência e uma nota geral de 0 a 1000. Elabore um feedback detalhado para cada competência, identifique os pontos fortes e fracos gerais, e ofereça sugestões práticas para melhoria. Retorne os dados no formato JSON especificado.

Redação:
---
${essayText}
---`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: essayAnalysisSchema,
            },
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText) as EssayAnalysis;
    } catch (error) {
        console.error("Error fetching essay analysis:", error);
        throw new Error("Failed to generate essay analysis.");
    }
}

export async function* generateQuizStream(subject: Subject): AsyncGenerator<QuizQuestion> {
    const prompt = `Crie um quiz com 10 questões de múltipla escolha no estilo da prova do ENEM sobre a matéria "${subject}".
Cada questão deve ser um objeto JSON completo em uma única linha, contendo:
- "question": (string) O enunciado da questão.
- "options": (array de 5 strings) As alternativas.
- "correctAnswer": (string) O texto exato da alternativa correta.
- "explanation": (string) Uma explicação concisa para a resposta correta.
Retorne apenas os 10 objetos JSON, um por linha. Não inclua markdown (como \`\`\`json) ou qualquer outro texto introdutório/final.`;

    const responseStream = await ai.models.generateContentStream({
        model,
        contents: prompt,
    });

    let buffer = "";
    for await (const chunk of responseStream) {
        buffer += chunk.text;
        let lines = buffer.split('\n');
        
        buffer = lines.pop() || ""; 

        for (const line of lines) {
            if (line.trim()) {
                try {
                    const question: QuizQuestion = JSON.parse(line);
                    if(question.question && Array.isArray(question.options) && question.correctAnswer && question.explanation) {
                       yield question;
                    }
                } catch (e) {
                    console.warn("Could not parse streaming quiz JSON line:", line);
                }
            }
        }
    }
    
    if (buffer.trim()) {
         try {
            const question: QuizQuestion = JSON.parse(buffer);
            if(question.question && Array.isArray(question.options) && question.correctAnswer && question.explanation) {
               yield question;
            }
        } catch (e) {
            console.warn("Could not parse final quiz JSON buffer:", buffer);
        }
    }
}

export async function* generateProvaoEnemStream(numberOfQuestions: number): AsyncGenerator<ProvaoQuestion> {
    const discursiveCount = Math.max(1, Math.floor(numberOfQuestions * 0.25)); // ~25% discursivas, com no mínimo 1
    const multipleChoiceCount = numberOfQuestions - discursiveCount;

    const prompt = `Crie um "Provão ENEM" com ${numberOfQuestions} questões.
O provão deve ter ${multipleChoiceCount} questões de múltipla escolha e ${discursiveCount} questões discursivas, abrangendo diferentes áreas do conhecimento (Ciências Humanas, Ciências da Natureza, Linguagens, Matemática).
Cada questão deve ser um objeto JSON em uma única linha.
Para questões de múltipla escolha (type: 'multiple-choice'), o JSON deve conter: 'type', 'question', 'options' (array de 5 strings), e 'subject' (string).
Para questões discursivas (type: 'discursive'), o JSON deve conter: 'type', 'question' e 'subject' (string).
Retorne apenas os ${numberOfQuestions} objetos JSON, um por linha, sem markdown ou texto extra.`;


    const responseStream = await ai.models.generateContentStream({ model, contents: prompt });
    let buffer = "";
    for await (const chunk of responseStream) {
        buffer += chunk.text;
        let lines = buffer.split('\n');
        buffer = lines.pop() || "";
        for (const line of lines) {
            if (line.trim()) {
                try {
                    const question: ProvaoQuestion = JSON.parse(line);
                    yield question;
                } catch (e) {
                    console.warn("Could not parse streaming provao JSON line:", line);
                }
            }
        }
    }
    if (buffer.trim()) {
        try {
            const question: ProvaoQuestion = JSON.parse(buffer);
            yield question;
        } catch (e) {
            console.warn("Could not parse final provao JSON buffer:", buffer);
        }
    }
}

const provaoEvaluationSchema = {
    type: Type.OBJECT,
    properties: {
        finalScore: { type: Type.INTEGER, description: "Nota final consolidada para o provão, de 0 a 100." },
        feedbackPerQuestion: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    isCorrect: { type: Type.BOOLEAN, description: "Se a resposta do aluno foi considerada correta." },
                    feedback: { type: Type.STRING, description: "Feedback detalhado sobre a resposta do aluno, explicando o porquê da correção ou sugerindo melhorias." }
                },
                required: ["isCorrect", "feedback"]
            }
        },
        staminaAnalysis: { type: Type.STRING, description: "Uma análise concisa (2-3 sentenças) sobre o ritmo e foco do aluno durante a prova, com base nos timestamps das respostas." }
    },
    required: ["finalScore", "feedbackPerQuestion", "staminaAnalysis"]
};

export async function evaluateProvaoEnem(
    questions: ProvaoQuestion[], 
    userAnswers: (string | null)[],
    answerTimestamps: number[]
): Promise<{ finalScore: number; feedbackPerQuestion: ProvaoEvaluationFeedback[], staminaAnalysis: string }> {
    const startTime = answerTimestamps[0];
    const timePerQuestion = questions.map((q, i) => {
        const endTime = answerTimestamps[i+1] || answerTimestamps[answerTimestamps.length - 1];
        return ((endTime - (answerTimestamps[i] || startTime)) / 1000).toFixed(1);
    });

    const prompt = `Aja como um psicólogo educacional e corretor do ENEM. Avalie o desempenho do aluno neste provão.
Para questões de múltipla escolha, apenas verifique se a resposta está correta.
Para questões discursivas, avalie a qualidade, precisão e argumentação.
Forneça uma nota final consolidada de 0 a 100.
Forneça um feedback para CADA questão.

**Análise de Estamina e Foco:**
Com base nos tempos de resposta, analise o ritmo do aluno. Ele acelerou demais em questões complexas? Desacelerou muito no final, indicando cansaço? A qualidade das respostas discursivas caiu ao longo do tempo? Forneça uma análise curta e útil sobre o gerenciamento de tempo e foco do aluno.

**Estrutura do Provão:**
${questions.map((q, i) => `
Questão ${i + 1} (${q.type}, ${q.subject}): ${q.question}
${q.options ? `Opções: ${q.options.join(", ")}` : ''}
Resposta do Aluno: ${userAnswers[i] || "Não respondida"}
Tempo gasto na questão: ${timePerQuestion[i]} segundos
`).join('\n')}

**Sua Tarefa:**
Retorne um único objeto JSON com a seguinte estrutura:
- "finalScore": (integer) A nota final de 0 a 100.
- "feedbackPerQuestion": (array de objetos) Um array com exatamente ${questions.length} objetos, cada um contendo "isCorrect" (boolean) e "feedback" (string).
- "staminaAnalysis": (string) Sua análise sobre a estamina e foco do aluno.`;
    
    const response = await ai.models.generateContent({
        model,
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: provaoEvaluationSchema
        }
    });

    try {
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error parsing provao evaluation response:", error, response.text);
        throw new Error("Failed to parse provao evaluation.");
    }
}


export async function getGeneratedContentExplanation(subject: string, topic: string): Promise<string> {
    const prompt = `Aja como um professor especialista no ENEM. Explique o seguinte tópico de forma clara, didática e concisa para um estudante do ensino médio, como se fosse um resumo para revisão.
    O foco deve ser nos pontos mais importantes que costumam cair na prova do ENEM.
    Use formatação markdown simples (títulos com '#', negrito com '**' e listas com '*') para organizar o conteúdo.

    Matéria: ${subject}
    Tópico: ${topic}`;

    try {
        const response: GenerateContentResponse = await ai.models.generateContent({
            model,
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error fetching content explanation:", error);
        throw new Error("Failed to generate content explanation.");
    }
}

export function initChat(): Chat {
    return ai.chats.create({
        model,
        config: {
          systemInstruction: 'Você é o Prof. Digital, seu mentor especialista para o ENEM. Seu tom é amigável, motivador e proativo. Seu objetivo é fazer o aluno se sentir apoiado e confiante. Use uma linguagem inspiradora e dê dicas práticas. Se não souber a resposta, diga que não pode ajudar com essa questão específica, mas incentive o aluno a focar nos estudos.',
        },
    });
}

export async function getChatbotResponse(chat: Chat, message: string): Promise<string> {
    try {
        const response: GenerateContentResponse = await chat.sendMessage({ message });
        return response.text;
    } catch (error) {
        console.error("Error fetching chatbot response:", error);
        throw new Error("Failed to get chatbot response.");
    }
}


// Funções para Perfil Comportamental e Missão Diária
const behavioralQuestionsSchema = {
    type: Type.ARRAY,
    items: { type: Type.STRING },
    description: "Uma lista de 5 perguntas."
};

export async function getBehavioralQuestions(): Promise<string[]> {
    const prompt = `Crie um questionário com 5 perguntas curtas e abertas para entender o perfil de estudo de um aluno para o ENEM. As perguntas devem ajudar a diferenciar entre os perfis: Pragmático (aprende fazendo), Teórico (gosta de conceitos), Visual (aprende com imagens/vídeos) e Organizado (precisa de estrutura). As perguntas não devem mencionar esses perfis diretamente.`;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: behavioralQuestionsSchema,
            },
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Error generating behavioral questions:", error);
        throw new Error("Failed to generate behavioral questions.");
    }
}

const behavioralProfileSchema = {
    type: Type.OBJECT,
    properties: {
        profile: { type: Type.STRING, enum: Object.values(BehavioralProfile), description: "O perfil de aprendizagem do aluno." }
    },
    required: ["profile"]
};

export async function getBehavioralProfile(answers: { question: string; answer: string }[]): Promise<BehavioralProfile> {
    const prompt = `Aja como um psicólogo educacional. Com base nas respostas do aluno ao questionário, classifique seu perfil de aprendizagem predominante em um dos quatro tipos:
- Pragmático: Prefere ação, exemplos práticos, exercícios. Aprende fazendo.
- Teórico: Busca entender conceitos a fundo, gosta de ler e de aulas expositivas.
- Visual: Tem facilidade com gráficos, vídeos, mapas mentais e outros estímulos visuais.
- Organizado: Necessita de um plano claro, checklists, e um ambiente estruturado para render melhor.

Respostas do Aluno:
${answers.map(a => `P: ${a.question}\nR: ${a.answer}`).join('\n\n')}

Classifique o aluno em UM dos perfis.`;
    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: behavioralProfileSchema,
            },
        });
        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);
        return result.profile as BehavioralProfile;
    } catch (error) {
        console.error("Error generating behavioral profile:", error);
        throw new Error("Failed to generate behavioral profile.");
    }
}

const dailyMissionSchema = {
    type: Type.OBJECT,
    properties: {
        description: { type: Type.STRING, description: "Descrição clara e acionável da missão diária." },
        relatedSubject: { type: Type.STRING, enum: Object.values(Subject), description: "A matéria relacionada à missão." }
    },
    required: ["description", "relatedSubject"]
};

export async function generateDailyMission(analysis: PerformanceAnalysis, profile: BehavioralProfile): Promise<Omit<DailyMission, 'id'|'isCompleted'|'xpValue'>> {
    const prompt = `Crie uma "Missão do Dia" para um estudante do ENEM. A missão deve ser um mini-hábito, uma tarefa curta (15-20 min) e específica.
Baseie a missão no principal ponto fraco do aluno e adapte-a ao seu perfil de aprendizagem.

- **Ponto Fraco Principal:** ${analysis.weaknesses[0]}
- **Perfil de Aprendizagem:** ${profile}

Exemplos de adaptação por perfil:
- Se Visual: "Crie um mapa mental sobre [tópico]".
- Se Pragmático: "Resolva 3 exercícios de [tópico]".
- Se Teórico: "Leia um resumo sobre [tópico] e anote 3 pontos chave".
- Se Organizado: "Organize seu material de [tópico] e planeje a próxima sessão de estudo".

A missão deve ser motivadora e clara. Retorne apenas o objeto JSON.`;

    try {
        const response = await ai.models.generateContent({
            model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: dailyMissionSchema
            }
        });
        const jsonText = response.text.trim();
        return JSON.parse(jsonText);
    } catch(error) {
        console.error("Error generating daily mission:", error);
        throw new Error("Failed to generate daily mission.");
    }
}