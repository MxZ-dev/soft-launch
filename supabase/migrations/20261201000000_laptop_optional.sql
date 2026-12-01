-- The workshop runs in the school computer lab, so the form no longer asks
-- about laptops. New sign-ups leave this column empty; existing answers stay.
alter table public.applications
  alter column laptop set default '';
