BEGIN;

ALTER TABLE tickets
ADD COLUMN created_by BIGINT,
ADD COLUMN assigned_to BIGINT;

ALTER TABLE tickets
ADD CONSTRAINT tickets_created_by_fkey
FOREIGN KEY (created_by)
REFERENCES users(id)
ON DELETE RESTRICT;

ALTER TABLE tickets
ADD CONSTRAINT tickets_assigned_to_fkey
FOREIGN KEY (assigned_to)
REFERENCES users(id)
ON DELETE RESTRICT;

CREATE INDEX idx_tickets_created_by
ON tickets(created_by);

CREATE INDEX idx_tickets_assigned_to
ON tickets(assigned_to);

COMMIT;
