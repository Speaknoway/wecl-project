-- =============================================
-- WECL - Fights
-- =============================================

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'fight_result') THEN
    CREATE TYPE fight_result AS ENUM ('vitoria', 'derrota', 'empate');
  END IF;

  IF NOT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'fight_status') THEN
    CREATE TYPE fight_status AS ENUM ('pendente', 'aprovado', 'rejeitado');
  END IF;
END $$;

CREATE TABLE IF NOT EXISTS lutas (
  id            SERIAL PRIMARY KEY,
  usuario_id    INTEGER NOT NULL,
  adversario    VARCHAR(150) NOT NULL,
  resultado     fight_result NOT NULL,
  evento        VARCHAR(200) DEFAULT NULL,
  data_luta     DATE NOT NULL,
  local         VARCHAR(200) DEFAULT NULL,
  modalidade    VARCHAR(80) DEFAULT NULL,
  observacoes   TEXT DEFAULT NULL,
  arquivo_url   VARCHAR(255) DEFAULT NULL,
  status        fight_status DEFAULT 'pendente',
  criado_em     TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_lutas_usuario
    FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
);

DROP TRIGGER IF EXISTS trg_lutas_atualizado_em ON lutas;
CREATE TRIGGER trg_lutas_atualizado_em
BEFORE UPDATE ON lutas
FOR EACH ROW
EXECUTE FUNCTION set_atualizado_em();

CREATE INDEX IF NOT EXISTS idx_lutas_usuario_id ON lutas(usuario_id);
CREATE INDEX IF NOT EXISTS idx_lutas_status ON lutas(status);
