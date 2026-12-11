/**
 * Configuração compartilhada do Portal de Entrevistas (cliente e admin).
 * A chave abaixo é a "publishable key": pode ficar no site. Nunca coloque a secret aqui.
 */
window.APP_CONFIG = {
    SUPABASE_URL: 'https://yhodsxuopclpirpklmsv.supabase.co',
    SUPABASE_KEY: 'sb_publishable_8W4WM5SXWOiYz6L82Z8GWw_sxnHYDJA',
    WHATSAPP_ADMIN: '5511973191839',
    MENSAGEM_WHATSAPP: 'Fabiano, a gravação da minha entrevista está pronta e disponível no portal'
};

/**
 * Perguntas da entrevista (usadas no portal do cliente e na área admin).
 */
window.QUESTIONS = [
    {
        id: 1,
        category: "Identificação",
        question: "Qual o seu nome completo? (e como gostaria de ser chamada profissionalmente, ex: Dra. ...)",
        placeholder: "Ex: Mariana Oliveira Silva — Gostaria de ser chamada de Dra. Mariana Oliveira no site.",
        hint: "Diga seu nome completo e a forma como seus pacientes costumam ou devem te chamar.",
        rows: 2
    },
    {
        id: 2,
        category: "Atuação & Registro",
        question: "Qual é a sua profissão e registro profissional (se aplicável)?",
        placeholder: "Ex: Psicóloga Clínica (CRP 06/123456) ou Fisioterapeuta Pélvica (CREFITO-3/98765-F).",
        hint: "Informe sua especialidade principal e o número do seu conselho de classe, caso utilize.",
        rows: 2
    },
    {
        id: 3,
        category: "Serviços & Atividades",
        question: "Me descreva quais são as atividades principais que você pode desempenhar junto a um paciente no seu ramo de atuação (não precisa se preocupar com a ordem da resposta).",
        placeholder: "Ex: Faço avaliação inicial completa, acompanhamento terapêutico semanal, orientação familiar, reabilitação funcional...",
        hint: "Fale livremente sobre consultas, procedimentos, avaliações, tratamentos e acompanhamentos que realiza.",
        rows: 4
    },
    {
        id: 4,
        category: "Localização & Modalidade",
        question: "Qual vai ser a cidade principal de atuação sua? (e se atende presencialmente, online ou ambos)",
        placeholder: "Ex: Atendo presencialmente em Jundiaí - SP (bairro Anhangabaú) e também realizo atendimentos online para todo o Brasil.",
        hint: "Mencione a cidade, bairro ou região de referência, e se há opção de teleatendimento/online.",
        rows: 3
    },
    {
        id: 5,
        category: "Público & Queixas",
        question: "Quem é o seu público-alvo principal (ex: crianças, adultos, idosos, gestantes) e quais são as principais queixas ou necessidades que levam um paciente até você?",
        placeholder: "Ex: Atendo principalmente adultos e gestantes que buscam alívio de dores lombares, ansiedade, melhora na qualidade do sono...",
        hint: "Pense nas dores, sintomas ou objetivos mais comuns das pessoas que procuram o seu consultório.",
        rows: 4
    },
    {
        id: 6,
        category: "Diferenciais & Formação",
        question: "Quais são os seus principais diferenciais, formação ou abordagem de atendimento que você gostaria de destacar no site?",
        placeholder: "Ex: Pós-graduação na USP, 8 anos de experiência hospitalar, atendimento humanizado sem pressa, abordagem baseada em evidências...",
        hint: "Destaque cursos relevantes, tempo de experiência, metodologia de trabalho ou o jeito como acolhe o paciente.",
        rows: 4
    },
    {
        id: 7,
        category: "Agendamento & Identidade Visual",
        question: "Como funciona o agendamento de consultas (WhatsApp, telefone, convênios ou particular) e quais cores ou estilo visual combinam mais com você?",
        placeholder: "Ex: Agendamento direto pelo WhatsApp da secretária. Atendo particular e emito recibo para reembolso. Gosto de tons suaves como verde sálvia, bege e dourado claro.",
        hint: "Informe se atende convênios ou particular, canal preferido de contato e preferências estéticas para o site.",
        rows: 3
    },
    {
        id: 8,
        category: "Redes Sociais",
        question: "Você já tem alguma rede social onde divulga o seu trabalho (Instagram, Facebook, LinkedIn, TikTok…)? Se sim, qual é o endereço (URL) ou @ dela?",
        placeholder: "Ex: Sim, Instagram @dra.marianaoliveira (https://instagram.com/dra.marianaoliveira). Ou: Ainda não tenho.",
        hint: "Se tiver mais de uma, informe todas. Endereços e @ costumam sair melhor digitados do que falados.",
        rows: 3
    },
    {
        id: 9,
        category: "Logomarca",
        type: "choice",
        question: "Você já tem uma logomarca para o seu consultório ou empresa?",
        hint: "Escolha uma opção.",
        options: ["Sim", "Não"],
        yesNote: "Ótimo! Depois é só enviar o arquivo da logomarca pelo WhatsApp.",
        followUp: {
            id: 10,
            when: "Não",
            question: "Sem problema! Descreva o estilo visual que você gostaria, ou dê o exemplo de um site cujo visual te agrada.",
            placeholder: "Ex: Gosto de sites limpos, com bastante espaço em branco e fotos claras, como o site www.exemplo.com.br. Prefiro algo acolhedor e elegante, nada muito colorido.",
            hint: "Pode citar o endereço de um site, descrever cores, formas ou sensações que o visual deve passar.",
            rows: 4
        }
    },
    {
        id: 11,
        category: "Referências Visuais",
        question: "Existe algum site que você acha bonito ou que te agrada visualmente? Qual é o endereço e o que você gosta nele?",
        placeholder: "Ex: Gosto do site www.exemplo.com.br, pelas cores suaves, fotos grandes e por ser fácil de navegar no celular. Ou: Não tenho nenhum em mente.",
        hint: "Pode ser de qualquer área, não precisa ser da saúde. Endereços costumam sair melhor digitados do que falados.",
        rows: 3
    }
];

