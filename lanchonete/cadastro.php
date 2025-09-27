<?php
require_once 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nome = $_POST['nome'];
    $email = $_POST['email'];
    $telefone = $_POST['telefone'];
    $endereco = $_POST['endereco'];
    $senha = password_hash($_POST['senha'], PASSWORD_DEFAULT);
    
    try {
        $sql = "INSERT INTO usuarios (nome, email, telefone, endereco, senha) 
                VALUES (:nome, :email, :telefone, :endereco, :senha)";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([
            ':nome' => $nome,
            ':email' => $email,
            ':telefone' => $telefone,
            ':endereco' => $endereco,
            ':senha' => $senha
        ]);
        
        echo "<script>alert('Cadastro realizado com sucesso!'); window.location.href='login.html';</script>";
    } catch(PDOException $e) {
        if ($e->getCode() == 23000) {
            echo "<script>alert('Este e-mail já está cadastrado!'); window.history.back();</script>";
        } else {
            echo "<script>alert('Erro ao cadastrar: " . $e->getMessage() . "'); window.history.back();</script>";
        }
    }
}
?>