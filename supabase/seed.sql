-- ==========================================
-- ASSETFLOW SEED DATA
-- ==========================================

-- 1. Departments
INSERT INTO departments (id, name, status)
VALUES 
    ('d1000000-0000-0000-0000-000000000001', 'Engineering', 'Active'),
    ('d2000000-0000-0000-0000-000000000002', 'Design', 'Active'),
    ('d3000000-0000-0000-0000-000000000003', 'Operations', 'Active'),
    ('d4000000-0000-0000-0000-000000000004', 'Sales & Marketing', 'Active'),
    ('d5000000-0000-0000-0000-000000000005', 'Human Resources', 'Active')
ON CONFLICT (id) DO NOTHING;

-- 2. Asset Categories
INSERT INTO asset_categories (id, name, description, warranty_duration_months)
VALUES
    ('c1000000-0000-0000-0000-000000000001', 'Laptops', 'High-performance computing devices for employees.', 36),
    ('c2000000-0000-0000-0000-000000000002', 'Monitors', 'Display screens for workstations.', 24),
    ('c3000000-0000-0000-0000-000000000003', 'Mobile Devices', 'Smartphones and tablets for mobile work.', 12),
    ('c4000000-0000-0000-0000-000000000004', 'Furniture', 'Desks, ergonomic chairs, and office setup.', 60),
    ('c5000000-0000-0000-0000-000000000005', 'Vehicles', 'Company cars and transport.', 120),
    ('c6000000-0000-0000-0000-000000000006', 'Networking', 'Routers, switches, and server racks.', 36)
ON CONFLICT (id) DO NOTHING;

-- Settings (Single row for app settings)
CREATE TABLE IF NOT EXISTS app_settings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    company_name VARCHAR(255) DEFAULT 'AssetFlow Corp',
    support_email VARCHAR(255) DEFAULT 'support@assetflow.com',
    maintenance_mode BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

INSERT INTO app_settings (id, company_name) VALUES ('s1000000-0000-0000-0000-000000000001', 'AssetFlow Enterprise') ON CONFLICT DO NOTHING;
