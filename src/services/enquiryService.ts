export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  serviceRequired: string;
  projectType: 'commercial' | 'industrial' | 'residential' | 'other';
  message: string;
}

export interface SubmissionResult {
  success: boolean;
  message: string;
}

export const enquiryService = {
  async submitEnquiry(data: ContactFormData): Promise<SubmissionResult> {
    // Client-side validated static lead handler
    // In production, this can hook to standard serverless form endpoints (Formspree, Web3Forms, etc.)
    await new Promise(resolve => setTimeout(resolve, 600));

    if (!data.fullName || !data.email || !data.phone) {
      return {
        success: false,
        message: 'Please complete all required fields.',
      };
    }

    return {
      success: true,
      message:
        'Thank you! Your inquiry has been received. Our HVAC engineering consultant will contact you within 24 hours.',
    };
  },
};
