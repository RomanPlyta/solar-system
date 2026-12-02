# Сонячна система

Сторінка із сонячною системою: планети розташовані на орбітах відповідно до даних
[FreeHoroscopeAPI](https://freehoroscopeapi.com/explorer?endpoint=planetary-positions),
їх можна перетягувати вздовж орбіт (Drag & Drop), а кнопка «Оновити дані» завантажує
актуальні положення.

## Стек

- **Веб:** Next.js (TypeScript), Tailwind CSS, Redux Toolkit
- **Мобільний:** React Native, Expo, NativeWind
- **Монорепозиторій:** npm workspaces, Turborepo, GitHub Actions

## Структура

```
apps/
  web/                         Next.js
    public/images/planets/     зображення планет і Сонця
    public/images/background/  фонове зображення
    src/config/images.ts       підключення зображень
  mobile/                      Expo
    assets/images/planets/     зображення планет і Сонця
    assets/images/background/  фонове зображення
    src/config/images.ts       підключення зображень
packages/
  api/      запит до API та типи даних
  store/    Redux Toolkit store, slice, селектори, обчислення положення планет на орбітах
  ui/       дизайн-токени та спільний Tailwind/NativeWind preset, тексти інтерфейсу
  config/   спільні налаштування TypeScript, ESLint і Prettier
```

## Встановлення

```bash
npm install
```

## Запуск

Вебзастосунок (http://localhost:3000):

```bash
npm run dev:web
```

Мобільний застосунок (відскануйте QR-код у Expo Go):

```bash
npm run dev:mobile
```

## Команди

| Команда             | Опис                                 |
| ------------------- | ------------------------------------ |
| `npm run build`     | збірка всіх застосунків              |
| `npm run lint`      | ESLint у всьому репозиторії          |
| `npm run typecheck` | перевірка типів у всьому репозиторії |
| `npm run check`     | lint + typecheck                     |
| `npm run format`    | форматування Prettier                |

## Як розташовуються планети

API повертає екліптичну довготу кожного тіла (запит з `zodiac=tropical`). Кут планети на
орбіті дорівнює її довготі: 0° — ліворуч, далі проти годинникової стрілки. Земля
обчислюється як довгота Сонця + 180°. Відстані між орбітами умовні.

## Як додати зображення

Веб — покладіть файл у `apps/web/public/images/planets/` і вкажіть шлях у
`apps/web/src/config/images.ts`:

```ts
export const planetImages: Partial<Record<BodyId, string>> = {
  earth: '/images/planets/earth.png',
};

export const sunImage: string | null = '/images/planets/sun.png';

export const backgroundImage: string | null = '/images/background/space.jpg';
```

Мобільний — покладіть файл у `apps/mobile/assets/images/planets/` і підключіть у
`apps/mobile/src/config/images.ts`:

```ts
export const planetImages: Partial<Record<BodyId, ImageSourcePropType>> = {
  earth: require('../../assets/images/planets/earth.png'),
};
```

Поки зображення не вказане, замість нього показується коло кольору з дизайн-токенів
(`packages/ui/src/tokens.ts`).
