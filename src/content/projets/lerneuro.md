---
titre: LerNeuro
sous_titre: Plateforme de pré-bilan neurodéveloppemental
cadre: stage1
debut: 2026-04
fin: 2026-07
organisation: EURL Lernumérique, Strasbourg
role: Développeur stagiaire (front-end Vue et API Laravel)
stack: [Vue 3, TypeScript, Vue Router, Vite, Laravel, Sanctum]
competences: [C, D, E, F, G, H]
couverture: /projets/lerneuro/accueil.png
ordre: 2
---

## Contexte

Lernumérique accompagne des personnes neuroatypiques. LerNeuro est une plateforme de **pré-bilan** : on y passe des questionnaires structurés (TDAH, TSA, sensoriel, émotions, addictions), les scores sont calculés automatiquement, et des synthèses sont produites pour les professionnels de santé.

L'application traite des **données de santé** : la sécurité et la conformité RGPD sont prioritaires. LerNeuro n'est pas un outil de diagnostic, il oriente vers un professionnel.

![Page d'accueil de LerNeuro](/projets/lerneuro/accueil.png "Page d'accueil de l'application")

## Limiter les tests gratuits

Un visiteur sans compte peut passer **2 tests gratuits**, puis la création d'un compte devient obligatoire. La limite est définie dans le `.env` : la changer ne demande aucune modification du code.

```ts useGuestTests.ts
function checkSubmitPermission() {
  if (isAuthenticated) {
    return { canSubmit: true, reachedLimit: false, testsRemaining: Infinity, testsCompleted: 0 }
  }

  const completed = getCompletedTests()
  const remaining = Math.max(0, maxFreeTests - completed)

  return {
    canSubmit: completed < maxFreeTests,
    reachedLimit: completed >= maxFreeTests,
    testsRemaining: remaining,
    testsCompleted: completed,
  }
}
```

## Deux rôles : patient et professionnel

Avant chaque changement de page, une **garde de navigation** vérifie le rôle. Un patient qui tente d'ouvrir une page réservée aux professionnels est redirigé.

```ts router/index.ts
router.beforeEach((to, from, next) => {
  const isPro = localStorage.getItem('lerneuro_ispro') === 'true'

  if (to.meta.requiresPro && !isPro) {
    next({ path: '/settings', query: { message: 'pro_required' } })
    return
  }

  next()
})
```

Cette garde améliore l'expérience, mais **ne remplace pas la sécurité** : le rôle est lu dans `localStorage`, donc modifiable par l'utilisateur. C'est pourquoi les routes de l'API sont protégées séparément par `auth:sanctum`.
