-- Migration: add CMS site content, custom categories, and About team columns to settings
alter table public.settings add column if not exists categories jsonb;
alter table public.settings add column if not exists site_content jsonb;
alter table public.settings add column if not exists about_team jsonb;
