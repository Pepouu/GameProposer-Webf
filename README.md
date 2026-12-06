# GameProposer
Ez a projekt a 2026. őszi (szeptemberi) félév Webfejlesztés kurzusára készült.

## Projekt leírása

A projekt célja a **GameProposer** játékkezelő, kereső és műfaj-alapú játékajánló full-stack webalkalmazás megvalósítása és működtetése.
Az alkalmazás célközönsége kettős: egyrészt a játékosok, akik böngészhetik a játék-katalógust, szűrhetnek műfaj, platform és értékelés alapján, beállíthatják kedvenc műfajaikat és saját listákba rendezhetik a játékokat; másrészt az adminisztrátorok, akik felügyelhetik a katalógus és a rendszer adatait.

## Főbb funkciók

- **Landing Page:** A GameProposer bemutatása, közvetlen eléréssel a játék-katalógushoz, a profilhoz és a bejelentkezéshez.
- **Autentikáció és Jogosultságkezelés:** Regisztráció, bejelentkezés, stateless JWT-alapú hitelesítés (`HttpOnly` sütivel a BFF rétegen keresztül) és szerepkör-kezelés (`USER`, `ADMIN`).
- **Játék-katalógus és Szűrés:** Keresés cím vagy leírás alapján, valamint szűrés műfaj (`Genre`), platform (`Platform`) és minimum értékelés szerint.
- **Műfaj-alapú Ajánló és Profil:** A felhasználók kiválaszthatják kedvenc műfajaikat, amelyek alapján az alkalmazás személyre szabott játékajánlásokat rangsorol.
- **Saját és Publikus Játéklisták:** Játékok listákba rendezése és státuszkezelése (`WISHLIST`, `PLAYING`, `COMPLETED`, `FAVORITE`).

## Alkalmazott Technológiák

A projekt egy modern, többrétegű architektúrára épül (Next.js BFF réteggel és Spring Boot REST backenddel), amelynek elemei a következők:

### Frontend
- **Keretrendszer:** Next.js 16.5 (App Router) & React 19
- **Nyelv:** TypeScript
- **Stílus:** Tailwind CSS v4
- **Architektúra:** BFF (Backend-for-Frontend) API route handlerek `HttpOnly` süti alapú munkamenet-kezeléssel

### Backend
- **Keretrendszer:** Spring Boot 4.2.0
- **Nyelv:** Java 21
- **Adatbázis-kezelés:** Spring Data JPA, Hibernate
- **Biztonság:** Spring Security, OAuth2 Resource Server (JWT), BCrypt
- **Validáció & Hibakezelés:** Jakarta Bean Validation, RFC 7807 `ProblemDetail`

### Adatbázis
- **Fejlesztői adatbázis (`dev` profil):** H2 (fájlalapú lokális adatbázis PostgreSQL kompatibilitási módban)
- **Relációs adatbázis (`prod` profil):** PostgreSQL 16
- **Adatbázis-migrációk:** Flyway (`backend/src/main/resources/db/migration`)

## Telepítés és Futtatás (Getting Started)

### Előfeltételek
- **Java 21 (JDK 21)** telepítése (a Maven Wrapper `./mvnw` / `mvnw.cmd` a repó része)
- **Node.js 20+** és **npm** telepítése

### Lépések

1. Klónozd le a repozitórit:
```bash
git clone <repo_url>
cd gameproposer-Webf
```

2. Másold a `.env.example` fájlt `.env` néven a projekt gyökerében, majd állítsd be a környezeti változókat:
```bash
cp .env.example .env
```

A `JWT_SECRET` értéke egy legalább 32 bájtos, véletlenszerű titkos kulcs legyen.

Kulcsgenerálás PowerShellben:
```powershell
$bytes = New-Object byte[] 32
$rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
$rng.GetBytes($bytes)
[Convert]::ToBase64String($bytes)
$rng.Dispose()
```

Példa `.env` tartalom:
```env
API_URL=http://localhost:9090
SPRING_PROFILES_ACTIVE=dev
PORT=9090
JWT_SECRET=<generalt-legalabb-32-bajtos-titkos-kulcs>
JWT_EXPIRATION_MS=86400000
CORS_ALLOWED_ORIGINS=http://localhost:3000
```

3. Indítsd el a Spring Boot backendet (`9090`-es porton):
```bash
cd backend
./mvnw spring-boot:run
```
*(Windows-on: `mvnw.cmd spring-boot:run`)*

4. Egy új terminálban indítsd el a Next.js frontendet (`3000`-es porton):
```bash
cd frontend
npm install
npm run dev
```

5. Nyisd meg az alkalmazást a böngészőben: `http://localhost:3000`

A helyi H2 adatbázisfájlok (`backend/data/`) nem részei a repónak: a sémát és a kezdő játékokat a `backend/src/main/resources/db/migration` alatti Flyway migrációk állítják elő automatikusan indításkor.

## Fejlesztői tesztfiókok

Fejlesztői (`SPRING_PROFILES_ACTIVE=dev`) módban az alkalmazás induláskor automatikusan létrehozza az alapértelmezett tesztfiókokat (opcionálisan felülírhatók az `APP_SEED_ADMIN_PASSWORD` és `APP_SEED_PLAYER_PASSWORD` környezeti változókkal):

| E-mail | Jelszó | Szerepkör |
| :--- | :--- | :--- |
| `admin@gameproposer.local` | `AdminPass123!` | `ADMIN` |
| `player@gameproposer.local` | `PlayerPass123!` | `USER` |

A tesztfiókok ismételt alkalmazásindításkor nem íródnak felül, ha már léteznek az adatbázisban.