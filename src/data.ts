import type { Site, Project, HistoryItem, NavItem } from "./types";

export const site: Site = {
  name: "New City Roleplay",
  short: "NCRP",
  url: "https://ncrp.rjryt.com",
  githubProfile: "https://github.com/RJRYT/ncrp-release-website",
  tagline: "An era ends. The code lives on.",
  description:
    "A preserved roleplay ecosystem, opened up for developers to explore, learn from and build upon.",
};

export const projects: Project[] = [
  {
    id: "gamemode",
    number: "01",
    name: "Official SA-MP Gamemode",
    short: "The world behind the roleplay.",
    description:
      "A modular Pawn roleplay gamemode built for San Andreas Multiplayer, backed by MySQL and an extensive collection of gameplay systems.",
    category: "GAME SERVER",
    language: "Pawn",
    stack: ["Pawn", "MySQL / MariaDB", "SA-MP 0.3.7"],
    status: "Release preparation",
    version: "V7.01.03 documented",
    icon: "terminal",
    repo: "https://github.com/RJRYT/NewCityRP",
    features: [
      "Player registration, login and spawn selection",
      "Inventory with weight and slot limits",
      "Jobs including fuel, meat chopping, mining and harvesting",
      "Businesses, factions, gang houses and private garages",
      "In-game phone with GPS, wallet, messages, contacts and apps",
      "Banking, ATMs, dynamic stock and economy systems",
      "SampVoice, anti-cheat and Discord integration",
      "Custom maps, TextDraw interfaces and filterscripts",
    ],
    docs: [
      [
        "Overview",
        "The gamemode is written in Pawn for the SA-MP multiplayer modification for Grand Theft Auto: San Andreas version 1.0. The primary source is documented as `gamemodes/NewCityRP.pwn`, with modular includes grouped under `gamemodes/module/`.",
      ],
      [
        "Documented versions",
        "The supplied documentation describes a V6.x line on the `main` and `live` branches (V6.4) and a later V7 line documented at V7.01.03. The branch histories are preserved as separate development snapshots; they should not be treated as interchangeable.",
      ],
      [
        "Build environment",
        "The README documents Windows and Linux server environments, a bundled Pawn compiler, SA-MP 0.3.7-compatible clients, and MySQL or MariaDB. VS Code build tasks and direct compiler commands are documented in the repository README.",
      ],
      [
        "System architecture",
        "The source is organized around a main gamemode entry point and modules for server definitions, TextDraw interfaces, map objects and vehicle definitions. Supporting filterscripts cover client checks, socket communication, chatbots, camera editing, logging and NPC management.",
      ],
      [
        "Dependencies",
        "Documented include and plugin families include streamer, sscanf, MySQL, FCNPC, anti-cheat, crash detection, SampVoice, Pawn.CMD, GPS, socket communication, SKY, ColAndreas and MapAndreas. Exact versions and redistribution rights must be verified against the actual repository before a public binary release.",
      ],
      [
        "Setup safety",
        "Do not publish production `server.cfg`, database credentials, RCON passwords, Discord bot tokens, player data, logs or backups. Create a sanitized example configuration and rotate any credentials that may have appeared in previous commits.",
      ],
    ],
  },
  {
    id: "ucp",
    number: "02",
    name: "User Control Panel",
    short: "The web layer around the city.",
    description:
      "A full-stack player portal with an integrated administration console, Discord authentication and game-data integrations.",
    category: "WEB PLATFORM",
    language: "JavaScript",
    stack: [
      "React 18",
      "Vite 6",
      "Node.js 18+",
      "Express 4",
      "MySQL 8",
      "MongoDB 4+",
    ],
    status: "Release preparation",
    version: "Repository README supplied",
    icon: "panels",
    repo: "https://github.com/RJRYT/NcrpUcp",
    features: [
      "Discord OAuth2 authentication",
      "Role-based access control for admins, moderators and users",
      "Player profiles, vehicles, inventory, factions and gangs",
      "VIP tiers: Bronze, Silver, Gold and Platinum",
      "Admin console with user management, logs and statistics",
      "Discord bot integration and scheduled alert jobs",
      "Web push notifications and FAQ management",
      "SA-MP static file hosting and API route groups",
    ],
    docs: [
      [
        "Overview",
        "The supplied README describes a full-stack User Control Panel for the New City RP SA-MP server. It includes a React/Vite frontend and an Express backend, with player-facing pages and an integrated admin console.",
      ],
      [
        "Backend stack",
        "Node.js 18+, Express 4, MySQL 8 through mysql2 for user and game data, MongoDB through Mongoose for permissions and roles, Passport Discord OAuth2, JWT, Helmet, CORS, rate limiting, validation, Winston logging and node-cron are listed.",
      ],
      [
        "Frontend stack",
        "The README lists React 18, Vite 6, Tailwind CSS, React Router, Axios, Framer Motion, React Toastify, Chart.js, Lucide React and React Icons.",
      ],
      [
        "Authentication and permissions",
        "The documented login flow uses Discord OAuth2. Roles include admin, moderator and user; route-level permission middleware and MongoDB-backed role/route-permission records are described.",
      ],
      [
        "API areas",
        "The documented API prefixes include `/api/auth`, `/api/user`, `/api/premium`, `/api/admin`, `/api/perms`, `/api/push`, `/api/faq` and `/api/songs`, alongside bot-related endpoints.",
      ],
      [
        "Local setup",
        "The README lists Node.js 18+, npm, MySQL 8+, MongoDB 4+ and a Discord application as prerequisites. It describes separate backend and client dependency installation, environment configuration and a permission seeding script. Review the seeder carefully: the supplied README warns that it clears and repopulates permission-related collections.",
      ],
      [
        "Security notes",
        "Never publish `.env`, OAuth secrets, database credentials, real player information, logs, uploads or production backups. Review Git history as well as the working tree. The README identifies an ISC license, but the final release license and mandatory branding policy must be reconciled before publication.",
      ],
    ],
  },
  {
    id: "launcher",
    number: "03",
    name: "Android Launcher",
    short: "A dedicated way into the city.",
    description:
      "A custom Android application combining a native SA-MP client with a Java interface, game-file management and voice communication.",
    category: "ANDROID CLIENT",
    language: "Java / C++",
    stack: [
      "Java 11",
      "Android SDK 34",
      "NDK r26.2",
      "Gradle 8.1",
      "CMake",
      "RakNet",
      "Opus",
    ],
    status: "Release preparation",
    version: "V1.8 beta documented",
    icon: "smartphone",
    repo: "https://github.com/RJRYT/NewCityRP-Apk",
    features: [
      "Server browser with status indicators",
      "Favorites and one-tap server joining",
      "Background GTA: SA / SA-MP file downloads",
      "Graphics, controls, audio and network settings",
      "Native Opus-based in-game voice communication",
      "In-app update checks and APK update flows",
      "WorkManager download progress and cancellation",
      "Firebase Crashlytics and Analytics integrations",
    ],
    docs: [
      [
        "Overview",
        "The supplied README describes a purpose-built Android launcher for New City Roleplay. It wraps a customized SA-MP client and native C/C++ libraries in a Java Android application using ViewBinding.",
      ],
      [
        "Build environment",
        "The documented toolchain includes Android Studio Giraffe or newer, JDK 17, Android SDK Platform 34, Android NDK 26.2.11394342 and CMake 3.12+. The application declares a minimum Android API level of 26.",
      ],
      [
        "Application architecture",
        "The Android app uses Activities and Fragments, bottom navigation, OkHttp/Gson for Java-side networking, WorkManager for background downloads, Picasso for image loading, Shadowhook for native hooking, and Firebase Crashlytics and Analytics.",
      ],
      [
        "Native components",
        "The README identifies a native SA-MP client core using RakNet and entity pools, plus Opus for voice chat. The listed ABI filters are `armeabi-v7a` and `arm64-v8a`.",
      ],
      [
        "Build commands",
        "The documented Gradle tasks include `assembleDebug`, `assembleRelease`, `installDebug`, `clean` and `lint`. The release APK name is derived from `app/version.properties`.",
      ],
      [
        "Critical release audit",
        "The supplied README explicitly notes that a release keystore and signing passwords are checked into the repository. Remove the keystore, rotate exposed signing credentials, and move signing configuration to secure local or CI secrets before publishing. Also verify ownership and redistribution permissions for SA-MP client code, native binaries, Opus and every bundled dependency.",
      ],
    ],
  },
];

export const history: HistoryItem[] = [
  {
    year: "2020",
    title: "The city opens",
    detail:
      "New City Roleplay begins its journey as a SA-MP roleplay community.",
    type: "ORIGIN",
  },
  {
    year: "2022",
    title: "The ecosystem grows",
    detail:
      "The project documentation records the V6 development era and an expanding set of roleplay systems.",
    type: "DEVELOPMENT",
  },
  {
    year: "2023–24",
    title: "More than a gamemode",
    detail:
      "The wider ecosystem takes shape around a dedicated UCP, administration tools and an Android launcher.",
    type: "ECOSYSTEM",
  },
  {
    year: "2025",
    title: "V7 development",
    detail:
      "The supplied V7 README documents version V7.01.03 and a later iteration of the gamemode.",
    type: "MILESTONE",
  },
  {
    year: "NOW",
    title: "The code lives on",
    detail:
      "The original server is offline. The project is being prepared for a carefully audited public release.",
    type: "LEGACY",
  },
];

export const navItems: NavItem[] = [
  { label: "The legacy", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Documentation", href: "/docs" },
  { label: "Releases", href: "/releases" },
  { label: "Developers", href: "/developers" },
  { label: "CODROID", href: "/codroid" },
];
