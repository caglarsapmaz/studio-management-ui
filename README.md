<h1 align="center">Nova Studio Yönetim Paneli</h1>

<p align="center"><strong>Stüdyo yöneticisi için salonlar, ders programı, üyeler, aidatlar ve eğitmen ücretlerini tek yerden yöneten React paneli.</strong></p>

<p align="center">
  <a href="https://react.dev"><img alt="React 19" src="https://img.shields.io/badge/REACT_19-61DAFB?style=for-the-badge&logo=react&logoColor=black"></a>
  <a href="https://vite.dev"><img alt="Vite 8" src="https://img.shields.io/badge/VITE_8-646CFF?style=for-the-badge&logo=vite&logoColor=white"></a>
  <a href="https://developer.mozilla.org/docs/Web/JavaScript"><img alt="JavaScript" src="https://img.shields.io/badge/JAVASCRIPT-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"></a>
  <a href="https://developer.mozilla.org/docs/Web/CSS"><img alt="CSS" src="https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white"></a>
  <a href="https://nodejs.org"><img alt="Node.js 24 LTS" src="https://img.shields.io/badge/NODE.JS_24-5FA04E?style=for-the-badge&logo=nodedotjs&logoColor=white"></a>
  <a href="https://github.com/caglarsapmaz/studio-management-api"><img alt=".NET API" src="https://img.shields.io/badge/.NET_10_API-512BD4?style=for-the-badge&logo=dotnet&logoColor=white"></a>
</p>

<p align="center"><a href="#türkçe">🇹🇷 Türkçe</a> · <a href="#english">🇬🇧 English</a></p>

