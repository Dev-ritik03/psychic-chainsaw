# Reusable NFC & QR Review Portal

## 1. Adding a New Business
1. Put the business logo inside `assets/logos/` (PNG/SVG/WebP).
2. Open `config.js` and add a new entry inside `businesses`:
   - Leave `whatsappNumber`, `menuUrl`, or `instagramUrl` as `""` to hide those buttons automatically.
3. Point the NFC tag (NTAG216) and printed QR code to:
   `https://yourdomain.com/?shop=your-shop-slug`

## 2. Free Backend Setup (Supabase — Global Used-Review Tracking)
To ensure a review used on Phone A is never shown to Phone B:
1. Create a free project at supabase.com.
2. Open **SQL Editor** and run:
   ```sql
   create table used_reviews (
     id bigint generated always as identity primary key,
     shop_slug text not null,
     review_id text not null,
     created_at timestamptz default now()
   );

   alter table used_reviews enable row level security;

   create policy "Allow public read" on used_reviews
     for select using (true);

   create policy "Allow public insert" on used_reviews
     for insert with check (true);