# 07 — Comptes, CLI et jetons

> Ce fichier liste **où** sont les accès, jamais leur valeur.

## Comptes

| Service | Compte | Connexion |
|---|---|---|
| GitHub | `terravidhal` | navigateur (code à 8 caractères) |
| Vercel | `terravidhal`, équipe `terravidhals-projects` (Hobby) | Google, via le navigateur |
| Hostinger | propriétaire de `terravidhal.me` (expire le 2027-07-21) | Google ; la CLI utilise un **jeton API** |
| Email de contact du site | `vidhalelame@gmail.com` (retraits, sponsors, code de conduite) | — |

## Les CLI installés

| CLI | Version | Emplacement | Connexion |
|---|---|---|---|
| Vercel | 60.1.3 | global npm (`vercel`) | `vercel login` (navigateur, marche avec Google) |
| GitHub | 2.101.0 | `C:\Program Files\GitHub CLI\gh.exe` | `gh auth login --web` ; portées : `repo`, `read:org`, `gist`, **`workflow`** |
| Hostinger | 3.38.0 | `~/bin/hostinger/hostinger.exe` | jeton dans `~/.hostinger.yaml` |
| Git | 2.35.3 | — | commits signés par clé SSH (`gpg.format ssh`, `commit.gpgsign true`) |

Dans le terminal Git Bash (commandes `!`), `gh` n'est pas dans le PATH : utiliser
`"/c/Program Files/GitHub CLI/gh.exe"`. Dans un nouveau terminal PowerShell, `gh` fonctionne.

La portée `workflow` de GitHub est nécessaire pour pousser des fichiers `.github/workflows/`
(ajoutée avec `gh auth refresh -h github.com -s workflow`).

## Où sont les jetons

| Jeton | Où | Commité ? |
|---|---|---|
| GitHub CLI | trousseau Windows (keyring) | non |
| Vercel CLI | profil utilisateur Vercel | non |
| `VERCEL_OIDC_TOKEN` | `.env.local` (créé par `vercel link`) | non (`.env*` ignoré) |
| Hostinger API | `C:\Users\terra vidhal\.hostinger.yaml` (`api_token: …`) | non (hors projet) |

## Renouveler le jeton Hostinger

Le premier jeton est passé par le chat : **à renouveler**.

1. hPanel → profil → **API** → révoquer l'ancien jeton, en générer un nouveau (avec expiration).
2. Remplacer la ligne dans `~/.hostinger.yaml` : `api_token: NOUVEAU_JETON`
   (par ex. `notepad ~/.hostinger.yaml`).
3. Tester : `~/bin/hostinger/hostinger.exe domains portfolio list`.

## Vérifier que tout est connecté

```bash
vercel whoami
"/c/Program Files/GitHub CLI/gh.exe" auth status
~/bin/hostinger/hostinger.exe domains portfolio list
git config --get commit.gpgsign
```
