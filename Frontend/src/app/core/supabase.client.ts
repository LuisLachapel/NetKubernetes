import { createClient } from '@supabase/supabase-js';
import { environment } from '../../environments/environment';
import { config } from 'rxjs';

export const supabase = createClient(
  environment.supabase.config.url,
  environment.supabase.config.key,
  {
    auth: {
      persistSession: false,   
      autoRefreshToken: false,
      detectSessionInUrl: false
    }
  }
);