-- Banco existente: execute uma vez antes de publicar os novos arquivos PHP.
-- Preserva os dados anteriores. Não cria resultados antigos de exercícios.
ALTER TABLE treino_sessoes ADD COLUMN codigo_registro VARCHAR(100) NULL;

CREATE TABLE IF NOT EXISTS historico_treinos (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT UNSIGNED NOT NULL,
    codigo VARCHAR(100) NOT NULL,
    dia DATE NOT NULL,
    concluido_em DATETIME NOT NULL,
    minutos DOUBLE NOT NULL,
    repeticao BOOLEAN NOT NULL DEFAULT 0,
    UNIQUE KEY registro_por_usuario (usuario_id, codigo),
    INDEX historico_por_data (usuario_id, dia, id),
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Guarda uma cópia do resultado: editar/excluir um treino não apaga o histórico.
CREATE TABLE IF NOT EXISTS historico_exercicios (
    historico_id BIGINT UNSIGNED NOT NULL,
    ordem INT UNSIGNED NOT NULL,
    codigo_exercicio VARCHAR(100) NOT NULL,
    nome_exercicio VARCHAR(180) NOT NULL,
    nome_treino VARCHAR(180) NOT NULL,
    unidade ENUM('rep','min','seg') NOT NULL,
    series INT UNSIGNED NOT NULL,
    repeticoes INT UNSIGNED NOT NULL,
    carga DOUBLE NOT NULL,
    PRIMARY KEY (historico_id, ordem),
    INDEX historico_por_exercicio (codigo_exercicio, historico_id),
    FOREIGN KEY (historico_id) REFERENCES historico_treinos(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
