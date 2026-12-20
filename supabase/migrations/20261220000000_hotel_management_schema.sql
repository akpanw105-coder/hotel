-- Ekorinim House Hotel Management System Schema
-- Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- 1. Staff Profiles (linked to auth.users)
CREATE TABLE IF NOT EXISTS public.staff_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'receptionist')),
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Hotel Settings (single-row configuration)
CREATE TABLE IF NOT EXISTS public.hotel_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  hotel_name TEXT NOT NULL DEFAULT 'Ekorinim House',
  location TEXT NOT NULL DEFAULT '14 Ekorinim Close, Calabar, Cross River State, Nigeria',
  phone TEXT NOT NULL DEFAULT '+234 800 356 7464',
  whatsapp_number TEXT NOT NULL DEFAULT '2348003567464',
  email TEXT NOT NULL DEFAULT 'stay@ekorinimhouse.com',
  check_in_time TEXT NOT NULL DEFAULT '2:00 PM',
  check_out_time TEXT NOT NULL DEFAULT '12:00 PM',
  tax_rate_percent NUMERIC(5,2) NOT NULL DEFAULT 0.00,
  currency TEXT NOT NULL DEFAULT 'NGN',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.hotel_settings (id) VALUES (1) ON CONFLICT (id) DO NOTHING;

-- 3. Room Categories
CREATE TABLE IF NOT EXISTS public.room_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL UNIQUE,
  rate_ngn INTEGER NOT NULL CHECK (rate_ngn > 0),
  size_sqm INTEGER NOT NULL CHECK (size_sqm > 0),
  bed_type TEXT NOT NULL,
  max_guests INTEGER NOT NULL CHECK (max_guests > 0),
  short_desc TEXT NOT NULL DEFAULT '',
  full_desc TEXT NOT NULL DEFAULT '',
  amenities TEXT[] NOT NULL DEFAULT '{}',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.room_categories (slug, name, rate_ngn, size_sqm, bed_type, max_guests, short_desc)
VALUES
  ('standard-room', 'Standard Room', 85000, 38, 'King Bed', 2, 'Quiet ground-floor sanctuary overlooking the palm courtyard with bespoke Nigerian timber joinery.'),
  ('executive-suite', 'Executive Suite', 125000, 56, 'King Bed', 2, 'Designed for business and extended stays with a dedicated workspace, separate lounge, and soaking tub.'),
  ('presidential-suite', 'Presidential Suite', 185000, 84, '2 Bedrooms (King + Queen)', 4, 'Spacious top-floor sanctuary for families or diplomats, featuring private dining and wraparound terrace.')
ON CONFLICT (slug) DO NOTHING;

-- 4. Physical Rooms
CREATE TABLE IF NOT EXISTS public.rooms (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_number TEXT NOT NULL UNIQUE,
  category_id UUID NOT NULL REFERENCES public.room_categories(id) ON DELETE RESTRICT,
  floor TEXT NOT NULL DEFAULT 'Ground Floor',
  description TEXT NOT NULL DEFAULT '',
  nightly_rate_ngn INTEGER CHECK (nightly_rate_ngn IS NULL OR nightly_rate_ngn > 0),
  status TEXT NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'occupied', 'reserved', 'maintenance')),
  notes TEXT NOT NULL DEFAULT '',
  active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_rooms_category ON public.rooms(category_id);
CREATE INDEX IF NOT EXISTS idx_rooms_status ON public.rooms(status);

-- 5. Room Maintenance Periods
CREATE TABLE IF NOT EXISTS public.room_maintenance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  room_id UUID NOT NULL REFERENCES public.rooms(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'in_progress', 'completed', 'cancelled')),
  created_by UUID REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_maintenance_dates CHECK (end_date > start_date)
);

CREATE INDEX IF NOT EXISTS idx_maintenance_room_dates ON public.room_maintenance(room_id, start_date, end_date);

-- 6. Guests
CREATE TABLE IF NOT EXISTS public.guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_guests_phone ON public.guests(phone);
CREATE INDEX IF NOT EXISTS idx_guests_name ON public.guests(full_name);

-- 7. Reservations
CREATE TABLE IF NOT EXISTS public.reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reference TEXT NOT NULL UNIQUE,
  guest_id UUID NOT NULL REFERENCES public.guests(id) ON DELETE RESTRICT,
  room_id UUID REFERENCES public.rooms(id) ON DELETE RESTRICT,
  category_id UUID NOT NULL REFERENCES public.room_categories(id) ON DELETE RESTRICT,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  nights INTEGER GENERATED ALWAYS AS (check_out - check_in) STORED,
  guests_count INTEGER NOT NULL CHECK (guests_count > 0),
  nightly_rate_ngn INTEGER NOT NULL CHECK (nightly_rate_ngn > 0),
  tax_amount_ngn INTEGER NOT NULL DEFAULT 0 CHECK (tax_amount_ngn >= 0),
  total_amount_ngn INTEGER NOT NULL CHECK (total_amount_ngn > 0),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled')),
  payment_status TEXT NOT NULL DEFAULT 'unpaid' CHECK (payment_status IN ('unpaid', 'partial', 'paid')),
  notes TEXT NOT NULL DEFAULT '',
  staff_id UUID REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT chk_reservation_dates CHECK (check_out > check_in)
);

-- Prevent overlapping confirmed or checked-in reservations on the same physical room
ALTER TABLE public.reservations
  DROP CONSTRAINT IF EXISTS excl_room_active_reservation;

