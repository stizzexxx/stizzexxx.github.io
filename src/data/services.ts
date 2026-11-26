import type { Service } from '@/types';
export const services: Service[] = [
  { id: 'body', num: '01', title: 'КУЗОВНОЙ РЕМОНТ', text: 'Вмятины, бамперы, арки, пороги. Сварка и восстановление геометрии после ДТП.', span: 'md:col-span-7' },
  { id: 'paint', num: '02', title: 'ПОКРАСКА', text: 'Точно в цвет. Локально или целиком.', span: 'md:col-span-5 md:mt-16' },
  { id: 'polish', num: '03', title: 'ПОЛИРОВКА', text: 'Убираем царапины, возвращаем блеск и защиту.', span: 'md:col-span-5' },
  { id: 'detailing', num: '04', title: 'ДЕТЕЙЛИНГ', text: 'Антикоррозийная обработка, защита и уход за кузовом.', span: 'md:col-span-7 md:-mt-10' },
  { id: 'restore', num: '05', title: 'ВОССТАНОВЛЕНИЕ АВТОМОБИЛЕЙ', text: 'Возвращаем автомобиль в строй после аварии: кузов, покраска, обслуживание.', span: 'md:col-span-12' },
];
