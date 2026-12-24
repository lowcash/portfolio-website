export const THEME_STORAGE_KEY = 'theme'

/** Runs in <head> before first paint, so a remembered choice never flashes the system theme first. */
export const THEME_INIT_SCRIPT = `try{var t=localStorage.getItem('${THEME_STORAGE_KEY}');if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}`
