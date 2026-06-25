const STORAGE_KEYS = {
  HEALTH_PROFILE: 'medisense_health_profile',
  MEDICATIONS: 'medisense_medications',
  SYMPTOM_HISTORY: 'medisense_symptom_history',
  REPORT_HISTORY: 'medisense_report_history',
};

export function getHealthProfile() {
  if (typeof window === 'undefined') return null;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.HEALTH_PROFILE);
    return data ? JSON.parse(data) : null;
  } catch { return null; }
}

export function saveHealthProfile(profile) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.HEALTH_PROFILE, JSON.stringify({ ...profile, updatedAt: new Date().toISOString() }));
}

export function getMedications() {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MEDICATIONS);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function saveMedications(meds) {
  if (typeof window === 'undefined') return;
  localStorage.setItem(STORAGE_KEYS.MEDICATIONS, JSON.stringify(meds));
}

export function addSymptomCheck(entry) {
  if (typeof window === 'undefined') return;
  const history = getSymptomHistory();
  history.unshift({ ...entry, date: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEYS.SYMPTOM_HISTORY, JSON.stringify(history.slice(0, 10)));
}

export function getSymptomHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SYMPTOM_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}

export function addReportDecoded(entry) {
  if (typeof window === 'undefined') return;
  const history = getReportHistory();
  history.unshift({ ...entry, date: new Date().toISOString() });
  localStorage.setItem(STORAGE_KEYS.REPORT_HISTORY, JSON.stringify(history.slice(0, 5)));
}

export function getReportHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.REPORT_HISTORY);
    return data ? JSON.parse(data) : [];
  } catch { return []; }
}
