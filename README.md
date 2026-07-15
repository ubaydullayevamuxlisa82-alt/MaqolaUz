# MaqolaUz

Vue 3 + Vite asosida qurilgan maqolalar sayti. Foydalanuvchi maqola qo'sha oladi,
tahrirlashi, o'chirishi va batafsil ko'rishi mumkin. Ro'yxatdan o'tish va kirish
(login/register) sahifalari ham mavjud.

## Papkalar tuzilishi

```
src/
  assets/        umumiy global CSS
  components/    qayta ishlatiladigan qismlar (masalan NavBar.vue)
  router/        vue-router sozlamalari
  store/         maqolalar uchun umumiy reaktiv ma'lumot manbai
  utils/         foydalanuvchi (login/register) logikasi
  views/         sahifalar: Home, Login, Register, Article, Edit
  App.vue        ilova ildizi
  main.js        ishga tushirish nuqtasi
public/          statik fayllar (rasmlar, favicon)
```

## O'rnatish

```sh
npm install
```

## Ishga tushirish (development)

```sh
npm run dev
```

## Build qilish (production uchun)

```sh
npm run build
```

## Eslatma

`public/README.md` faylida qaysi rasm fayllarini `public/` papkaga qo'yish
kerakligi haqida ma'lumot bor.
