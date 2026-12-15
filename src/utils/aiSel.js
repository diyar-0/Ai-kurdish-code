const K = 'akc-ai-sel';
const DEF = { provider: 'auto', model: 'fast' };
export const loadSel = () => {
  try {
    const v = { ...DEF, ...JSON.parse(localStorage.getItem(K)) };
    return { provider: v.provider, model: v.model === 'smart' ? 'smart' : 'fast' };
  } catch { return DEF; }
};
export const saveSel = (s) => { try { localStorage.setItem(K, JSON.stringify(s)); } catch { /* هیچ */ } };
