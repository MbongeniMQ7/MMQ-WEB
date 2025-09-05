-- Create contact_submissions table
CREATE TABLE IF NOT EXISTS contact_submissions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    
    -- Contact Information
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    
    -- Inquiry Details
    inquiry_type TEXT NOT NULL CHECK (inquiry_type IN ('acquire-service', 'join-team')),
    subject TEXT,
    message TEXT NOT NULL,
    
    -- CV Upload (for join-team inquiries)
    cv_file_name TEXT,
    cv_file_url TEXT,
    
    -- Appointment Details (for acquire-service inquiries)
    appointment_date DATE,
    appointment_time TIME,
    appointment_type TEXT CHECK (appointment_type IN ('video', 'phone', 'in-person')),
    appointment_notes TEXT,
    
    -- Status Tracking
    status TEXT DEFAULT 'new' CHECK (status IN ('new', 'in-progress', 'contacted', 'closed'))
);

-- Create updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = timezone('utc'::text, now());
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_contact_submissions_updated_at
    BEFORE UPDATE ON contact_submissions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_inquiry_type ON contact_submissions(inquiry_type);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_email ON contact_submissions(email);

-- Create storage bucket for CV files
INSERT INTO storage.buckets (id, name, public)
VALUES ('contact-files', 'contact-files', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy for CV uploads
CREATE POLICY "Allow public uploads" ON storage.objects
FOR INSERT TO anon
WITH CHECK (bucket_id = 'contact-files');

CREATE POLICY "Allow public downloads" ON storage.objects
FOR SELECT TO anon
USING (bucket_id = 'contact-files');

-- Row Level Security (RLS) policies
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

-- Allow anonymous users to insert contact submissions
CREATE POLICY "Allow anonymous submissions" ON contact_submissions
FOR INSERT TO anon
WITH CHECK (true);

-- Allow authenticated users to view all submissions (for admin dashboard)
CREATE POLICY "Allow authenticated view" ON contact_submissions
FOR SELECT TO authenticated
USING (true);

-- Allow authenticated users to update submissions (for admin management)
CREATE POLICY "Allow authenticated updates" ON contact_submissions
FOR UPDATE TO authenticated
USING (true);

-- Create a view for dashboard analytics (optional)
CREATE OR REPLACE VIEW contact_submissions_analytics AS
SELECT
    DATE_TRUNC('day', created_at) as submission_date,
    inquiry_type,
    status,
    COUNT(*) as count
FROM contact_submissions
GROUP BY DATE_TRUNC('day', created_at), inquiry_type, status
ORDER BY submission_date DESC;
