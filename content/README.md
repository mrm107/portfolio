# محتوای پورتفولیو

همه‌ی محتوای سایت از همین پوشه خوانده می‌شود. فایل‌ها را ویرایش کنید و بعد `npm run dev` (یا `npm run build`) را اجرا کنید.

| فایل | چه چیزی |
|---|---|
| `profile.json` | اسم، نقش، شرکت، شهر، ایمیل، عکس، `intro`، لینک‌ها، مسیر رزومه، مهارت‌ها |
| `about.md` | بیو؛ هر پاراگراف (جداشده با یک خط خالی) یک پاراگراف در صفحه‌ی About |
| `people.json` | دوستان و همکاران؛ کلید هر نفر `username` اوست |
| `albums/*.md` | هر شغل یا پروژه یک فایل |

لینک‌های قابل‌قبول در `links`: `linkedin`, `github`, `x`, `telegram`, `instagram`, `email` (به‌صورت `mailto:...`), `website`.

## فایل آلبوم

نام فایل ترتیب و شناسه را تعیین می‌کند: `04-product.md` یعنی آلبوم چهارم با شناسه‌ی `product`.
عکس‌ها در `public/albums/<id>/` قرار می‌گیرند. اسم فایل خالی (مثل `cover.jpg`) از همان پوشه خوانده می‌شود و مسیر کامل (`/...` یا `https://...`) همان‌طور که هست استفاده می‌شود. تا وقتی عکسی وجود نداشته باشد، جای آن یک placeholder نشان داده می‌شود.

```md
---
kind: career            # career یا project
title: Company X
subtitle: Backend Engineer, Company X
period: 2021 — 2023
role: Intern → Developer
tags: [Go, React, PostgreSQL]
highlights:             # اختیاری
  - Built the payments service
cover: cover.jpg        # یا { src: cover.jpg, caption: "..." }
gallery: [g1.jpg, g2.jpg]
team:                   # username از people.json : نقش در این آلبوم
  - ali: Team lead
link: { label: Visit product, url: https://example.com }   # اختیاری
# tone: "#7d8fa6"       # اختیاری — رنگ آلبوم
# desk: { x: 30, y: 25, r: 4 }   # اختیاری — جای آلبوم روی میز
---

پاراگراف اول (قبل از اولین ##) خلاصه‌ی آلبوم است.

## عنوان فصل اول

![کپشن اختیاری](01.jpg)

متن این فصل. می‌تواند چند پاراگراف باشد.

## عنوان فصل دوم

متن فصل دوم. (بدون عکس → 02.jpg)
```