// Número exibido para o cliente (1, 2, 3...), independente do código interno (id)
window.QUESTIONS.forEach((q, i) => { q.num = i + 1; });

/**
 * Todos os campos de texto que aceitam voz (perguntas + perguntas de acompanhamento).
 */
window.VOICE_FIELDS = window.QUESTIONS
    .filter(q => q.type !== 'choice')
    .concat(window.QUESTIONS.filter(q => q.followUp).map(q => q.followUp));

/**
 * Uma pergunta está respondida? (escolha marcada ou texto preenchido)
 */
window.isAnswered = function (q, respostas) {
    const v = (respostas || {})[q.id];
    return typeof v === 'string' && v.trim().length > 0;
};

/**
 * Monta a lista de perguntas e respostas para revisão, painel admin e .txt.
 * Cada item: { q, answer, sub: [{ question, answer }] }
 */
window.answerEntries = function (respostas) {
    const r = respostas || {};
    return window.QUESTIONS.map(q => {
        const item = { q, answer: (r[q.id] || '').trim(), sub: [] };
        if (q.followUp && item.answer === q.followUp.when) {
            item.sub.push({ question: q.followUp.question, answer: (r[q.followUp.id] || '').trim() });
        }
        return item;
    });
};

/**
 * Funções utilitárias compartilhadas.
 */
window.escapeHtml = function (str) {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
};

window.formatWhatsapp = function (digits) {
    const d = String(digits || '').replace(/\D/g, '');
    if (!d) return '';
    const local = d.startsWith('55') && d.length >= 12 ? d.slice(2) : d;
    if (local.length === 11) return `(${local.slice(0, 2)}) ${local.slice(2, 7)}-${local.slice(7)}`;
    if (local.length === 10) return `(${local.slice(0, 2)}) ${local.slice(2, 6)}-${local.slice(6)}`;
    return d;
};

window.whatsappLink = function (digits, text) {
    let d = String(digits || '').replace(/\D/g, '');
    if (d.length === 10 || d.length === 11) d = '55' + d;
    return `https://wa.me/${d}` + (text ? `?text=${encodeURIComponent(text)}` : '');
};

window.formatDateTime = function (iso) {
    if (!iso) return '';
    return new Date(iso).toLocaleString('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit'
    });
};

window.traduzErroAuth = function (error) {
    const msg = (error && (error.message || error.error_description)) || '';
    if (/invalid login credentials/i.test(msg)) return 'E-mail ou senha incorretos.';
    if (/email not confirmed/i.test(msg)) return 'Seu e-mail ainda não foi confirmado. Abra o link que enviamos para sua caixa de entrada.';
    if (/already registered|already been registered|user already exists/i.test(msg)) return 'Já existe uma conta com este e-mail. Use a aba "Entrar".';
    if (/password should be at least|weak password/i.test(msg)) return 'A senha precisa ter pelo menos 6 caracteres.';
    if (/rate limit|too many/i.test(msg)) return 'Muitas tentativas seguidas. Aguarde alguns minutos e tente de novo.';
    if (/invalid email|unable to validate email/i.test(msg)) return 'Este e-mail não parece válido.';
    if (/failed to fetch|network/i.test(msg)) return 'Sem conexão. Verifique a internet e tente novamente.';
    if (/error sending (recovery|confirmation|magic link|invite)? ?email|error sending/i.test(msg)) return 'Não foi possível enviar o e-mail agora. Tente de novo em alguns minutos ou fale com o Fabiano pelo WhatsApp.';
    if (/not authorized|email address not authorized/i.test(msg)) return 'Não foi possível enviar o e-mail para este endereço agora. Fale com o Fabiano pelo WhatsApp.';
    if (/different from the old|same_password|should be different/i.test(msg)) return 'A nova senha precisa ser diferente da anterior.';
    if (/auth session missing|session.*expired|jwt expired/i.test(msg)) return 'O link expirou. Volte ao login e clique em "Esqueci minha senha" de novo.';
    if (/for security purposes, you can only request this after/i.test(msg)) return 'Por segurança, aguarde um minuto antes de pedir outro link.';
    return msg || 'Não foi possível concluir. Tente novamente.';
};