BPR215 İnternet Programcılığı I dersi için hazırlanmış bir yönetim paneli. Veriler
[studio-management-api](https://github.com/caglarsapmaz/studio-management-api) adlı .NET 10 Web API'den
gelir; API verileri Supabase'deki PostgreSQL veritabanında saklar. Her sayfa backend'deki bir servise karşılık gelir. Arayüz ek kütüphane kullanmadan, yalnızca
React ve CSS ile yazıldı; masaüstünde ve mobilde çalışır.

<img width="800" alt="Nova Studio genel bakış sayfası" src="docs/genel-bakis.jpg" />

<details>
<summary><b>Diğer ekranlar</b></summary>
<br>
<p><b>Ders Programı</b>: tarih ve salona göre filtrelenen oturumlar, ekleme, düzenleme, silme ve katılımcılar</p>
<img width="800" alt="Ders programı sayfası" src="docs/ders-programi.jpg" />
<p><b>Raporlar</b>: haftalık ve aylık tahsilat, bekleyen aidatlar</p>
<img width="800" alt="Raporlar sayfası" src="docs/raporlar.jpg" />
<p><b>Üyeler</b>: üye arama, düzenleme, silme, ders kayıtları ve aidatlar</p>
<img width="800" alt="Üyeler sayfası" src="docs/uyeler.jpg" />
</details>

## Türkçe

| | |
| --- | --- |
| Hazırlayan | Çağlar Sapmaz |
| Ders | BPR215 İnternet Programcılığı I |
| Kullanıcı | Stüdyo yöneticisi |

### Projenin amacı

Stüdyo yöneticisinin salonları, üyeleri, eğitmenleri ve ders programını tek bir panelden takip
etmesi. Panel ayrıca üyelik aidatlarını, üyelerin ders kayıtlarını ve eğitmenlerin saatlik
ücretlerini yönetir.

### Başlangıç reposu ve eklenenler

| | Kapsam |
| --- | --- |
| **Dersin başlangıç reposu** | [goncakoprulu/studio-management-starter](https://github.com/goncakoprulu/studio-management-starter) (UI) ve [goncakoprulu/studio-management-api](https://github.com/goncakoprulu/studio-management-api) (API). Bu arayüz Vite'ın React şablonundan ayrı olarak yazıldı; sayfa, bileşen ve layout ayrımı dersteki yapıyı izler. |
| **Arayüzde eklenenler** | Gün batımı teması, mobil uyum, kütüphanesiz router ve adresten kimlik okuma, bütün kayıtlar için düzenleme ve onaylı silme, oturum katılımcıları, aidat takibi, Raporlar sayfası ve Excel için CSV |
| **API'de eklenenler** | Silme ve katalog CRUD uçları, katılımcılar, çakışma kontrolü, tahsilat raporu ([ayrıntı](https://github.com/caglarsapmaz/studio-management-api#başlangıç-reposu-ve-eklenenler)) |

### Özellikler

- **Genel Bakış:** bugünkü dersler, sıradaki ders kartı, salon / üye / eğitmen sayıları ve bugün derste olan eğitmen oranı
- **Ders Programı:** tarih seçici, salon filtresi, oturum ekleme, düzenleme, silme; oturuma üye kaydetme ve kaydı kaldırma
- **Üyeler:** üye ekleme, arama, düzenleme ve silme; ders kayıtları; aya göre aidat ekleme, ödendi/bekliyor, silme
- **Eğitmenler:** ekleme, düzenleme, silme ve saatlik ücret
- **Salonlar:** salon ve ders türü ekleme, düzenleme, silme; oturumu olan salon silinmez, nedeni ekranda yazar
- **Raporlar:** haftalık ve aylık tahsilat, ayrı olarak bekleyen aidatlar, Excel'e aktarma (CSV)
- **Adresle kimlik taşıma:** `/uyeler/5` doğrudan 5 numaralı üyeyi açar; Raporlar ve katılımcı listesi bu adrese bağlanır
- **Hareket:** sayfa açılırken gün batımı yükselir, satırlar sırayla gelir, menüde seçim kayar; kütüphanesiz CSS, "hareketi azalt" ayarında kapanır
- **Duyarlı tasarım:** 1100, 920, 600 ve 360 px kırılımları
- **Kullanıcıya açık hatalar:** API kapalıysa ya da istek geçersizse backend'in mesajı ekranda gösterilir

### Gereksinimler

- [Node.js 24 LTS](https://nodejs.org) ve npm
- Çalışan [studio-management-api](https://github.com/caglarsapmaz/studio-management-api) (varsayılan `http://localhost:5050`)

### Kurulum

1. Backend'i başlatın (ayrıntılar backend reposunda):

   ```bash
   git clone https://github.com/caglarsapmaz/studio-management-api.git
   cd studio-management-api
   dotnet run --launch-profile http
   ```

2. Bu repoyu klonlayıp bağımlılıkları kurun:

   ```bash
   git clone https://github.com/caglarsapmaz/studio-management-ui.git
   cd studio-management-ui
   npm ci
   ```

3. API adresi farklıysa proje kökünde `.env.local` oluşturun (git'e eklenmez):

   ```dotenv
   VITE_API_URL=http://localhost:5050
   ```

4. Paneli başlatın ve **http://localhost:5173** adresini açın:

   ```bash
   npm run dev
   ```

Backend CORS ayarı yalnızca `http://localhost:5173` adresine izin verir. `127.0.0.1:5173` farklı bir
origin sayılır ve istekler engellenir.

### Supabase bağlantısı

Arayüz Supabase'e doğrudan bağlanmaz ve veritabanı parolası bu repoda bulunmaz; bütün okuma ve
yazmalar API üzerinden yapılır. Tabloların kurulumu ve bağlantı ayarı için API reposundaki
[Örnek veri ve kalıcılık](https://github.com/caglarsapmaz/studio-management-api#örnek-veri-ve-kalıcılık)
bölümünü izleyin.

### Sayfalar ve servisler

| Adres | Sayfa | Backend servisi | Kullanılan endpoint'ler |
| --- | --- | --- | --- |
| `/` | Genel Bakış | DashboardService, SessionService | `getDashboardSummary`, `getTodaySessions` |
| `/program` | Ders Programı | SessionService | `getRooms`, `getSessions`; form açılınca `getLessonTypes`, `getTrainers`, `createSession`, `updateSession`; `deleteSession`; `getSessionMembers`, `addSessionMember`, `removeSessionMember` |
| `/uyeler`, `/uyeler/:id` | Üyeler | MemberService, MemberLessonService, MembershipFeeService | `getMembers`, `createMember`, `updateMember`, `deleteMember`, `getLessonTypes`, `getMemberLessons`, `updateMemberLessons`, `getMemberMonthlyFee`, `updateMemberMonthlyFee`, `getMemberDue`, `updateMemberDue`, `deleteMemberDue` |
| `/egitmenler`, `/egitmenler/:id` | Eğitmenler | TrainerService | `getTrainers`, `createTrainer`, `updateTrainer`, `deleteTrainer`, `getSessions`, `getTrainerFee`, `updateTrainerFee` |
| `/salonlar` | Salonlar | RoomService, LessonTypeService | `getRooms`, `createRoom`, `updateRoom`, `deleteRoom`, `getLessonTypes`, `createLessonType`, `updateLessonType`, `deleteLessonType`, `getSessions` |
| `/raporlar` | Raporlar | ReportService | `getCollectionReport` |

Çağrılar `src/services/` klasöründedir ve her dosya aynı adlı backend servisine karşılık gelir: `member.service.js` → `MemberService`.

### Teknoloji yığını

| Parça | Seçim |
| --- | --- |
| Arayüz | React 19.2.9, JSX |
| Derleme | Vite 8.3.6, @vitejs/plugin-react 6.3.0 |
| Stil | Düz CSS, gün batımı paleti (lila, şeftali, kum), Plus Jakarta Sans |
| Yönlendirme | History API (`pushState` / `popstate`) ve `useSyncExternalStore` ile küçük bir router |
| Veri | `fetch` üzerine `apiGet` / `apiSend` ve `useApi` hook'u |
| Kod kalitesi | ESLint 10, react-hooks ve react-refresh eklentileri |
| Branch'ler | `main`, `developer` |

### Nasıl çalışır

1. `src/main.jsx` uygulamayı başlatır; `App.jsx` adres çubuğundaki yolu okuyup `routes.js` içinden ilgili sayfayı seçer.
2. Sayfa `DashboardLayout` içinde çizilir: üstte `Toolbar`, solda `Sidebar`, altta `AppFooter`.
3. Sayfa verisini `useApi(fetcher)` ile ister. Hook `data`, `error`, `loading` ve `reload` döndürür.
4. İlgili servis dosyası (ör. `member.service.js`) adresi kurar, `client.js` isteği gönderir. Aynı anda yapılan aynı GET isteği birleştirilir, böylece StrictMode isteği iki kez göndermez.
5. Backend `ProblemDetails` ile hata döndürürse `ApiError` mesajı ekranda gösterilir.

### Komutlar

| Komut | Ne yapar |
| --- | --- |
| `npm run dev` | Geliştirme sunucusunu 5173 portunda açar |
| `npm run build` | Üretim derlemesini `dist/` klasörüne çıkarır |
| `npm run preview` | Derlenmiş sürümü yerelde gösterir |
| `npm run lint` | ESLint kontrolünü çalıştırır |

### Proje yapısı

```
studio-management-ui/
├── index.html
├── vite.config.js
├── eslint.config.js
├── DersNotlari.txt            # Layout, router ve API akışı üzerine ders notları
├── docs/                      # README görselleri
├── public/                    # favicon ve ikonlar
└── src/
    ├── main.jsx
    ├── App.jsx                # Router: yola göre sayfayı seçer
    ├── App.css                # Tema, bileşen stilleri, duyarlı kırılımlar
    ├── routes.js              # Adres → sayfa → servis eşlemesi
    ├── api/                   # client.js: fetch ve hata yönetimi
    ├── services/              # Her backend servisi için bir dosya: member.service.js, room.service.js…
    ├── hooks/                 # useApi, useNow
    ├── router/                # navigate() ve usePathname()
    ├── layouts/               # DashboardLayout
    ├── pages/                 # Home, Schedule, Members, Trainers, Rooms, Reports, NotFound
    ├── components/            # Toolbar, Sidebar, StatCard, Gauge, SessionForm, ConfirmButton…
    ├── utils/                 # Tarih, para, durum biçimlendirme ve CSV
    └── data/                  # Stüdyo adı gibi yerel sabitler
```

---

## English

**A React admin panel for a studio: rooms, class schedule, members, membership fees and trainer rates.**
Built for the BPR215 Internet Programming I course. Data comes from the
[studio-management-api](https://github.com/caglarsapmaz/studio-management-api) .NET 10 Web API, which
stores it in PostgreSQL on Supabase, and each page maps to one backend service. It uses plain React and CSS with no extra libraries and works
on desktop and mobile.

### Features

- **Overview:** today's classes, the next class, room / member / trainer counts and a trainer gauge
- **Schedule:** date picker, room filter, add, edit and delete sessions, manage participants
- **Members:** add, search, edit and delete members, lesson enrolments, monthly dues with paid / pending status
- **Trainers:** add, edit and delete trainers, editable hourly rates
- **Rooms:** full CRUD for rooms and lesson types; a room with sessions cannot be deleted
- **Reports:** weekly and monthly collections, pending dues listed separately, CSV export
- Sunset-themed CSS motion (page entry, list rows, sliding menu selection) that respects reduced motion

### Getting started

```bash
git clone https://github.com/caglarsapmaz/studio-management-ui.git
cd studio-management-ui
npm ci
npm run dev
```

Start the API first (`dotnet run --launch-profile http` in the backend repo), then open
**http://localhost:5173**. Set `VITE_API_URL` in `.env.local` if the API is not on
`http://localhost:5050`. The API only allows the `http://localhost:5173` origin.

### How it works

`App.jsx` picks a page from `routes.js` by the current path and renders it inside `DashboardLayout`.
Pages load data with the `useApi` hook; each file in `src/services/` holds the
endpoints of one backend service and `client.js` sends the requests, merges duplicate in-flight GETs and surfaces API errors.

<p align="center"><sub><b>Çağlar Sapmaz</b> · <a href="https://github.com/caglarsapmaz">github.com/caglarsapmaz</a></sub></p>
