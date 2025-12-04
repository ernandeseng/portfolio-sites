// ============================================
// ANIMATED TEXT EFFECT
// Handles letter splitting and stagger animations
// ============================================

function initAnimatedText() {
    // Seleciona o H2 da seção #sobre
    const targetSection = document.querySelector('#sobre');
    if (!targetSection) return;

    const heading = targetSection.querySelector('h2');
    if (!heading) return;

    // Prepara o elemento para animação
    prepareHeadingForAnimation(heading);

    // Configura o Intersection Observer para disparar a animação
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateHeading(entry.target);
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, { threshold: 0.5 });

    observer.observe(heading);
}

function prepareHeadingForAnimation(heading) {
    // O conteúdo original é: "Experiências digitais que geram <span class="highlight">resultados reais.</span>"
    // Vamos reconstruir isso preservando o span, mas quebrando tudo em letras.

    const originalHTML = heading.innerHTML;

    // Cria um container temporário para parsear o HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = originalHTML;

    const nodes = Array.from(tempDiv.childNodes);
    heading.innerHTML = ''; // Limpa o heading original
    heading.classList.add('animated-text-wrapper');

    nodes.forEach(node => {
        if (node.nodeType === 3) { // Nó de texto (Experiências digitais que geram )
            const text = node.textContent;
            const chars = text.split('');
            chars.forEach(char => {
                const span = document.createElement('span');
                span.textContent = char;
                span.classList.add('animated-char');
                heading.appendChild(span);
            });
        } else if (node.nodeType === 1 && node.classList.contains('highlight')) { // Span highlight
            const highlightSpan = document.createElement('span');
            highlightSpan.classList.add('highlight-animated');

            // Remove a classe highlight antiga para evitar conflito de estilos
            // highlightSpan.classList.add('highlight'); 

            const text = node.textContent;
            const chars = text.split('');
            chars.forEach(char => {
                const span = document.createElement('span');
                span.textContent = char;
                span.classList.add('animated-char');
                highlightSpan.appendChild(span);
            });

            heading.appendChild(highlightSpan);
        }
    });
}

function animateHeading(heading) {
    const chars = heading.querySelectorAll('.animated-char');
    const highlight = heading.querySelector('.highlight-animated');

    // Anima cada letra com um delay sequencial
    chars.forEach((char, index) => {
        setTimeout(() => {
            char.classList.add('visible');
        }, index * 30); // 30ms de delay entre cada letra
    });

    // Anima o underline após todas as letras aparecerem
    if (highlight) {
        const totalAnimationTime = chars.length * 30 + 500; // Tempo total + buffer
        setTimeout(() => {
            highlight.classList.add('visible');
        }, totalAnimationTime);
    }
}

// Inicializa quando o DOM estiver pronto
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAnimatedText);
} else {
    initAnimatedText();
}
