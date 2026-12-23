#!/usr/bin/env node

const PROJECT_REF = 'glkolpuocczxxfwjiqag'
const API_BASE = `https://api.supabase.com/v1/projects/${PROJECT_REF}/config/auth`
const NETLIFY_URL = 'https://rudhi-blood.netlify.app'
const VERCEL_URL = 'https://rudhi.vercel.app'

async function main() {
  const token = process.env.SUPABASE_ACCESS_TOKEN
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS

  if (!token || !smtpUser || !smtpPass) {
    console.error('ERROR: Set SUPABASE_ACCESS_TOKEN, SMTP_USER and SMTP_PASS environment variables.')
    process.exit(1)
  }

  const payload = {
    site_url: NETLIFY_URL,
    uri_allow_list: [
      NETLIFY_URL,
      `${NETLIFY_URL}/**`,
      VERCEL_URL,
      `${VERCEL_URL}/**`,
      'http://localhost:5173',
      'http://localhost:3000',
    ].join(','),
    hook_send_email_enabled: false,
    smtp_host: 'smtp.gmail.com',
    smtp_port: '587',
    smtp_user: smtpUser,
    smtp_pass: smtpPass,
    smtp_sender_name: 'Rudhi',
    smtp_admin_email: smtpUser,
    rate_limit_email_sent: 30,
  }

  const res = await fetch(API_BASE, {
    method: 'PATCH',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  })

  if (!res.ok) {
    console.error(`FAILED (${res.status}):`, await res.text())
    process.exit(1)
  }

  const config = await res.json()
  console.log('Supabase auth config updated:')
  console.log('  site_url:', config.site_url)
  console.log('  uri_allow_list:', config.uri_allow_list)
  console.log('  hook_send_email_enabled:', config.hook_send_email_enabled)
  console.log('  smtp_host:', config.smtp_host)
  console.log('  smtp_user:', config.smtp_user)
  console.log('  smtp_pass_set:', Boolean(config.smtp_pass))
  console.log('  rate_limit_email_sent:', config.rate_limit_email_sent)
}

main()
