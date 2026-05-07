-- =============================================
-- WECL - Script de criação do banco de dados
-- Execute este arquivo no seu MySQL:
-- mysql -u root -p < criar_banco.sql
-- =============================================

-- Criar banco se não existir
CREATE DATABASE IF NOT EXISTS wecl CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE wecl;

-- =============================================
-- Tabela de usuários
-- =============================================
CREATE TABLE IF NOT EXISTS usuarios (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  nome        VARCHAR(150)  NOT NULL,
  email       VARCHAR(255)  NOT NULL UNIQUE,
  senha       VARCHAR(255)  NOT NULL,          -- hash bcrypt
  tipo        VARCHAR(50)   NOT NULL,           -- lutador, treinador, arbitro, etc.
  nivel       VARCHAR(50)   DEFAULT NULL,       -- iniciante, intermediario, avancado, profissional
  telefone    VARCHAR(30)   DEFAULT NULL,
  nickname    VARCHAR(100)  DEFAULT NULL,
  pais        VARCHAR(100)  DEFAULT NULL,
  cidade      VARCHAR(100)  DEFAULT NULL,
  instagram   VARCHAR(100)  DEFAULT NULL,
  foto_perfil VARCHAR(255)  DEFAULT NULL,
  objetivo    TEXT          DEFAULT NULL,
  disponivel  TINYINT(1)    DEFAULT 1,          -- 1 = sim, 0 = não
  ativo       TINYINT(1)    DEFAULT 1,          -- 1 = ativo, 0 = inativo/banido
  criado_em   DATETIME      DEFAULT CURRENT_TIMESTAMP,
  atualizado_em DATETIME    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Tabela de competições
-- =============================================
CREATE TABLE IF NOT EXISTS competicoes (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  nome          VARCHAR(200)  NOT NULL,
  descricao     TEXT          DEFAULT NULL,
  data_evento   DATE          NOT NULL,
  local         VARCHAR(200)  DEFAULT NULL,
  max_participantes INT       DEFAULT NULL,
  preco         DECIMAL(10,2) DEFAULT 0.00,
  ativo         TINYINT(1)    DEFAULT 1,
  criado_em     DATETIME      DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Tabela de inscrições (usuário <-> competição)
-- =============================================
CREATE TABLE IF NOT EXISTS inscricoes (
  id              INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id      INT NOT NULL,
  competicao_id   INT NOT NULL,
  status          ENUM('pendente', 'confirmada', 'cancelada') DEFAULT 'pendente',
  inscrito_em     DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id)    REFERENCES usuarios(id)    ON DELETE CASCADE,
  FOREIGN KEY (competicao_id) REFERENCES competicoes(id) ON DELETE CASCADE,
  UNIQUE KEY unico_inscricao (usuario_id, competicao_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Tabela de rankings
-- =============================================
CREATE TABLE IF NOT EXISTS rankings (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  usuario_id  INT NOT NULL UNIQUE,
  pontos      INT DEFAULT 0,
  competicoes_disputadas INT DEFAULT 0,
  vitorias    INT DEFAULT 0,
  derrotas    INT DEFAULT 0,
  atualizado_em DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =============================================
-- Dados iniciais de exemplo (competições)
-- =============================================
INSERT INTO competicoes (nome, descricao, data_evento, local, max_participantes, preco) VALUES
  ('Campeonato Nacional de Kickboxing 2025', 'Campeonato nacional com as melhores categorias de peso.', '2025-03-15', 'São Paulo - SP', 100, 50.00),
  ('Copa Brasil de Kickboxing', 'Competição classificatória para eventos internacionais.', '2025-04-20', 'Rio de Janeiro - RJ', 80, 75.00),
  ('Torneio Internacional Open', 'Aberto para todas as categorias e níveis.', '2025-05-10', 'Brasília - DF', 120, 100.00);

-- =============================================
-- Confirmação
-- =============================================
SELECT 'Banco de dados WECL criado com sucesso! ✅' AS status;