ALTER TABLE public.reservations
  ADD CONSTRAINT excl_room_active_reservation
  EXCLUDE USING gist (
    room_id WITH =,
    daterange(check_in, check_out, '[)') WITH &&
  )
  WHERE (room_id IS NOT NULL AND status IN ('confirmed', 'checked_in'));

CREATE INDEX IF NOT EXISTS idx_reservations_dates ON public.reservations(check_in, check_out);
CREATE INDEX IF NOT EXISTS idx_reservations_status ON public.reservations(status);
CREATE INDEX IF NOT EXISTS idx_reservations_guest ON public.reservations(guest_id);
CREATE INDEX IF NOT EXISTS idx_reservations_room ON public.reservations(room_id);

-- 8. Payments (Manual WhatsApp / Front-Desk Payment Records)
CREATE TABLE IF NOT EXISTS public.payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  reservation_id UUID NOT NULL REFERENCES public.reservations(id) ON DELETE CASCADE,
  amount_ngn INTEGER NOT NULL CHECK (amount_ngn > 0),
  payment_method TEXT NOT NULL CHECK (payment_method IN ('bank_transfer', 'pos', 'cash', 'whatsapp_transfer', 'other')),
  payment_date DATE NOT NULL DEFAULT CURRENT_DATE,
  transaction_ref TEXT NOT NULL DEFAULT '',
  verification_status TEXT NOT NULL DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  notes TEXT NOT NULL DEFAULT '',
  recorded_by UUID REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  verified_by UUID REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  verified_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_payments_reservation ON public.payments(reservation_id);

-- 9. Enquiries (from Website Chatbot & Forms)
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT,
  room_category TEXT,
  check_in DATE,
  check_out DATE,
  guests_count INTEGER,
  estimated_total_ngn INTEGER,
  notes TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'chatbot' CHECK (source IN ('chatbot', 'website_form', 'phone', 'whatsapp')),
  status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'awaiting_guest', 'converted', 'closed')),
  converted_reservation_id UUID REFERENCES public.reservations(id) ON DELETE SET NULL,
  assigned_staff_id UUID REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);

-- 10. Chatbot Conversations & Messages
CREATE TABLE IF NOT EXISTS public.chatbot_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_key TEXT NOT NULL UNIQUE,
  enquiry_id UUID REFERENCES public.enquiries(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.chatbot_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  conversation_id UUID NOT NULL REFERENCES public.chatbot_conversations(id) ON DELETE CASCADE,
  role TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_chatbot_messages_conv ON public.chatbot_messages(conversation_id, created_at);

-- 11. Activity Logs
CREATE TABLE IF NOT EXISTS public.activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  staff_id UUID REFERENCES public.staff_profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  entity_id UUID,
  details JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_activity_logs_created ON public.activity_logs(created_at DESC);

-- Enable Row Level Security on all tables
ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hotel_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rooms ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.room_maintenance ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_logs ENABLE ROW LEVEL SECURITY;

-- Helper function: check if current authenticated user is active staff
CREATE OR REPLACE FUNCTION public.is_active_staff()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.staff_profiles
    WHERE id = (SELECT auth.uid()) AND active = true
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin_staff()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY INVOKER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.staff_profiles
    WHERE id = (SELECT auth.uid()) AND active = true AND role = 'admin'
  );
$$;

-- Public read access for hotel_settings & active room_categories (used by public website)
CREATE POLICY "Public read hotel_settings" ON public.hotel_settings FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Public read active room_categories" ON public.room_categories FOR SELECT TO anon, authenticated USING (active = true);

-- Staff read/write policies
CREATE POLICY "Staff read staff_profiles" ON public.staff_profiles FOR SELECT TO authenticated USING (public.is_active_staff());
CREATE POLICY "Admin manage staff_profiles" ON public.staff_profiles FOR ALL TO authenticated USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Admin update hotel_settings" ON public.hotel_settings FOR UPDATE TO authenticated USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());
CREATE POLICY "Admin manage room_categories" ON public.room_categories FOR ALL TO authenticated USING (public.is_admin_staff()) WITH CHECK (public.is_admin_staff());

CREATE POLICY "Staff manage rooms" ON public.rooms FOR ALL TO authenticated USING (public.is_active_staff()) WITH CHECK (public.is_active_staff());
CREATE POLICY "Staff manage room_maintenance" ON public.room_maintenance FOR ALL TO authenticated USING (public.is_active_staff()) WITH CHECK (public.is_active_staff());
CREATE POLICY "Staff manage guests" ON public.guests FOR ALL TO authenticated USING (public.is_active_staff()) WITH CHECK (public.is_active_staff());
CREATE POLICY "Staff manage reservations" ON public.reservations FOR ALL TO authenticated USING (public.is_active_staff()) WITH CHECK (public.is_active_staff());
CREATE POLICY "Staff manage payments" ON public.payments FOR ALL TO authenticated USING (public.is_active_staff()) WITH CHECK (public.is_active_staff());
CREATE POLICY "Staff manage enquiries" ON public.enquiries FOR ALL TO authenticated USING (public.is_active_staff()) WITH CHECK (public.is_active_staff());
CREATE POLICY "Staff read chatbot_conversations" ON public.chatbot_conversations FOR SELECT TO authenticated USING (public.is_active_staff());
CREATE POLICY "Staff read chatbot_messages" ON public.chatbot_messages FOR SELECT TO authenticated USING (public.is_active_staff());
CREATE POLICY "Staff read activity_logs" ON public.activity_logs FOR SELECT TO authenticated USING (public.is_active_staff());
CREATE POLICY "Staff insert activity_logs" ON public.activity_logs FOR INSERT TO authenticated WITH CHECK (public.is_active_staff());
