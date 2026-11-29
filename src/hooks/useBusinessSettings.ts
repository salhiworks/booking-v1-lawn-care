import { useEffect, useState } from 'react'
import { isMissingTableError, supabase } from '../lib/supabase'
import type { BusinessSettings } from '../types/database'
import { DEFAULT_TIME_ZONE } from '../utils/businessTime'

const FALLBACK: BusinessSettings = {
  id: 'fallback',
  business_name: 'Verdant Lawn Care',
  business_email: 'hello@verdantlawn.co',
  business_phone: '(555) 014-2090',
  business_address: '120 Greenfield Lane, Suite 4 · Cedar Hills',
  slot_interval_minutes: 30,
  booking_notice_hours: 4,
  // No settings row: the database also uses the default time zone.
  time_zone: DEFAULT_TIME_ZONE,
  created_at: new Date().toISOString(),
}

export function useBusinessSettings() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  // The settings table doesn't exist: a fresh database without the setup SQL.
  const [missingTable, setMissingTable] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      setFailed(false)
      setMissingTable(false)
      const { data, error } = await supabase
        .from('business_settings')
        .select('*')
        .order('created_at', { ascending: true })
        .limit(1)
        .maybeSingle()
      if (cancelled) return
      // A failed load is not "no settings": booking shows a retry message.
      if (error) setFailed(true)
      if (isMissingTableError(error)) setMissingTable(true)
      if (error || !data) {
        setSettings(FALLBACK)
      } else {
        setSettings(data as BusinessSettings)
      }
      setLoading(false)
    })().catch(() => {
      if (!cancelled) {
        setFailed(true)
        setLoading(false)
      }
    })
    return () => {
      cancelled = true
    }
  }, [attempt])

  const reload = () => setAttempt((n) => n + 1)

  return { settings: settings ?? FALLBACK, loading, failed, missingTable, reload }
}
