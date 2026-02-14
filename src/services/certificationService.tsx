import { supabase } from '../lib/supabase';
// Certification type is defined inline to avoid missing module error
type Certification = {
  id: string | number;
  certificate_number: string;
  // Add other fields as needed based on your Supabase RPC response
  [key: string]: any;
};

export const certificationService = {
  // Get single certification by id (public verification)
  async getCertificationById(certId: string | number): Promise<Certification | null> {
    if (!supabase) {
      throw new Error('SUPABASE_NOT_CONFIGURED')
    }

    const { data, error } = await supabase.rpc('get_certification_by_number', {
      p_certificate_number: String(certId)
    });

    if (error) {
      throw error
    }

    return data as Certification | null;
  },
};
