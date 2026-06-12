import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://gejgwkxusutjfmwwegrj.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImE4YmE4ZDY2LTM0NjEtNDhiMi04MmY5LTcxOTIzMmUwYjg3NiJ9.eyJwcm9qZWN0SWQiOiJnZWpnd2t4dXN1dGpmbXd3ZWdyaiIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzgxMjk3NjgxLCJleHAiOjIwOTY2NTc2ODEsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.t1lS-O2gpPiKczHJztVMdi-Cn9Sn67UGNutZH89KY-U';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };