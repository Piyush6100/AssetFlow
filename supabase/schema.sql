-- ==========================================
-- ASSETFLOW SUPABASE SCHEMA
-- ==========================================

-- Enable extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- CUSTOM TYPES & ENUMS
-- ==========================================

CREATE TYPE user_role AS ENUM ('Admin', 'Asset Manager', 'Department Head', 'Employee');
CREATE TYPE asset_status AS ENUM ('Available', 'Allocated', 'Maintenance', 'Retired', 'Missing');
CREATE TYPE maintenance_status AS ENUM ('Pending', 'Approved', 'Rejected', 'Assigned', 'In Progress', 'Completed');
CREATE TYPE booking_status AS ENUM ('Pending', 'Approved', 'Rejected', 'Ongoing', 'Completed', 'Cancelled');
CREATE TYPE audit_status AS ENUM ('In Progress', 'Completed', 'Flagged');
CREATE TYPE notification_type AS ENUM ('alert', 'info', 'success');

-- ==========================================
-- TABLES
-- ==========================================

-- 1. Departments
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    head_id UUID, -- References employee_profiles(id) later
    parent_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    status VARCHAR(50) DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);

-- 2. Employee Profiles (Extends auth.users)
CREATE TABLE employee_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    role user_role DEFAULT 'Employee'::user_role,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    avatar VARCHAR(500),
    phone VARCHAR(50),
    status VARCHAR(50) DEFAULT 'Active',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);

-- Add foreign key for department head now that profiles exist
ALTER TABLE departments ADD CONSTRAINT fk_department_head FOREIGN KEY (head_id) REFERENCES employee_profiles(id) ON DELETE SET NULL;

-- 3. Asset Categories
CREATE TABLE asset_categories (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    warranty_duration_months INTEGER DEFAULT 12,
    custom_metadata_schema JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);

-- 4. Assets
CREATE TABLE assets (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    asset_tag VARCHAR(50) UNIQUE, -- Auto-generated AF-000001
    name VARCHAR(255) NOT NULL,
    serial_number VARCHAR(255) UNIQUE,
    category_id UUID REFERENCES asset_categories(id) ON DELETE RESTRICT,
    department_id UUID REFERENCES departments(id) ON DELETE SET NULL,
    current_holder_id UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    status asset_status DEFAULT 'Available'::asset_status,
    condition VARCHAR(100) DEFAULT 'New',
    purchase_date DATE,
    purchase_cost DECIMAL(12, 2),
    location VARCHAR(255),
    bookable BOOLEAN DEFAULT FALSE,
    warranty_expiry DATE,
    qr_code_url VARCHAR(500),
    metadata JSONB DEFAULT '{}'::jsonb,
    created_by UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_deleted BOOLEAN DEFAULT FALSE
);

-- 5. Asset Allocations & Transfers
CREATE TABLE asset_allocations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    allocated_by UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    allocation_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    expected_return_date TIMESTAMP WITH TIME ZONE,
    actual_return_date TIMESTAMP WITH TIME ZONE,
    condition_out VARCHAR(100),
    condition_in VARCHAR(100),
    status VARCHAR(50) DEFAULT 'Active', -- Active, Returned
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE transfer_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    from_employee_id UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    to_employee_id UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    requested_by UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    status VARCHAR(50) DEFAULT 'Pending', -- Pending, Approved, Rejected, Completed
    approved_by UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    notes TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Resource Bookings
CREATE TABLE resource_bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    employee_id UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    start_date TIMESTAMP WITH TIME ZONE NOT NULL,
    end_date TIMESTAMP WITH TIME ZONE NOT NULL,
    purpose TEXT,
    status booking_status DEFAULT 'Pending'::booking_status,
    approved_by UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. Maintenance
