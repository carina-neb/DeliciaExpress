<?php
session_start();
require_once 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    // Em um sistema real, você teria a autenticação do usuário
    $usuario_id = 1; // Exemplo - normalmente viria da sessão
    
    // Coletar dados do pedido
    $adicionais = isset($_POST['adicionais']) ? $_POST['adicionais'] : [];
    $saladas = isset($_POST['saladas']) ? $_POST['saladas'] : [];
    $molhos = isset($_POST['molhos']) ? $_POST['molhos'] : [];
    $ponto = $_POST['ponto'];
    $observacoes = $_POST['observacoes'];
    
    // Calcular total (exemplo simplificado)
    $total = 24.90; // Preço base do hambúrguer
    
    foreach($adicionais as $adicional) {
        if ($adicional == 'bacon') $total += 3.00;
        if ($adicional == 'ovo') $total += 2.00;
        if ($adicional == 'cheddar-extra') $total += 4.00;
    }
    
    try {
        // Inserir pedido
        $sql = "INSERT INTO pedidos (usuario_id, total, observacoes) 
                VALUES (:usuario_id, :total, :observacoes)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':usuario_id' => $usuario_id,
            ':total' => $total,
            ':observacoes' => $observacoes
        ]);
        
        $pedido_id = $pdo->lastInsertId();
        
        // Preparar personalização para salvar
        $personalizacao = json_encode([
            'adicionais' => $adicionais,
            'saladas' => $saladas,
            'molhos' => $molhos,
            'ponto' => $ponto
        ]);
        
        // Inserir item do pedido
        $sql = "INSERT INTO pedido_itens (pedido_id, produto_id, preco_unitario, personalizacao) 
                VALUES (:pedido_id, 1, :preco, :personalizacao)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':pedido_id' => $pedido_id,
            ':preco' => $total,
            ':personalizacao' => $personalizacao
        ]);
        
        echo "<script>alert('Pedido realizado com sucesso! Nº do pedido: $pedido_id'); window.location.href='acompanhamento.html?id=$pedido_id';</script>";
    } catch(PDOException $e) {
        echo "<script>alert('Erro ao realizar pedido: " . $e->getMessage() . "'); window.history.back();</script>";
    }
}
?>