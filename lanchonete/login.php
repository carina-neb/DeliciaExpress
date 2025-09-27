<?php
session_start();
require_once 'conexao.php';

if ($_SERVER['REQUEST_METHOD'] == 'POST') {
    $email = $_POST['email'];
    $senha = $_POST['senha'];
    
    try {
        $sql = "SELECT * FROM usuarios WHERE email = :email";
        $stmt = $pdo->prepare($sql);
        $stmt->execute([':email' => $email]);
        $usuario = $stmt->fetch(PDO::FETCH_ASSOC);
        
        if ($usuario && password_verify($senha, $usuario['senha'])) {
            // Login bem-sucedido
            $_SESSION['usuario_id'] = $usuario['id'];
            $_SESSION['usuario_nome'] = $usuario['nome'];
            $_SESSION['usuario_email'] = $usuario['email'];
            
            echo "<script>alert('Login realizado com sucesso!'); window.location.href='index.html';</script>";
        } else {
            echo "<script>alert('E-mail ou senha incorretos!'); window.history.back();</script>";
        }
    } catch(PDOException $e) {
        echo "<script>alert('Erro ao fazer login: " . $e->getMessage() . "'); window.history.back();</script>";
    }
}
?>