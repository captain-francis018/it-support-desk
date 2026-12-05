BEGIN;

-- Autoriser le nouveau statut pending
ALTER TABLE tickets
DROP CONSTRAINT IF EXISTS tickets_status_check;

ALTER TABLE tickets
ADD CONSTRAINT tickets_status_check
CHECK (
    status IN ('pending', 'open', 'in_progress', 'resolved')
);

-- Les nouveaux tickets seront en attente par défaut
ALTER TABLE tickets
ALTER COLUMN status SET DEFAULT 'pending';

COMMIT;