CREATE TABLE maintenance_requests (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    ticket_number VARCHAR(50) UNIQUE, -- Auto MNT-001
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    reported_by UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    assigned_to UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    priority VARCHAR(50) DEFAULT 'Medium',
    status maintenance_status DEFAULT 'Pending'::maintenance_status,
    progress INTEGER DEFAULT 0,
    cost DECIMAL(12, 2),
    resolved_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE maintenance_updates (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    request_id UUID NOT NULL REFERENCES maintenance_requests(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    update_text TEXT NOT NULL,
    status_changed_to maintenance_status,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 8. Audits
CREATE TABLE audit_cycles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title VARCHAR(255) NOT NULL,
    auditor_id UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    department_id UUID REFERENCES departments(id) ON DELETE CASCADE,
    scheduled_date DATE NOT NULL,
    completed_date DATE,
    status audit_status DEFAULT 'In Progress'::audit_status,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE audit_items (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    audit_id UUID NOT NULL REFERENCES audit_cycles(id) ON DELETE CASCADE,
    asset_id UUID NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    expected_location VARCHAR(255),
    actual_location VARCHAR(255),
    verified BOOLEAN,
    condition_noted VARCHAR(100),
    notes TEXT,
    scanned_at TIMESTAMP WITH TIME ZONE
);

-- 9. System Logs & Notifications
CREATE TABLE activity_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES employee_profiles(id) ON DELETE SET NULL,
    action VARCHAR(255) NOT NULL,
    entity_type VARCHAR(100) NOT NULL,
    entity_id UUID,
    details TEXT,
    status VARCHAR(50) DEFAULT 'success',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES employee_profiles(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    type notification_type DEFAULT 'info'::notification_type,
    is_read BOOLEAN DEFAULT FALSE,
    link_url VARCHAR(500),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ==========================================
-- INDEXES & FULL TEXT SEARCH
-- ==========================================

CREATE INDEX idx_assets_holder ON assets(current_holder_id);
CREATE INDEX idx_assets_dept ON assets(department_id);
CREATE INDEX idx_allocations_asset ON asset_allocations(asset_id);
CREATE INDEX idx_allocations_employee ON asset_allocations(employee_id);
CREATE INDEX idx_maintenance_asset ON maintenance_requests(asset_id);
CREATE INDEX idx_bookings_asset ON resource_bookings(asset_id);
CREATE INDEX idx_logs_entity ON activity_logs(entity_id);

-- Full Text Search on Assets
ALTER TABLE assets ADD COLUMN search_vector tsvector GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(name, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(asset_tag, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(serial_number, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(location, '')), 'C')
) STORED;
CREATE INDEX idx_assets_search ON assets USING GIN(search_vector);

-- ==========================================
-- STORAGE BUCKETS
-- ==========================================

INSERT INTO storage.buckets (id, name, public) VALUES ('assets', 'assets', true) ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('maintenance', 'maintenance', false) ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('audit', 'audit', false) ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true) ON CONFLICT DO NOTHING;
INSERT INTO storage.buckets (id, name, public) VALUES ('documents', 'documents', false) ON CONFLICT DO NOTHING;

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================

ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE employee_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE asset_allocations ENABLE ROW LEVEL SECURITY;
ALTER TABLE transfer_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE resource_bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE maintenance_updates ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_cycles ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- Helper function to get current user role
CREATE OR REPLACE FUNCTION get_user_role() RETURNS user_role AS $$
BEGIN
  RETURN (SELECT role FROM employee_profiles WHERE id = auth.uid());
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 1. Departments
CREATE POLICY "Anyone can view departments" ON departments FOR SELECT USING (true);
CREATE POLICY "Admins can manage departments" ON departments FOR ALL USING (get_user_role() = 'Admin');

-- 2. Employee Profiles
CREATE POLICY "Anyone can view profiles" ON employee_profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON employee_profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Admins can manage profiles" ON employee_profiles FOR ALL USING (get_user_role() = 'Admin');

-- 3. Categories
CREATE POLICY "Anyone can view categories" ON asset_categories FOR SELECT USING (true);
CREATE POLICY "Admins and Managers can manage categories" ON asset_categories FOR ALL USING (get_user_role() IN ('Admin', 'Asset Manager'));

-- 4. Assets
CREATE POLICY "Anyone can view assets" ON assets FOR SELECT USING (true);
CREATE POLICY "Managers and Admins can insert assets" ON assets FOR INSERT WITH CHECK (get_user_role() IN ('Admin', 'Asset Manager'));
CREATE POLICY "Managers and Admins can update assets" ON assets FOR UPDATE USING (get_user_role() IN ('Admin', 'Asset Manager'));
CREATE POLICY "Admins can delete assets" ON assets FOR DELETE USING (get_user_role() = 'Admin');

-- 5. Allocations & Transfers
CREATE POLICY "Anyone can view allocations" ON asset_allocations FOR SELECT USING (true);
CREATE POLICY "Managers and Admins manage allocations" ON asset_allocations FOR ALL USING (get_user_role() IN ('Admin', 'Asset Manager'));

CREATE POLICY "Anyone can view transfers" ON transfer_requests FOR SELECT USING (true);
CREATE POLICY "Users can insert transfers" ON transfer_requests FOR INSERT WITH CHECK (auth.uid() = requested_by);
CREATE POLICY "Users can update own transfers" ON transfer_requests FOR UPDATE USING (auth.uid() = requested_by OR get_user_role() IN ('Admin', 'Asset Manager'));

-- 6. Bookings
CREATE POLICY "Anyone can view bookings" ON resource_bookings FOR SELECT USING (true);
CREATE POLICY "Users can create bookings" ON resource_bookings FOR INSERT WITH CHECK (auth.uid() = employee_id);
CREATE POLICY "Users can update own bookings" ON resource_bookings FOR UPDATE USING (auth.uid() = employee_id OR get_user_role() IN ('Admin', 'Asset Manager'));

-- 7. Maintenance
CREATE POLICY "Anyone can view maintenance" ON maintenance_requests FOR SELECT USING (true);
CREATE POLICY "Users can create maintenance" ON maintenance_requests FOR INSERT WITH CHECK (auth.uid() = reported_by);
CREATE POLICY "Managers and Admins update maintenance" ON maintenance_requests FOR UPDATE USING (get_user_role() IN ('Admin', 'Asset Manager', 'Department Head') OR assigned_to = auth.uid());

CREATE POLICY "Anyone can view maintenance updates" ON maintenance_updates FOR SELECT USING (true);
CREATE POLICY "Users can create updates" ON maintenance_updates FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 8. Audits
CREATE POLICY "Anyone can view audits" ON audit_cycles FOR SELECT USING (true);
CREATE POLICY "Admins and Managers manage audits" ON audit_cycles FOR ALL USING (get_user_role() IN ('Admin', 'Asset Manager'));

CREATE POLICY "Anyone can view audit items" ON audit_items FOR SELECT USING (true);
CREATE POLICY "Admins, Managers, and assigned Auditors manage audit items" ON audit_items FOR ALL USING (
    get_user_role() IN ('Admin', 'Asset Manager') OR 
    EXISTS (SELECT 1 FROM audit_cycles WHERE id = audit_items.audit_id AND auditor_id = auth.uid())
);

-- 9. Logs & Notifications
CREATE POLICY "Users can view own notifications" ON notifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own notifications" ON notifications FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Admins can view all logs" ON activity_logs FOR SELECT USING (get_user_role() = 'Admin');
CREATE POLICY "Anyone can insert logs (via security definer functions)" ON activity_logs FOR INSERT WITH CHECK (true);

-- ==========================================
-- TRIGGERS & FUNCTIONS
-- ==========================================

-- Function: Auto-create employee profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user() 
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.employee_profiles (id, email, name, role)
  VALUES (new.id, new.email, coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)), 'Employee');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();

-- Function: Auto-generate Asset Tag
CREATE SEQUENCE IF NOT EXISTS asset_tag_seq START 1;
CREATE OR REPLACE FUNCTION public.generate_asset_tag()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.asset_tag IS NULL THEN
    NEW.asset_tag := 'AF-' || LPAD(nextval('asset_tag_seq')::text, 6, '0');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_asset_tag
  BEFORE INSERT ON assets
  FOR EACH ROW EXECUTE PROCEDURE public.generate_asset_tag();

-- Function: Auto-generate Maintenance Ticket
CREATE SEQUENCE IF NOT EXISTS mnt_ticket_seq START 1;
CREATE OR REPLACE FUNCTION public.generate_mnt_ticket()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.ticket_number IS NULL THEN
    NEW.ticket_number := 'MNT-' || LPAD(nextval('mnt_ticket_seq')::text, 4, '0');
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_generate_mnt_ticket
  BEFORE INSERT ON maintenance_requests
  FOR EACH ROW EXECUTE PROCEDURE public.generate_mnt_ticket();

-- Function: Auto updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON employee_profiles FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_allocations_updated_at BEFORE UPDATE ON asset_allocations FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_bookings_updated_at BEFORE UPDATE ON resource_bookings FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();
CREATE TRIGGER update_maintenance_updated_at BEFORE UPDATE ON maintenance_requests FOR EACH ROW EXECUTE PROCEDURE update_updated_at_column();

-- Function: Auto sync Asset Allocation Status
CREATE OR REPLACE FUNCTION public.sync_asset_allocation()
RETURNS TRIGGER AS $$
BEGIN
    IF NEW.status = 'Active' THEN
        UPDATE assets SET current_holder_id = NEW.employee_id, status = 'Allocated' WHERE id = NEW.asset_id;
    ELSIF NEW.status = 'Returned' THEN
        UPDATE assets SET current_holder_id = NULL, status = 'Available' WHERE id = NEW.asset_id;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_sync_asset_allocation
  AFTER INSERT OR UPDATE ON asset_allocations
  FOR EACH ROW EXECUTE PROCEDURE public.sync_asset_allocation();
