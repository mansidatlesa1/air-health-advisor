
-- Add exposure_hours column to analysis_reports
ALTER TABLE public.analysis_reports ADD COLUMN IF NOT EXISTS exposure_hours numeric DEFAULT NULL;

-- Add exposure_hours to profiles for default value
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS exposure_hours numeric DEFAULT 2;
