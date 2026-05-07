-- =============================================
-- WECL - Database schema reference and initialization
-- In the current Docker flow, this file is executed by the migration runner
-- when the application starts.
--
-- It also remains the reference for application tables, fields,
-- types and seed data.
--
-- Optional manual execution outside Docker:
-- psql -U wecl -d wecl -f src/database/migrations/001-initial-schema.sql
-- =============================================

-- =============================================
-- Types
-- =============================================
DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'inscricao_status') THEN
    CREATE TYPE inscricao_status AS ENUM ('pendente', 'confirmada', 'cancelada');
  END IF;
END $$;

-- =============================================
-- Generic updated timestamp function
-- =============================================
CREATE OR REPLACE FUNCTION set_atualizado_em()
RETURNS TRIGGER AS $$
BEGIN
  NEW.atualizado_em = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- =============================================
-- Users table
-- =============================================
CREATE TABLE IF NOT EXISTS usuarios (
  id              SERIAL PRIMARY KEY,
  nome            VARCHAR(150) NOT NULL,
  email           VARCHAR(255) NOT NULL UNIQUE,
  senha           VARCHAR(255) NOT NULL,        -- bcrypt hash
  tipo            VARCHAR(50) NOT NULL,         -- lutador, treinador, arbitro, etc.
  nivel           VARCHAR(50) DEFAULT NULL,     -- iniciante, intermediario, avancado, profissional
  telefone        VARCHAR(30) DEFAULT NULL,
  nickname        VARCHAR(100) DEFAULT NULL,
  pais            VARCHAR(100) DEFAULT NULL,
  cidade          VARCHAR(100) DEFAULT NULL,
  instagram       VARCHAR(100) DEFAULT NULL,
  foto_perfil     VARCHAR(255) DEFAULT NULL,
  objetivo        TEXT DEFAULT NULL,
  disponivel      BOOLEAN DEFAULT TRUE,         -- TRUE = available, FALSE = unavailable
  ativo           BOOLEAN DEFAULT TRUE,         -- TRUE = active, FALSE = inactive/banned
  criado_em       TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

DROP TRIGGER IF EXISTS trg_usuarios_atualizado_em ON usuarios;
CREATE TRIGGER trg_usuarios_atualizado_em
BEFORE UPDATE ON usuarios
FOR EACH ROW
EXECUTE FUNCTION set_atualizado_em();

-- =============================================
-- Competitions table
-- =============================================
CREATE TABLE IF NOT EXISTS competicoes (
  id                  SERIAL PRIMARY KEY,
  nome                VARCHAR(200) NOT NULL,
  descricao           TEXT DEFAULT NULL,
  data_evento         DATE NOT NULL,
  local               VARCHAR(200) DEFAULT NULL,
  max_participantes   INTEGER DEFAULT NULL,
  preco               NUMERIC(10,2) DEFAULT 0.00,
  ativo               BOOLEAN DEFAULT TRUE,
  criado_em           TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================================
-- Enrollments table (user <-> competition)
-- =============================================
CREATE TABLE IF NOT EXISTS inscricoes (
  id              SERIAL PRIMARY KEY,
  usuario_id      INTEGER NOT NULL,
  competicao_id   INTEGER NOT NULL,
  status          inscricao_status DEFAULT 'pendente',
  inscrito_em     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_inscricoes_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE,
  CONSTRAINT fk_inscricoes_competicao
    FOREIGN KEY (competicao_id) REFERENCES competicoes(id) ON DELETE CASCADE,
  CONSTRAINT unico_inscricao UNIQUE (usuario_id, competicao_id)
);

-- =============================================
-- Rankings table
-- =============================================
CREATE TABLE IF NOT EXISTS rankings (
  id                       SERIAL PRIMARY KEY,
  usuario_id               INTEGER NOT NULL UNIQUE,
  pontos                   INTEGER DEFAULT 0,
  competicoes_disputadas   INTEGER DEFAULT 0,
  vitorias                 INTEGER DEFAULT 0,
  derrotas                 INTEGER DEFAULT 0,
  atualizado_em            TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_rankings_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

DROP TRIGGER IF EXISTS trg_rankings_atualizado_em ON rankings;
CREATE TRIGGER trg_rankings_atualizado_em
BEFORE UPDATE ON rankings
FOR EACH ROW
EXECUTE FUNCTION set_atualizado_em();

-- =============================================
-- Initial competition seed data
-- =============================================
INSERT INTO competicoes (nome, descricao, data_evento, local, max_participantes, preco)
SELECT 'Campeonato Nacional de Kickboxing 2025', 'Campeonato nacional com as melhores categorias de peso.', '2025-03-15', 'Sao Paulo - SP', 100, 50.00
WHERE NOT EXISTS (
  SELECT 1 FROM competicoes WHERE nome = 'Campeonato Nacional de Kickboxing 2025'
);

INSERT INTO competicoes (nome, descricao, data_evento, local, max_participantes, preco)
SELECT 'Copa Brasil de Kickboxing', 'Competicao classificatoria para eventos internacionais.', '2025-04-20', 'Rio de Janeiro - RJ', 80, 75.00
WHERE NOT EXISTS (
  SELECT 1 FROM competicoes WHERE nome = 'Copa Brasil de Kickboxing'
);

INSERT INTO competicoes (nome, descricao, data_evento, local, max_participantes, preco)
SELECT 'Torneio Internacional Open', 'Aberto para todas as categorias e niveis.', '2025-05-10', 'Brasilia - DF', 120, 100.00
WHERE NOT EXISTS (
  SELECT 1 FROM competicoes WHERE nome = 'Torneio Internacional Open'
);

-- =============================================
-- Confirmation
-- =============================================
SELECT 'WECL database initialized with PostgreSQL.' AS status;
