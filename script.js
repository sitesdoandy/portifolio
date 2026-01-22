// --- State Management Simples ---
const state = {
    currentPage: 'home',
    formStep: 1,
    formData: {}
};

// --- Router (Simulação SPA) ---
function router(pageId) {
    // Esconde todas as views
    document.querySelectorAll('.view').forEach(el => {
        el.classList.remove('active');
    });
    
    // Mostra a view desejada
    const target = document.getElementById(pageId);
    if(target) {
        target.classList.add('active');
        state.currentPage = pageId;
        
        // Reset scroll
        window.scrollTo(0, 0);
    }
}

// --- Funções Auxiliares de Navegação ---
function scrollToDemo() {
    document.getElementById('demos').scrollIntoView({ 
        behavior: 'smooth' 
    });
}

// --- Lógica do Wizard (Formulário Passo a Passo) ---
function updateProgressBar() {
    const totalSteps = 3;
    const percentage = (state.formStep / totalSteps) * 100;
    // Opcional: Atualizar visualmente uma barra de progresso se adicionar ao HTML
}

function nextStep(stepNumber) {
    // Validação simples (pode expandir)
    const currentStepEl = document.querySelector(`.step[data-step="${state.formStep}"]`);
    
    // Esconde atual, mostra próximo
    currentStepEl.classList.remove('active-step');
    state.formStep = stepNumber;
    
    const nextStepEl = document.querySelector(`.step[data-step="${state.formStep}"]`);
    nextStepEl.classList.add('active-step');
}

function prevStep(stepNumber) {
    const currentStepEl = document.querySelector(`.step[data-step="${state.formStep}"]`);
    currentStepEl.classList.remove('active-step');
    state.formStep = stepNumber;
    const prevStepEl = document.querySelector(`.step[data-step="${state.formStep}"]`);
    prevStepEl.classList.add('active-step');
}

// --- Manipulação do Formulário ---
function handleSubmit(event) {
    event.preventDefault();
    
    // Coleta dados (Simulando React Controlled Components)
    const form = event.target;
    state.formData = {
        target: form.querySelector('input[name="target"]:checked').value,
        genre: form.querySelector('#genre').value,
        story: form.querySelector('textarea').value
    };

    console.log("Dados prontos para envio (API/Zap):", state.formData);
    
    // Simula loading e redireciona para sucesso
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.innerText;
    btn.innerText = "CRIANDO...";
    btn.disabled = true;

    setTimeout(() => {
        router('success');
        // Reset form
        state.formStep = 1;
        btn.innerText = originalText;
        btn.disabled = false;
        // Reset steps visibility
        document.querySelectorAll('.step').forEach(el => el.classList.remove('active-step'));
        document.querySelector('.step[data-step="1"]').classList.add('active-step');
    }, 1500);
}

// --- Audio Player Interaction (Simples) ---
document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const icon = this.innerText;
        // Reset all buttons
        document.querySelectorAll('.play-btn').forEach(b => b.innerText = 'play_arrow');
        
        if (icon === 'play_arrow') {
            this.innerText = 'pause';
            // Aqui entraria a lógica real do Audio() do JS
        } else {
            this.innerText = 'play_arrow';
        }
    });
});