# КУЗОВ ПРО

    npm install
    npm run dev

## Что нужно добавить
1. **3D-модель** `public/models/nissan_skyline_gtr_r35.glb`: Nissan Skyline GT-R (R35, Black Snow, CC BY 4.0, уже в проекте) (лицензия на использование обязательна, например модель с Sketchfab с разрешённым коммерческим использованием). Оптимизируйте: `npx gltf-transform optimize in.glb public/models/nissan_skyline_gtr_r35.glb --compress draco --texture-compress webp`. Масштаб и высота подбираются в `src/lib/constants.ts` (MODEL_SCALE, MODEL_Y). Пока файла нет, на подиуме показывается заглушка.
2. **Фото**: мастерская, услуги, работы, `public/images/skyline-fallback.jpg` для устройств без WebGL. Пути указываются в `src/data/*.ts`.
3. Контакты: `src/data/contacts.ts`.
