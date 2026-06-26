-- Script para crear la base de datos de la votación
CREATE DATABASE IF NOT EXISTS votacion_db;
USE votacion_db;

-- Crear tabla relacional para guardar los logs crudos
CREATE TABLE IF NOT EXISTS votos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    opcion VARCHAR(50) NOT NULL,
    fecha DATETIME NOT NULL,
    id_transaccion VARCHAR(50) NOT NULL
);
