# MMQ Tech Vision - Supabase Integration Setup

This document provides step-by-step instructions for setting up Supabase database integration to save contact form submissions.

## 🚀 Quick Setup

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Click "Start your project"
3. Sign up/in with GitHub or email
4. Click "New Project"
5. Choose organization and enter project details:
   - **Name**: `mmq-tech-vision`
   - **Database Password**: Create a strong password
   - **Region**: Choose closest to your location
6. Click "Create new project"

### 2. Get Project Credentials
1. Go to Project Settings → API
2. Copy your:
   - **Project URL** (e.g., `https://xyzcompany.supabase.co`)
   - **Anon public key** (starts with `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...`)

### 3. Configure Environment Variables
1. Open the `.env` file in your project root
2. Replace the empty values:
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Set Up Database Schema
1. In Supabase Dashboard, go to SQL Editor
2. Copy the contents of `database/schema.sql`
3. Paste and run the SQL to create tables and policies

### 5. Test the Integration
1. Restart your development server: `npm run dev`
2. Fill out the contact form on your website
3. Check Supabase → Table Editor → `contact_submissions` to see the data

## 📊 Database Structure

### Tables Created:
- **`contact_submissions`**: Stores all form submissions
- **`contact_submissions_analytics`**: View for dashboard analytics

### Storage:
- **`contact-files`** bucket: Stores uploaded CV files

## 🔐 Security Features

- **Row Level Security (RLS)**: Enabled on all tables
- **Anonymous submissions**: Users can submit forms without accounts
- **Secure file uploads**: CV files stored with UUID-based naming
- **Input validation**: All fields validated on both client and server

## 📋 Form Features

### Data Captured:
- **Basic Info**: Name, email, phone, inquiry type
- **Message Details**: Subject, message content
- **Team Applications**: CV file upload (PDF only)
- **Service Inquiries**: Appointment scheduling details
- **Status Tracking**: Automatic status management

### File Uploads:
- **Supported Format**: PDF only
- **Max Size**: 10MB
- **Storage**: Secure Supabase storage bucket
- **Naming**: UUID-based for security

## 🛠️ Development

### Environment Variables:
```env
VITE_SUPABASE_URL=your_project_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### Key Files:
- `src/lib/supabase.ts`: Database configuration and functions
- `src/components/Contact.tsx`: Form component with integration
- `database/schema.sql`: Database schema and policies

### Testing Locally:
1. Ensure `.env` is configured
2. Run `npm run dev`
3. Test form submissions
4. Verify data in Supabase dashboard

## 📈 Monitoring

### View Submissions:
1. Supabase Dashboard → Table Editor
2. Select `contact_submissions` table
3. View all form submissions with filters

### Analytics:
- Use the `contact_submissions_analytics` view
- Track submissions by date, type, and status
- Monitor conversion rates

## 🔧 Customization

### Adding Fields:
1. Update the database schema
2. Modify the `ContactSubmission` interface in `supabase.ts`
3. Add form fields in `Contact.tsx`
4. Update the submission function

### Email Notifications:
Consider adding:
- Supabase Edge Functions for email sending
- Webhook integrations
- Third-party email services (SendGrid, etc.)

## 🚨 Troubleshooting

### Common Issues:

1. **Environment Variables Not Loading**
   - Ensure `.env` file is in project root
   - Restart development server
   - Check variable names start with `VITE_`

2. **Database Connection Errors**
   - Verify Supabase URL and key
   - Check project is not paused
   - Ensure RLS policies are correctly set

3. **File Upload Failures**
   - Verify storage bucket exists
   - Check file size and format
   - Ensure storage policies allow uploads

4. **Form Submission Errors**
   - Check browser console for errors
   - Verify all required fields are filled
   - Test database connection

### Support:
- Supabase Documentation: [docs.supabase.com](https://docs.supabase.com)
- Community: [github.com/supabase/supabase/discussions](https://github.com/supabase/supabase/discussions)

## 🎯 Next Steps

Consider implementing:
- Admin dashboard for managing submissions
- Email notifications for new submissions
- Advanced analytics and reporting
- Automated response workflows
- Integration with CRM systems

---

**Happy coding! 🚀**
