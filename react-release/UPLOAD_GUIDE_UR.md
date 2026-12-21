# GitHub par upload karne ka tareeqa

1. ZIP extract karein.
2. Nayi GitHub repository banayein. Purani live repository ko change na karein.
3. Is folder ke andar ki tamam files aur folders repository ke root mein upload karein. `react-release` naam ka outer folder upload karne ke bajaye uske andar ki files upload karein.
4. `public/legacy/index.html` ko bilkul isi path par rehne dein; yeh original standalone app hai.
5. Files `main` branch par commit karein.
6. Repository → Settings → Pages → Build and deployment → Source mein **GitHub Actions** select karein.
7. Actions tab mein workflow green/successful hone dein. Uske baad Pages URL open karein.

Computer par React/Node install karna zaroori nahi; GitHub Actions build karta hai. Supabase mein naya project banane ya tables reset karne ki zaroorat nahi. Existing Supabase project/configuration original HTML mein preserve hai.
