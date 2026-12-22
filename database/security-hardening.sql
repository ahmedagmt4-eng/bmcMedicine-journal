-- Apply after database/schema.sql. Protect workflow-controlled fields from client-side edits.

create or replace function public.protect_profile_role()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if new.role is distinct from old.role and not public.is_admin() then
   raise exception 'Only an administrator can change account roles';
 end if;
 return new;
end; $$;
create trigger profiles_role_guard before update on public.profiles
for each row execute function public.protect_profile_role();

create or replace function public.protect_submission_workflow()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if auth.uid() is not null and not public.is_editor() then
   if new.corresponding_author_id is distinct from old.corresponding_author_id then
     raise exception 'The corresponding author cannot be changed';
   end if;
   if new.status is distinct from old.status then
     raise exception 'Only the editorial team can change submission status';
   end if;
   if old.status not in ('draft','revision_requested','resubmitted') then
     raise exception 'This submission is no longer editable by the author';
   end if;
 end if;
 return new;
end; $$;
create trigger submissions_workflow_guard before update on public.submissions
for each row execute function public.protect_submission_workflow();

create or replace function public.protect_review_assignment_identity()
returns trigger language plpgsql security definer set search_path=public,pg_temp as $$
begin
 if auth.uid() is not null and not public.is_editor() then
   if new.reviewer_id is distinct from old.reviewer_id or new.submission_id is distinct from old.submission_id then
     raise exception 'Review assignment identity cannot be changed by a reviewer';
   end if;
   if new.status not in ('accepted','declined','completed') then
     raise exception 'Invalid reviewer assignment status';
   end if;
 end if;
 return new;
end; $$;
create trigger assignment_identity_guard before update on public.review_assignments
for each row execute function public.protect_review_assignment_identity();

-- Reviewer assignment and review records must remain confidential from authors.
-- Do not grant anon/authenticated broad table access outside the policies above.
