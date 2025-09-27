// Menu Hamburguer
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Fechar menu ao clicar em um link
    document.querySelectorAll('.nav-menu a').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Funções para o carrinho de compras
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

function adicionarAoCarrinho(item) {
    carrinho.push(item);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    alert(`${item.nome} adicionado ao carrinho!`);
    atualizarContadorCarrinho();
}

function atualizarContadorCarrinho() {
    const contador = document.getElementById('contador-carrinho');
    if (contador) {
        contador.textContent = carrinho.length;
    }
}

// Inicializar contador do carrinho ao carregar a página
document.addEventListener('DOMContentLoaded', atualizarContadorCarrinho);

// Validação de formulários
function validarFormulario(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            let valido = true;
            const inputs = form.querySelectorAll('input[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    valido = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = '#ddd';
                }
            });
            
            // Validação de senha para cadastro
            if (formId === 'form-cadastro') {
                const senha = document.getElementById('senha');
                const confirmarSenha = document.getElementById('confirmar_senha');
                
                if (senha.value !== confirmarSenha.value) {
                    valido = false;
                    senha.style.borderColor = 'red';
                    confirmarSenha.style.borderColor = 'red';
                    alert('As senhas não coincidem!');
                }
            }
            
            if (valido) {
                // Enviar formulário
                form.submit();
            } else {
                alert('Por favor, preencha todos os campos obrigatórios.');
            }
        });
    }
}

// Inicializar validação de formulários
document.addEventListener('DOMContentLoaded', function() {
    validarFormulario('form-cadastro');
    validarFormulario('form-login');
    validarFormulario('form-pedido');
});

// Simulação de status do pedido (para demonstração)
function simularAcompanhamentoPedido() {
    const statusElements = document.querySelectorAll('.timeline-content h3');
    if (statusElements.length > 0) {
        let currentStatus = 0;
        
        const interval = setInterval(() => {
            if (currentStatus > 0) {
                statusElements[currentStatus - 1].classList.remove('ativo');
            }
            
            if (currentStatus < statusElements.length) {
                statusElements[currentStatus].classList.add('ativo');
                currentStatus++;
            } else {
                clearInterval(interval);
            }
        }, 3000);
    }
}

// Inicializar simulação de acompanhamento se estiver na página correta
if (window.location.pathname.includes('acompanhamento.html')) {
    document.addEventListener('DOMContentLoaded', simularAcompanhamentoPedido);
}

// Calculadora de preço para personalização
function calcularPrecoTotal() {
    const precoBase = 24.90;
    let total = precoBase;
    
    // Adicionais pagos
    const adicionais = document.querySelectorAll('input[name="adicionais[]"]:checked');
    adicionais.forEach(adicional => {
        if (adicional.value === 'bacon') total += 3.00;
        if (adicional.value === 'ovo') total += 2.00;
        if (adicional.value === 'cheddar-extra') total += 4.00;
    });
    
    // Atualizar display do preço
    const precoElement = document.querySelector('.pedido-detalhes .preco');
    if (precoElement) {
        precoElement.textContent = `Preço total: R$ ${total.toFixed(2)}`;
    }
}

// Adicionar event listeners para os checkboxes de adicionais
document.addEventListener('DOMContentLoaded', function() {
    const checkboxesAdicionais = document.querySelectorAll('input[name="adicionais[]"]');
    checkboxesAdicionais.forEach(checkbox => {
        checkbox.addEventListener('change', calcularPrecoTotal);
    });
    
    // Inicializar cálculo do preço
    calcularPrecoTotal();
});

// Função para buscar status do pedido (se houver ID na URL)
function buscarStatusPedido() {
    const urlParams = new URLSearchParams(window.location.search);
    const pedidoId = urlParams.get('id');
    
    if (pedidoId) {
        // Fazer requisição para a API
        fetch(`php/acompanhar_pedido.php?id=${pedidoId}`)
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    // Atualizar informações do pedido na página
                    console.log('Pedido encontrado:', data.pedido);
                }
            })
            .catch(error => {
                console.error('Erro ao buscar pedido:', error);
            });
    }
}

// Buscar status do pedido se estiver na página de acompanhamento
if (window.location.pathname.includes('acompanhamento.html')) {
    document.addEventListener('DOMContentLoaded', buscarStatusPedido);
}