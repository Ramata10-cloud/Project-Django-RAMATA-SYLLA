// ===== INITIALISATION ===== 
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Planning des Cours - Page chargée');
    
    // Initialiser toutes les fonctionnalités
    initializeAnimations();
    addClickEffects();
    addKeyboardNavigation();
    addLoadingStates();
    trackUserInteractions();
});

// ===== ANIMATIONS AU CHARGEMENT =====
function initializeAnimations() {
    // Animation de décompte pour les éléments
    const animatedElements = document.querySelectorAll('li');
    
    animatedElements.forEach((element, index) => {
        // Ajouter un délai d'animation personnalisé
        element.style.animationDelay = `${0.8 + (index * 0.2)}s`;
    });
    
    // Animation du titre avec effet de machine à écrire
    typewriterEffect();
}

// ===== EFFET MACHINE À ÉCRIRE =====
function typewriterEffect() {
    const title = document.querySelector('h1');
    const originalText = title.textContent;
    
    // Masquer le texte initialement
    title.textContent = '';
    title.style.opacity = '1';
    
    let i = 0;
    const typeInterval = setInterval(() => {
        if (i < originalText.length) {
            title.textContent += originalText.charAt(i);
            i++;
        } else {
            clearInterval(typeInterval);
            // Ajouter une classe pour indiquer que l'animation est terminée
            title.classList.add('typing-complete');
        }
    }, 50);
}

// ===== EFFETS DE CLIC =====
function addClickEffects() {
    const buttons = document.querySelectorAll('a');
    
    buttons.forEach(button => {
        // Effet de vague au clic
        button.addEventListener('click', function(e) {
            createRippleEffect(e, this);
            addLoadingState(this);
        });
        
        // Effet de son au survol (simulé avec vibration sur mobile)
        button.addEventListener('mouseenter', function() {
            if (navigator.vibrate) {
                navigator.vibrate(50);
            }
            
            // Ajouter une classe pour l'effet de survol
            this.classList.add('hovered');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('hovered');
        });
    });
}

// ===== EFFET DE VAGUE (RIPPLE) =====
function createRippleEffect(event, element) {
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.cssText = `
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
    `;
    
    element.appendChild(ripple);
    
    // Supprimer l'élément après l'animation
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Ajouter le style CSS pour l'animation ripple
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    a {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(rippleStyle);

// ===== NAVIGATION AU CLAVIER =====
function addKeyboardNavigation() {
    const buttons = document.querySelectorAll('a');
    
    // Navigation avec les flèches
    document.addEventListener('keydown', function(e) {
        const focusedIndex = Array.from(buttons).indexOf(document.activeElement);
        
        switch(e.key) {
            case 'ArrowDown':
                e.preventDefault();
                const nextIndex = (focusedIndex + 1) % buttons.length;
                buttons[nextIndex].focus();
                break;
                
            case 'ArrowUp':
                e.preventDefault();
                const prevIndex = focusedIndex > 0 ? focusedIndex - 1 : buttons.length - 1;
                buttons[prevIndex].focus();
                break;
                
            case 'Enter':
                if (document.activeElement.tagName === 'A') {
                    e.preventDefault();
                    document.activeElement.click();
                }
                break;
        }
    });
}

// ===== ÉTATS DE CHARGEMENT =====
function addLoadingStates() {
    const buttons = document.querySelectorAll('a');
    
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Empêcher la navigation immédiate pour montrer l'effet
            e.preventDefault();
            
            const originalHref = this.href;
            addLoadingState(this);
            
            // Simuler un délai de chargement
            setTimeout(() => {
                window.location.href = originalHref;
            }, 1000);
        });
    });
}

function addLoadingState(element) {
    element.classList.add('loading');
    
    // Désactiver temporairement le bouton
    element.style.pointerEvents = 'none';
    
    // Restaurer après 1 seconde
    setTimeout(() => {
        element.classList.remove('loading');
        element.style.pointerEvents = 'auto';
    }, 1000);
}

// ===== SUIVI DES INTERACTIONS =====
function trackUserInteractions() {
    let interactionCount = 0;
    
    // Compter les interactions
    document.addEventListener('click', function() {
        interactionCount++;
        console.log(`🖱️ Interaction ${interactionCount}`);
    });
    
    // Temps passé sur la page
    const startTime = Date.now();
    
    window.addEventListener('beforeunload', function() {
        const timeSpent = Date.now() - startTime;
        console.log(`⏱️ Temps passé: ${Math.round(timeSpent / 1000)}s`);
        console.log(`🖱️ Total interactions: ${interactionCount}`);
    });
}

// ===== FONCTIONS UTILITAIRES =====

// Ajouter une animation à un élément
function animateElement(element, animationName, duration = '0.6s') {
    element.style.animation = `${animationName} ${duration} ease-out forwards`;
}

// Créer une notification toast
function showNotification(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#F44336' : '#2196F3'};
        color: white;
        padding: 15px 20px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
    `;
    
    document.body.appendChild(toast);
    
    // Supprimer après 3 secondes
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Ajouter les styles pour les notifications
const toastStyle = document.createElement('style');
toastStyle.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(toastStyle);

// ===== GESTION DES ERREURS =====
window.addEventListener('error', function(e) {
    console.error('❌ Erreur JavaScript:', e.error);
    showNotification('Une erreur est survenue', 'error');
});

// ===== EASTER EGGS =====
let clickSequence = [];
const secretSequence = ['gestion', 'dashboard', 'admin'];

document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A') {
        const section = e.target.href.split('/').filter(Boolean).pop();
        clickSequence.push(section);
        
        // Garder seulement les 3 derniers clics
        if (clickSequence.length > 3) {
            clickSequence.shift();
        }
        
        // Vérifier la séquence secrète
        if (JSON.stringify(clickSequence) === JSON.stringify(secretSequence)) {
            triggerEasterEgg();
            clickSequence = [];
        }
    }
});

function triggerEasterEgg() {
    showNotification('🎉 Easter Egg découvert !', 'success');
    
    // Effet confettis
    const container = document.querySelector('.container');
    container.style.animation = 'bounce 0.5s ease-in-out 3';
    
    setTimeout(() => {
        container.style.animation = '';
    }, 1500);
}

// Animation bounce pour l'easter egg
const bounceStyle = document.createElement('style');
bounceStyle.textContent = `
    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }
`;
document.head.appendChild(bounceStyle);

// ===== EXPORT DES FONCTIONS (si nécessaire) =====
window.PlanningApp = {
    showNotification,
    animateElement,
    createRippleEffect
};