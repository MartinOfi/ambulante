-- Fix: storage RLS path prefix uses bigint id but frontend paths use public_id (UUID).
--
-- current_store_id() returns bigint (internal pk), used by table RLS for store_id comparisons.
-- Storage paths are built as 'store-{public_id}/{filename}' (UUID from Store.id in the domain).
-- The mismatch caused every file upload to fail with HTTP 400.
--
-- Fix: add current_store_public_id() returning text, and update the three affected
-- storage buckets (products, store-logos, validation-docs) to use it for path checks.
-- avatars uses auth.uid() directly and is unaffected.

create or replace function public.current_store_public_id()
returns text
language sql
stable
security definer
set search_path = ''
as $$
  select s.public_id::text
  from public.stores s
  join public.users u on u.id = s.owner_id
  where u.auth_user_id = (select auth.uid())
  order by s.id asc
  limit 1;
$$;

-- ── products ────────────────────────────────────────────────────────────────

drop policy if exists "products: store owner insert" on storage.objects;
drop policy if exists "products: store owner update" on storage.objects;
drop policy if exists "products: store owner delete" on storage.objects;

create policy "products: store owner insert" on storage.objects
  for insert with check (
    bucket_id = 'products'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

create policy "products: store owner update" on storage.objects
  for update
  using (
    bucket_id = 'products'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  )
  with check (
    bucket_id = 'products'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

create policy "products: store owner delete" on storage.objects
  for delete using (
    bucket_id = 'products'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

-- ── store-logos ─────────────────────────────────────────────────────────────

drop policy if exists "store-logos: store owner insert" on storage.objects;
drop policy if exists "store-logos: store owner update" on storage.objects;
drop policy if exists "store-logos: store owner delete" on storage.objects;

create policy "store-logos: store owner insert" on storage.objects
  for insert with check (
    bucket_id = 'store-logos'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

create policy "store-logos: store owner update" on storage.objects
  for update
  using (
    bucket_id = 'store-logos'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  )
  with check (
    bucket_id = 'store-logos'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

create policy "store-logos: store owner delete" on storage.objects
  for delete using (
    bucket_id = 'store-logos'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

-- ── validation-docs ──────────────────────────────────────────────────────────

drop policy if exists "validation-docs: store owner insert" on storage.objects;
drop policy if exists "validation-docs: store owner update" on storage.objects;
drop policy if exists "validation-docs: store owner delete" on storage.objects;

create policy "validation-docs: store owner insert" on storage.objects
  for insert with check (
    bucket_id = 'validation-docs'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

create policy "validation-docs: store owner update" on storage.objects
  for update
  using (
    bucket_id = 'validation-docs'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  )
  with check (
    bucket_id = 'validation-docs'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );

create policy "validation-docs: store owner delete" on storage.objects
  for delete using (
    bucket_id = 'validation-docs'
    and (select public.current_store_public_id()) is not null
    and name like 'store-' || (select public.current_store_public_id()) || '/%'
  );
