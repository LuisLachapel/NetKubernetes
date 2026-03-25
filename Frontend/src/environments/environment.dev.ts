import { supabase } from "@app/core/supabase.client";

export const environment = {
  production: false,
  name: 'dev',
  supabase: {
    config: {
      url: 'https://axczwludzlmrmcsdfkey.supabase.co',
      key: 'sb_publishable_4VVMcNNmCNg0mTJl9NSTpA_S_gtQGvV'
    }
  },
  url: 'http://localhost:5000/'
};