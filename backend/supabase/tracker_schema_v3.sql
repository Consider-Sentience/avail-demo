-- Run once in the Supabase SQL editor (after tracker_schema_v2.sql).
-- Each tracked answer now keeps its full text, the exact model version, and whether
-- the assistant searched the web. Each question is asked several times per run
-- (repeat = 0, 1, 2) so real changes can be told apart from run-to-run variation.
alter table run_items add column if not exists repeat smallint not null default 0;
alter table run_items add column if not exists response_text text;
alter table run_items add column if not exists model_version text;
alter table run_items add column if not exists searched boolean;
