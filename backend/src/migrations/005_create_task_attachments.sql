CREATE TYPE attachment_type AS ENUM ('link', 'image', 'file');

CREATE TABLE task_attachments (
  id            UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  task_id       UUID        NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  type          attachment_type NOT NULL,
  name          TEXT        NOT NULL,
  url           TEXT        NOT NULL,
  mime_type     TEXT,
  size_bytes    INTEGER,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_task_attachments_task_id ON task_attachments(task_id);
