ALTER TABLE tasks
add column start_date TIMESTAMPTZ,
ADD COLUMN parent_task_id UUID REFERENCES tasks(id) ON DELETE SET NULL;
