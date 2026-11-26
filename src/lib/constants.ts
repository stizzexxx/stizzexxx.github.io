const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const MODEL_URL = `${BASE_PATH}/models/nissan_skyline_gtr_r35.glb`;
export const MODEL_LENGTH = 4.6; // модель автоматически масштабируется до этой длины
export const MODEL_Y = 0.02;
export const SPIN_SECONDS = 30; // полный оборот
export const NAV = [{ href: '#about', label: 'О НАС' }, { href: '#services', label: 'УСЛУГИ' }, { href: '#work', label: 'РАБОТЫ' }, { href: '#contact', label: 'КОНТАКТЫ' }];
