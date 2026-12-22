export const CV_URL = `${import.meta.env.BASE_URL}cv/Dr-M-Maharaja-CV.pdf`
export const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID
/* A hosted preview blocks downloads, so it opens the CV page instead. */
export const PREVIEW = import.meta.env.VITE_PREVIEW === '1'
/* Without WebGL, sections use their flat layouts instead of 3D scenes. */
export const WEBGL = (() => { try { return !!document.createElement('canvas').getContext('webgl2') } catch { return false } })()
