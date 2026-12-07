// ضع هنا بيانات مشروع Supabase بتاعك (Project Settings → API).
// Put your Supabase project details here (Project Settings → API).
// The anon key is meant to be public: the database rules in supabase/schema.sql protect the data.
window.CRM_CONFIG = {
  SUPABASE_URL: "https://dwdbmbcifpnwjgahjmgi.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR3ZGJtYmNpZnBud2pnYWhqbWdpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY2NTI1OTgsImV4cCI6MjExMjIyODU5OH0.V1QkGWCl_xlFcSkhlNgNWQqJkgfcXeN0d-1zLPJxjnA",
  // Accounts sign in with phone + password. Supabase needs an e-mail behind each account,
  // so the app builds one from the phone number with this domain. No e-mail is ever sent
  // (e-mail confirmation is switched off — see README). Leave as is, or use a domain you own.
  LOGIN_EMAIL_DOMAIN: "staff.sweets-crm.app"
};
