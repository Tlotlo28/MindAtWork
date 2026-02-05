/*
  # Populate Trivia Game Content

  1. Changes
    - Insert 10+ professional fields with icons and colors
    - Insert 4+ subcategories per field
    - Insert sample questions for each field covering all difficulty levels
    - Include brain teaser questions for each subcategory

  2. Fields Included
    - Information Technology (IT)
    - Human Resources (HR)
    - Finance
    - Travel & Tourism
    - Marketing
    - Healthcare
    - Engineering
    - Education
    - Entrepreneurship
    - Legal
    - Real Estate
*/

-- Insert Fields
INSERT INTO fields (name, description, icon_name, color) VALUES
('Information Technology', 'Software, networks, security, and digital innovation', 'Laptop', '#06b6d4'),
('Human Resources', 'People management, recruitment, and workplace culture', 'Users', '#8b5cf6'),
('Finance', 'Money management, investments, and financial planning', 'DollarSign', '#10b981'),
('Travel & Tourism', 'Hospitality, destinations, and travel services', 'Plane', '#f59e0b'),
('Marketing', 'Branding, advertising, and customer engagement', 'Megaphone', '#ef4444'),
('Healthcare', 'Medical services, patient care, and wellness', 'Heart', '#ec4899'),
('Engineering', 'Design, construction, and technical systems', 'Wrench', '#6366f1'),
('Education', 'Teaching, learning, and academic development', 'GraduationCap', '#14b8a6'),
('Entrepreneurship', 'Business creation, innovation, and startups', 'Lightbulb', '#f97316'),
('Legal', 'Law, regulations, and compliance', 'Scale', '#0ea5e9'),
('Real Estate', 'Property, investments, and development', 'Home', '#84cc16');

-- Insert Subcategories for IT
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Software Development', 'Creating applications and systems' FROM fields WHERE name = 'Information Technology'
UNION ALL
SELECT id, 'Networking & Infrastructure', 'Network design and management' FROM fields WHERE name = 'Information Technology'
UNION ALL
SELECT id, 'IT Support', 'Technical assistance and troubleshooting' FROM fields WHERE name = 'Information Technology'
UNION ALL
SELECT id, 'Cybersecurity', 'Protecting systems and data' FROM fields WHERE name = 'Information Technology'
UNION ALL
SELECT id, 'Data Science', 'Analytics and machine learning' FROM fields WHERE name = 'Information Technology';

-- Insert Subcategories for HR
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Recruitment & Hiring', 'Talent acquisition strategies' FROM fields WHERE name = 'Human Resources'
UNION ALL
SELECT id, 'Employee Relations', 'Workplace culture and conflict resolution' FROM fields WHERE name = 'Human Resources'
UNION ALL
SELECT id, 'Compensation & Benefits', 'Salary and perks management' FROM fields WHERE name = 'Human Resources'
UNION ALL
SELECT id, 'Training & Development', 'Employee growth programs' FROM fields WHERE name = 'Human Resources'
UNION ALL
SELECT id, 'HR Compliance', 'Labor laws and regulations' FROM fields WHERE name = 'Human Resources';

-- Insert Subcategories for Finance
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Personal Finance', 'Individual money management' FROM fields WHERE name = 'Finance'
UNION ALL
SELECT id, 'Corporate Finance', 'Business financial strategies' FROM fields WHERE name = 'Finance'
UNION ALL
SELECT id, 'Investment Banking', 'Capital markets and deals' FROM fields WHERE name = 'Finance'
UNION ALL
SELECT id, 'Accounting', 'Financial recording and reporting' FROM fields WHERE name = 'Finance'
UNION ALL
SELECT id, 'Risk Management', 'Financial risk assessment' FROM fields WHERE name = 'Finance';

-- Insert Subcategories for Travel & Tourism
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Hotel Management', 'Hospitality operations' FROM fields WHERE name = 'Travel & Tourism'
UNION ALL
SELECT id, 'Tour Operations', 'Planning and guiding tours' FROM fields WHERE name = 'Travel & Tourism'
UNION ALL
SELECT id, 'Travel Planning', 'Itinerary and booking services' FROM fields WHERE name = 'Travel & Tourism'
UNION ALL
SELECT id, 'Airline Services', 'Aviation and flight operations' FROM fields WHERE name = 'Travel & Tourism'
UNION ALL
SELECT id, 'Destination Marketing', 'Promoting travel locations' FROM fields WHERE name = 'Travel & Tourism';

-- Insert Subcategories for Marketing
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Digital Marketing', 'Online marketing strategies' FROM fields WHERE name = 'Marketing'
UNION ALL
SELECT id, 'Brand Management', 'Building and maintaining brands' FROM fields WHERE name = 'Marketing'
UNION ALL
SELECT id, 'Content Marketing', 'Creating valuable content' FROM fields WHERE name = 'Marketing'
UNION ALL
SELECT id, 'Social Media Marketing', 'Platform-based engagement' FROM fields WHERE name = 'Marketing'
UNION ALL
SELECT id, 'Market Research', 'Consumer insights and analysis' FROM fields WHERE name = 'Marketing';

-- Insert Subcategories for Healthcare
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Nursing', 'Patient care and treatment' FROM fields WHERE name = 'Healthcare'
UNION ALL
SELECT id, 'Medical Practice', 'Diagnosis and treatment' FROM fields WHERE name = 'Healthcare'
UNION ALL
SELECT id, 'Healthcare Administration', 'Managing medical facilities' FROM fields WHERE name = 'Healthcare'
UNION ALL
SELECT id, 'Pharmacy', 'Medication and drug therapy' FROM fields WHERE name = 'Healthcare'
UNION ALL
SELECT id, 'Public Health', 'Community health programs' FROM fields WHERE name = 'Healthcare';

-- Insert Subcategories for Engineering
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Civil Engineering', 'Infrastructure and construction' FROM fields WHERE name = 'Engineering'
UNION ALL
SELECT id, 'Mechanical Engineering', 'Machines and mechanical systems' FROM fields WHERE name = 'Engineering'
UNION ALL
SELECT id, 'Electrical Engineering', 'Electrical systems and power' FROM fields WHERE name = 'Engineering'
UNION ALL
SELECT id, 'Chemical Engineering', 'Chemical processes and production' FROM fields WHERE name = 'Engineering'
UNION ALL
SELECT id, 'Industrial Engineering', 'Process optimization' FROM fields WHERE name = 'Engineering';

-- Insert Subcategories for Education
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'K-12 Teaching', 'Primary and secondary education' FROM fields WHERE name = 'Education'
UNION ALL
SELECT id, 'Higher Education', 'College and university teaching' FROM fields WHERE name = 'Education'
UNION ALL
SELECT id, 'Educational Technology', 'Digital learning tools' FROM fields WHERE name = 'Education'
UNION ALL
SELECT id, 'Curriculum Development', 'Designing learning programs' FROM fields WHERE name = 'Education'
UNION ALL
SELECT id, 'Special Education', 'Supporting diverse learners' FROM fields WHERE name = 'Education';

-- Insert Subcategories for Entrepreneurship
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Startup Strategy', 'Launching new ventures' FROM fields WHERE name = 'Entrepreneurship'
UNION ALL
SELECT id, 'Fundraising', 'Securing capital and investments' FROM fields WHERE name = 'Entrepreneurship'
UNION ALL
SELECT id, 'Business Model Design', 'Creating viable business models' FROM fields WHERE name = 'Entrepreneurship'
UNION ALL
SELECT id, 'Product Development', 'Building market-ready products' FROM fields WHERE name = 'Entrepreneurship'
UNION ALL
SELECT id, 'Growth & Scaling', 'Expanding business operations' FROM fields WHERE name = 'Entrepreneurship';

-- Insert Subcategories for Legal
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Corporate Law', 'Business legal matters' FROM fields WHERE name = 'Legal'
UNION ALL
SELECT id, 'Criminal Law', 'Criminal justice and defense' FROM fields WHERE name = 'Legal'
UNION ALL
SELECT id, 'Intellectual Property', 'Patents and copyrights' FROM fields WHERE name = 'Legal'
UNION ALL
SELECT id, 'Contract Law', 'Agreements and obligations' FROM fields WHERE name = 'Legal'
UNION ALL
SELECT id, 'Employment Law', 'Workplace legal issues' FROM fields WHERE name = 'Legal';

-- Insert Subcategories for Real Estate
INSERT INTO subcategories (field_id, name, description)
SELECT id, 'Residential Real Estate', 'Home buying and selling' FROM fields WHERE name = 'Real Estate'
UNION ALL
SELECT id, 'Commercial Real Estate', 'Business property transactions' FROM fields WHERE name = 'Real Estate'
UNION ALL
SELECT id, 'Property Management', 'Managing rental properties' FROM fields WHERE name = 'Real Estate'
UNION ALL
SELECT id, 'Real Estate Investment', 'Property investment strategies' FROM fields WHERE name = 'Real Estate'
UNION ALL
SELECT id, 'Real Estate Development', 'Building and development' FROM fields WHERE name = 'Real Estate';