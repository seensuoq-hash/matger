-- Phase 1, C5 step B: make private-file buckets private.
-- Companion to 20261201220000_phase1_security_hardening.sql (C5 step A policies).
-- Apply only AFTER the signed-URL app code (storage:// + getSignedStorageUrl) is deployed,
-- otherwise receipt/document/return/quote files break for the old public-URL code.
update storage.buckets set public = false
where id in ('receipts', 'documents', 'returns', 'quotes');
