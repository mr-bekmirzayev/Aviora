# AVIORA

AVIORA — Expo + React Native + TypeScript asosidagi mobil ilova.

## Talablar

- Node.js 20+
- npm
- Expo Go yoki development build

## Ishga tushirish

```bash
npm install
npm start
```

Terminalda chiqqan variantlardan birini tanlang:

- `a` — Android emulyatori
- `i` — iOS simulyatori (macOS)
- `w` — web brauzer

Alohida platforma uchun:

```bash
npm run android
npm run ios
npm run web
```

## Tekshiruv

```bash
npm run typecheck
npm run lint
npx expo-doctor
```

## Loyiha tuzilishi

```text
src/
  app/
    _layout.tsx   # Root navigatsiya (Stack)
    index.tsx     # Bosh sahifa
assets/
  images/         # Ilova ikonkasi, splash va favicon
  expo.icon/      # iOS ikonkasi (Icon Composer)
app.json          # Expo konfiguratsiyasi
tsconfig.json     # TypeScript konfiguratsiyasi
```

Keyingi ekranlar `src/app/` ichiga fayl qo'shish orqali yaratiladi.
Komponentlar, hooklar va yordamchi funksiyalar `src/app/` tashqarisida saqlanadi.

## Eslatma

`node_modules/`, `package-lock.json` va `assets/` papkasi o'chirilmaydi.
Konfiguratsiya o'zgarishlari `app.json` orqali amalga oshiriladi — `ios/` va
`android/` papkalari qo'lda yaratilmaydi.
