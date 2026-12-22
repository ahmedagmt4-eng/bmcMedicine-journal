create extension if not exists pgcrypto;

create type public.app_role as enum ('author','reviewer','editor','admin');
create type public.submission_status as enum ('draft','submitted','technical_check','under_review','revision_requested','resubmitted','accepted','rejected','published','withdrawn');
create type public.review_recommendation as enum ('accept','minor_revision','major_revision','reject');

create table public.profiles (
 id uuid primary key references auth.users(id) on delete cascade,
 full_name text not null default '', affiliation text, country text,
 role public.app_role not null default 'author',
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.submissions (
 id uuid primary key default gen_random_uuid(), manuscript_code text unique not null,
 corresponding_author_id uuid not null references public.profiles(id),
 title text not null, abstract text not null default '', article_type text not null default 'research',
 keywords text[] not null default '{}', status public.submission_status not null default 'draft',
 cover_letter text, submitted_at timestamptz,
 created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.submission_authors (
 id uuid primary key default gen_random_uuid(), submission_id uuid not null references public.submissions(id) on delete cascade,
 profile_id uuid references public.profiles(id) on delete set null, full_name text not null, email text not null,
 affiliation text, author_order integer not null default 1, is_corresponding boolean not null default false,
 unique(submission_id, author_order)
);
create table public.review_assignments (
 id uuid primary key default gen_random_uuid(), submission_id uuid not null references public.submissions(id) on delete cascade,
 reviewer_id uuid not null references public.profiles(id), assigned_by uuid references public.profiles(id),
 due_at timestamptz, status text not null default 'invited' check(status in ('invited','accepted','declined','completed','cancelled')),
 created_at timestamptz not null default now(), unique(submission_id,reviewer_id)
);
create table public.reviews (
 id uuid primary key default gen_random_uuid(), assignment_id uuid not null unique references public.review_assignments(id) on delete cascade,
 recommendation public.review_recommendation, confidential_comments text, comments_to_author text,
 completed_at timestamptz, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
create table public.editorial_decisions (
 id uuid primary key default gen_random_uuid(), submission_id uuid not null references public.submissions(id) on delete cascade,
 editor_id uuid not null references public.profiles(id),
 decision text not null check(decision in ('technical_check','under_review','minor_revision','major_revision','accepted','rejected')),
 letter text, created_at timestamptz not null default now()
);
create table public.submission_files (
 id uuid primary key default gen_random_uuid(), submission_id uuid not null references public.submissions(id) on delete cascade,
 uploaded_by uuid not null references public.profiles(id), storage_path text not null unique, file_name text not null,
 file_kind text not null check(file_kind in ('manuscript','title_page','figure','supplementary','response_letter','other')),
 mime_type text, size_bytes bigint, created_at timestamptz not null default now()
);
create table public.articles (
 id uuid primary key default gen_random_uuid(), submission_id uuid unique references public.submissions(id),
 slug text unique not null, title text not null, abstract text not null, authors_display text not null default '',
 doi text unique, published_at date, pdf_storage_path text, is_published boolean not null default false,
 created_at timestamptz not null default now()
);
create table public.announcements (
 id uuid primary key default gen_random_uuid(), title text not null, body text not null,
 is_published boolean not null default false, published_at timestamptz, created_at timestamptz not null default now()
);

create index submissions_author_idx on public.submissions(corresponding_author_id,created_at desc);
create index submissions_status_idx on public.submissions(status,updated_at desc);
create index assignments_reviewer_idx on public.review_assignments(reviewer_id,status);
create index articles_published_idx on public.articles(is_published,published_at desc);

create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at=now(); return new; end; $$;
create trigger profiles_touch before update on public.profiles for each row execute function public.touch_updated_at();
create trigger submissions_touch before update on public.submissions for each row execute function public.touch_updated_at();
create trigger reviews_touch before update on public.reviews for each row execute function public.touch_updated_at();

create or replace function public.current_app_role() returns public.app_role
language sql stable security definer set search_path=public,pg_temp
as $$ select role from public.profiles where id=auth.uid() $$;
create or replace function public.is_editor() returns boolean
language sql stable security definer set search_path=public,pg_temp
as $$ select coalesce(public.current_app_role() in ('editor','admin'),false) $$;
create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path=public,pg_temp
as $$ select coalesce(public.current_app_role()='admin',false) $$;
create or replace function public.is_assigned_reviewer(target_id uuid) returns boolean
language sql stable security definer set search_path=public,pg_temp
as $$ select exists(select 1 from public.review_assignments a where a.submission_id=target_id and a.reviewer_id=auth.uid() and a.status in ('invited','accepted','completed')) $$;

create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path=public,pg_temp as $$
begin
 insert into public.profiles(id,full_name) values(new.id,coalesce(new.raw_user_meta_data->>'full_name',''));
 return new;
end; $$;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

alter table public.profiles enable row level security;
alter table public.submissions enable row level security;
alter table public.submission_authors enable row level security;
alter table public.review_assignments enable row level security;
alter table public.reviews enable row level security;
alter table public.editorial_decisions enable row level security;
alter table public.submission_files enable row level security;
alter table public.articles enable row level security;
alter table public.announcements enable row level security;

create policy profiles_read on public.profiles for select to authenticated using(id=auth.uid() or public.is_editor());
create policy profiles_update on public.profiles for update to authenticated using(id=auth.uid() or public.is_admin()) with check(id=auth.uid() or public.is_admin());

create policy submissions_insert on public.submissions for insert to authenticated with check(corresponding_author_id=auth.uid());
create policy submissions_read on public.submissions for select to authenticated using(corresponding_author_id=auth.uid() or public.is_editor() or public.is_assigned_reviewer(id));
create policy submissions_author_update on public.submissions for update to authenticated using(corresponding_author_id=auth.uid() and status in ('draft','revision_requested','resubmitted')) with check(corresponding_author_id=auth.uid());

create policy submission_authors_read on public.submission_authors for select to authenticated using(exists(select 1 from public.submissions s where s.id=submission_id and (s.corresponding_author_id=auth.uid() or public.is_editor())));
create policy submission_authors_manage on public.submission_authors for all to authenticated using(exists(select 1 from public.submissions s where s.id=submission_id and s.corresponding_author_id=auth.uid() and s.status in ('draft','revision_requested'))) with check(exists(select 1 from public.submissions s where s.id=submission_id and s.corresponding_author_id=auth.uid() and s.status in ('draft','revision_requested')));

create policy assignments_editor_manage on public.review_assignments for all to authenticated using(public.is_editor()) with check(public.is_editor());
create policy assignments_reviewer_read on public.review_assignments for select to authenticated using(reviewer_id=auth.uid());
create policy assignments_reviewer_update on public.review_assignments for update to authenticated using(reviewer_id=auth.uid()) with check(reviewer_id=auth.uid());

create policy reviews_read on public.reviews for select to authenticated using(public.is_editor() or exists(select 1 from public.review_assignments a where a.id=assignment_id and a.reviewer_id=auth.uid()));
create policy reviews_reviewer_write on public.reviews for all to authenticated using(exists(select 1 from public.review_assignments a where a.id=assignment_id and a.reviewer_id=auth.uid() and a.status in ('accepted','completed'))) with check(exists(select 1 from public.review_assignments a where a.id=assignment_id and a.reviewer_id=auth.uid() and a.status in ('accepted','completed')));

create policy decisions_editor_manage on public.editorial_decisions for all to authenticated using(public.is_editor()) with check(public.is_editor());
create policy decisions_author_read on public.editorial_decisions for select to authenticated using(exists(select 1 from public.submissions s where s.id=submission_id and s.corresponding_author_id=auth.uid()));

create policy files_read on public.submission_files for select to authenticated using(public.is_editor() or uploaded_by=auth.uid() or exists(select 1 from public.submissions s where s.id=submission_id and s.corresponding_author_id=auth.uid()));
create policy files_insert on public.submission_files for insert to authenticated with check(uploaded_by=auth.uid() and exists(select 1 from public.submissions s where s.id=submission_id and s.corresponding_author_id=auth.uid() and s.status in ('draft','revision_requested')));

create policy articles_public_read on public.articles for select to anon,authenticated using(is_published=true);
create policy articles_editor_manage on public.articles for all to authenticated using(public.is_editor()) with check(public.is_editor());
create policy announcements_public_read on public.announcements for select to anon,authenticated using(is_published=true);
create policy announcements_editor_manage on public.announcements for all to authenticated using(public.is_editor()) with check(public.is_editor());

-- Bootstrap the first administrator manually in the SQL editor after creating the trusted account:
-- update public.profiles set role='admin' where id='AUTH_USER_UUID';
-- Never expose a Supabase service-role key in browser code.
