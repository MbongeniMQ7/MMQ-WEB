import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface ContactSubmission {
  id?: string
  created_at?: string
  full_name: string
  email: string
  inquiry_type: 'acquire-service' | 'join-team'
  subject?: string
  message: string
  phone?: string
  cv_file_name?: string
  cv_file_url?: string
  appointment_date?: string
  appointment_time?: string
  appointment_type?: 'video' | 'phone' | 'in-person'
  appointment_notes?: string
  status?: 'new' | 'in-progress' | 'contacted' | 'closed'
}

// Contact form submission function
export const submitContactForm = async (data: ContactSubmission) => {
  try {
    const { data: result, error } = await supabase
      .from('contact_submissions')
      .insert([{
        full_name: data.full_name,
        email: data.email,
        inquiry_type: data.inquiry_type,
        subject: data.subject,
        message: data.message,
        phone: data.phone,
        cv_file_name: data.cv_file_name,
        cv_file_url: data.cv_file_url,
        appointment_date: data.appointment_date,
        appointment_time: data.appointment_time,
        appointment_type: data.appointment_type,
        appointment_notes: data.appointment_notes,
        status: 'new'
      }])
      .select()

    if (error) {
      console.error('Error submitting contact form:', error)
      throw error
    }

    return result
  } catch (error) {
    console.error('Error in submitContactForm:', error)
    throw error
  }
}

// CV file upload function
export const uploadCV = async (file: File, submissionId: string) => {
  try {
    const fileExt = file.name.split('.').pop()
    const fileName = `${submissionId}-cv.${fileExt}`
    const filePath = `cvs/${fileName}`

    const { data, error } = await supabase.storage
      .from('contact-files')
      .upload(filePath, file)

    if (error) {
      console.error('Error uploading CV:', error)
      throw error
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('contact-files')
      .getPublicUrl(filePath)

    return {
      fileName,
      filePath,
      publicUrl
    }
  } catch (error) {
    console.error('Error in uploadCV:', error)
    throw error
  }
}
