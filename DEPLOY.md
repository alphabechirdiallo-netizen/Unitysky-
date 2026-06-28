# 🚀 Guide de déploiement UnitySky sur Vercel

## Méthode 1 — GitHub + Vercel (recommandée, 5 minutes)

### Étape 1 — Pousser sur GitHub
```bash
# Dans le dossier unitysky/
git init
git add -A
git commit -m "feat: UnitySky frontend v1"
git branch -M main
git remote add origin https://github.com/TON_COMPTE/unitysky.git
git push -u origin main
```

### Étape 2 — Connecter à Vercel
1. Va sur **vercel.com** → "Add New Project"
2. Importe ton repo GitHub `unitysky`
3. Framework : **Next.js** (détecté automatiquement)
4. Root directory : `.` (par défaut)

### Étape 3 — Variables d'environnement (OBLIGATOIRE)
Dans Vercel → Settings → Environment Variables, ajoute :

| Nom | Valeur |
|-----|--------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://oynengtokoqgzversnaj.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im95bmVuZ3Rva29xZ3p2ZXJzbmFqIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODIzMDM3NjIsImV4cCI6MjA5Nzg3OTc2Mn0.fMsk02GjNhCnXd9xDQ5RPgkSUzBTuS-ixmMSdcn7KrA` |
| `NEXT_PUBLIC_SITE_URL` | `https://unitysky.vercel.app` (ton vrai domaine Vercel) |

### Étape 4 — Déployer
Clique **Deploy** → ton site sera live en ~2 minutes.

---

## Méthode 2 — Vercel CLI (sans GitHub)

```bash
# Installer Vercel CLI
npm i -g vercel

# Dans le dossier unitysky/
vercel

# Suivre les instructions :
# ✓ Set up and deploy? Yes
# ✓ Which scope? (ton compte)
# ✓ Link to existing project? No
# ✓ Project name: unitysky
# ✓ Directory: ./
# ✓ Override settings? No

# Pour la prod :
vercel --prod
```

---

## Après le déploiement

### Configurer Supabase Auth (OAuth Google)
1. Supabase Dashboard → Authentication → URL Configuration
2. **Site URL** : `https://unitysky.vercel.app`
3. **Redirect URLs** : `https://unitysky.vercel.app/auth/callback`

### Activer ton compte Admin
Une fois inscrit sur l'app, dans Supabase SQL Editor :
```sql
INSERT INTO public.admin_team (user_id, role)
SELECT id, 'owner' FROM public.profiles
WHERE email = 'TON_EMAIL@example.com';
```

### Configurer les Secrets Edge Functions
Dans Supabase Dashboard → Edge Functions → Manage Secrets :
```
BREVO_API_KEY = ta_clé_brevo
FROM_EMAIL = noreply@unitysky.app
FROM_NAME = UnitySky
CRON_SECRET = un_secret_aléatoire_fort
```

### Créer ton premier Sky (test)
```sql
INSERT INTO public.skies (
  title, slug, description, short_description,
  reward_description, reward_type, status, is_featured,
  starts_at, ends_at, cover_image_url, created_by
)
SELECT
  'Sky Test — iPhone 15 Pro',
  'sky-test-iphone-15-pro',
  'Gagne un iPhone 15 Pro flambant neuf !',
  'Un iPhone 15 Pro à gagner',
  'iPhone 15 Pro 256Go Titane',
  'product',
  'active',
  TRUE,
  NOW(),
  NOW() + INTERVAL '7 days',
  'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
  id
FROM public.profiles
WHERE email = 'TON_EMAIL@example.com'
LIMIT 1;
```

---

## Structure du projet

```
unitysky/
├── app/
│   ├── (auth)/login/          ← Page connexion
│   ├── (dashboard)/           ← Toutes les pages protégées
│   │   ├── dashboard/         ← Accueil
│   │   ├── participants/      ← Classement participants
│   │   ├── evenements/        ← Skies actifs
│   │   ├── cadeaux/           ← Catalogue récompenses
│   │   ├── classements/       ← Top participants
│   │   ├── mes-participations/← Mes skies
│   │   ├── compte/            ← Mon compte (4 onglets)
│   │   └── parametres/        ← Paramètres
│   └── auth/callback/         ← OAuth callback
├── components/
│   ├── layout/                ← Sidebar + Topbar
│   ├── skies/                 ← SkyCard
│   └── ui/                    ← Confetti, LevelBadge, XPBar
├── hooks/
│   ├── useAuth.ts             ← Auth + profil
│   ├── useSkies.ts            ← Skies + realtime countdown
│   └── useParticipants.ts     ← Classement + mes participations
├── lib/
│   ├── supabase/client.ts     ← Client navigateur
│   ├── supabase/server.ts     ← Client serveur
│   └── utils.ts               ← Helpers (countdown, présence...)
└── types/database.ts          ← Types Supabase
```

---

## Fonctionnalités connectées au backend

| Feature | Vue/Fonction Supabase |
|---------|----------------------|
| Skies homepage | `v_skies_public` |
| Countdown live | `seconds_remaining` + interval JS |
| Compteur participants realtime | `realtime_counters` channel |
| Classement participants | `v_participants_leaderboard` |
| Statut présence (En ligne...) | `last_seen_at` calculé |
| Mon compte complet | `get_my_account()` |
| Mes participations | `v_my_participations` |
| Catalogue cadeaux | `v_rewards_catalog` |
| Vidéo champagne gagnant | `winner_videos.video_url` |
| Niveaux & XP | `level_configs` + triggers auto |
| Préférences notifs | `update_user_preferences()` |
| XP connexion quotidienne | `claim_daily_login_xp()` (middleware) |
