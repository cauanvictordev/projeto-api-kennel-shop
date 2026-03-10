CREATE DATABASE IF NOT EXISTS kennel_shop;
USE kennel_shop;

-- Tabela de Animais
CREATE TABLE IF NOT EXISTS animals (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    species VARCHAR(255) NOT NULL,
    age INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL
);

-- Tabela de Usuários (Login e Cadastro)
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);


-- Tabela de Pedidos (Para o Relatório de Vendas)
CREATE TABLE IF NOT EXISTS orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    total_price DECIMAL(10, 2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pago',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- Itens do Pedido (O que foi comprado)
CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id INT,
    animal_id INT,
    price_at_time DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id),
    FOREIGN KEY (animal_id) REFERENCES animals(id)
);

-- Dados iniciais para teste
INSERT INTO animals (name, species, age, price) VALUES
('Buddy', 'Golden Retriever', 2, 500.00),
('Mittens', 'Siamese Cat', 1, 200.00);


