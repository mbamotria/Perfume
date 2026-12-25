-- Create the perfumes table
create table if not exists perfumes (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  price text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create the fragrance_notes table (many-to-many with perfumes)
create table if not exists fragrance_notes (
  id uuid primary key default uuid_generate_v4(),
  perfume_id uuid references perfumes(id) on delete cascade,
  note_name text not null,
  note_type text not null, -- top, middle, base
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create the brand_story table
create table if not exists brand_story (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  content text not null,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Create the customer_accounts table
create table if not exists customer_accounts (
  id uuid primary key default uuid_generate_v4(),
  email text unique not null,
  full_name text,
  created_at timestamp with time zone default timezone('utc'::text, now()),
  updated_at timestamp with time zone default timezone('utc'::text, now())
);

-- Enable row level security
alter table perfumes enable row level security;
alter table fragrance_notes enable row level security;
alter table brand_story enable row level security;
alter table customer_accounts enable row level security;

-- Create RLS policies
create policy "Allow public read access to perfumes" on perfumes
  for select using (true);

create policy "Allow public read access to fragrance_notes" on fragrance_notes
  for select using (true);

create policy "Allow public read access to brand_story" on brand_story
  for select using (true);

create policy "Allow authenticated users to manage customer_accounts" on customer_accounts
  for all using (auth.role() = 'authenticated');