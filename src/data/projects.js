// Données des projets présentés dans le portfolio (version beta, décembre 2026).
// Chaque projet contient :
//  - Champs courts (cartes, carrousel)
//  - cadre + periode : utilisés par le tableau de synthèse E5 (une seule source de vérité)
//  - Sections détaillées (chaque section peut avoir image + code)
//  - Documents téléchargeables
//  - Compétences mobilisées (codes du Bloc 1 : C, D, E, F, G, H)
//
// cadre : 'formation' | 'stage1' | 'stage2' | 'perso'

export const projects = [

    // ============================================================
    // 01 — ORIGINEL (stage 2e année)
    // ============================================================
    {
        num: '01',
        category: 'Stage 2ᵉ année',
        cadre: 'stage2',
        periode: '13/10/26 → en cours',
        title: 'Originel',
        subtitle: 'Refonte d\'un site e-commerce WordPress',
        contribution: "Reprise et import des données nettoyées (299 produits) par des scripts PHP, thème bloc sur mesure et extension WordPress « Originel » (pages label, carte interactive, médailles, bandeau d'annonce, page Mon compte), sécurisation du site, SEO et performances, relation client (maquettes, retours, guide d'administration). Une grande partie du code de l'extension et du thème a été proposée par une IA (Claude) : mon travail a été de cadrer, choisir, tester, intégrer, déployer et comprendre ce code. La mise en production et les tests de paiement ont été faits par la cliente.",
        date: 'Octobre 2026 → en cours',
        duration: '164 h au 18/11/2026',
        location: 'Lernumérique, Strasbourg',
        role: 'Développeur stagiaire WordPress / WooCommerce',
        shortDescription: "Reconstruction complète d'une boutique de produits du terroir après un piratage : 299 produits, 6 classements sur mesure, référencement conservé. Site ouvert le 11/11/2026.",
        longDescription: "Originel vend en ligne des produits du terroir sous signe officiel de qualité (AOP, IGP, Label Rouge, bio…). L'ancien site WordPress avait été piraté : la cliente a choisi de reconstruire entièrement le site. J'ai repris la base déjà nettoyée, vérifié qu'il ne restait rien de suspect, importé le catalogue dans un nouveau site, puis construit et mis en ligne la nouvelle boutique avec ma tutrice et la cliente.",
        stack: ['WordPress (FSE, blocs)', 'WooCommerce', 'PHP', 'JavaScript', 'CSS', 'theme.json', 'Git', 'OVH'],
        slug: 'originel',
        featured: true,
        liveUrl: 'https://produits-origine.com',
        githubUrl: null,

        sections: [
            {
                title: 'Contexte et objectifs',
                content: "Le cahier des charges, rédigé par ma tutrice, fixait six objectifs : informer tous les publics sur les labels, valoriser labels et médailles, mettre en avant producteurs et terroirs, vendre simplement (y compris sur téléphone), avoir un site sain et sauvegardé que la cliente modifie elle-même, et garder le référencement de l'ancien site. Trois angles résument mon travail : la conduite du projet avec la cliente, la sécurité du site et la reprise des données.",
                image: {
                    src: '/projets/originel/accueil.png',
                    alt: "Page d'accueil du site Originel en ligne",
                    caption: "La page d'accueil en ligne : produits-origine.com"
                },
            },
            {
                title: 'Mode projet : rendez-vous client et prise en compte des retours',
                content: "J'ai mené les rendez-vous avec la cliente (21/10, 27/10, 28/10, 04/11, 09/11) pour présenter l'avancement et recueillir ses retours. Chaque retour est noté dans l'onglet « Anomalies » du tableau de suivi (numéro, zone, constat, proposition, statut, décision), puis traité élément par élément. Pour chaque choix visuel, plusieurs propositions sont présentées ; sur le site ouvert, tout nouveau visuel est construit caché et n'est activé qu'après validation de la cliente. Le temps est relevé chaque jour : 164 heures sur 20 jours au 18/11/2026, comparées au budget estimé.",
            },
            {
                title: 'Récupérer, nettoyer et transférer la base de données',
                content: "L'ancien site avait été piraté. Avant de réutiliser la base, j'ai écrit des requêtes SQL d'inventaire et de contrôle : code injecté dans les produits, comptes administrateurs, doublons de métadonnées, variations orphelines, extensions de l'ancien site à ne pas réinstaller. Des scripts ont ensuite converti et transféré les données dans le nouveau site, dans l'ordre de la feuille de route (catégories, attributs, médias, puis les 299 produits), avec un test sur 3 produits avant l'import complet et un recomptage après. Les labels et médailles, auparavant écrits dans les titres, sont devenus six classements filtrables.",
                image: {
                    src: '/projets/originel/fiche-produit.png',
                    alt: "Fiche produit avec appellation, région et producteur",
                    caption: "Les données structurées sur la fiche produit : appellation, région, producteur"
                },
                code: {
                    title: 'Les 6 classements des produits',
                    description: "Une boucle déclare chaque taxonomie au moment du hook init. Ajouter un classement revient à ajouter une ligne au tableau.",
                    language: 'php',
                    code: `// originel/originel.php (simplifié)
const ORIGINEL_TAXONOMIES = [
    'label'       => ['Labels', 'Label', false],
    'medaille'    => ['Médailles', 'Médaille', true],
    'appellation' => ['Appellations', 'Appellation', true],
    'region'      => ['Régions', 'Région', true],
    'territoire'  => ['Territoires', 'Territoire', false],
    'producteur'  => ['Producteurs', 'Producteur', false],
];

function originel_declarer_taxonomies(): void
{
    foreach (ORIGINEL_TAXONOMIES as $slug => [$pluriel, $singulier, $feminin]) {
        register_taxonomy($slug, ['product'], [
            'labels'       => ['name' => $pluriel, 'singular_name' => $singulier],
            'public'       => true,
            'hierarchical' => true,   // cases à cocher dans la fiche produit
            'show_in_rest' => true,   // utilisable dans l'éditeur de blocs
            'rewrite'      => ['slug' => $slug, 'with_front' => false],
        ]);
    }
}
add_action('init', 'originel_declarer_taxonomies');`
                },
            },
            {
                title: 'Sécuriser le WordPress',
                content: "Un site déjà piraté une fois doit être protégé dès le départ. J'ai mis en place le pare-feu Wordfence, la double authentification (2FA) pour les comptes administrateur et gestionnaire de boutique, et la limitation des robots. Pour la continuité de service : sauvegardes automatiques UpdraftPlus (base chaque jour, gardée 14 jours ; fichiers chaque semaine). Pour la traçabilité : les journaux de Wordfence permettent de suivre les connexions et les tentatives bloquées, et chaque version de l'extension et du thème est numérotée et enregistrée dans Git.",
                image: {
                    src: '/projets/originel/wordfence-2fa.png',
                    alt: "Écran Wordfence montrant la double authentification active",
                    caption: "Double authentification Wordfence active sur le compte administrateur"
                },
            },
            {
                title: 'Suivre les logs, les spams et les robots',
                content: "Après l'ouverture, les statistiques affichaient environ 5 000 visiteurs par mois : en analysant le trafic, il s'agissait surtout de robots. Des filtres ont ramené le chiffre à environ 150 vrais visiteurs français par mois, et les robots ont été limités dans Wordfence. Le formulaire de contact recevait des spams : Antispam Bee, un champ piège (honeypot) et un jeton ont réglé le problème. Les pages introuvables (404) apparues après l'ouverture ont été surveillées, puis corrigées par 75 redirections.",
                image: {
                    src: '/projets/originel/trafic-bots.png',
                    alt: "Statistiques Independent Analytics : 9 479 visiteurs sur 30 jours, taux de rebond de 97 %, une grande part venant des États-Unis",
                    caption: "Trafic brut sur 30 jours : 9 479 visiteurs, 97 % de rebond et 1,14 vue par session, la signature de robots"
                },
            },
            {
                title: 'Un thème et une extension sur mesure',
                content: "J'ai développé un thème bloc (éditeur de site, theme.json) et une extension « Originel » avec des blocs Gutenberg natifs : pages label, carte interactive des régions, médailles, bandeau d'annonce, page Mon compte. Tous les textes et couleurs se modifient dans l'éditeur, pour que la cliente gère son site seule. Règle de robustesse : si l'extension est désactivée, le site continue de fonctionner comme une boutique WooCommerce standard, sans perte de données.",
                image: {
                    src: '/projets/originel/carte-territoires.png',
                    alt: "Carte interactive des régions de France avec la liste des destinations et le nombre de produits",
                    caption: "Carte interactive des territoires, développée sur mesure (France, Europe, Monde)"
                },
            },
            {
                title: 'Mise en service',
                content: "Je teste tout sur un site local (Local) avant l'hébergement OVH de ma tutrice. Ensuite, une étape = un ZIP = un commit Git : la syntaxe PHP de chaque ZIP est vérifiée (php -l), la version précédente est toujours gardée pour revenir en arrière, et je n'utilise pas SSH sur le site en production. Recette avant ouverture (parcours d'achat, e-mails, factures, TVA), ouverture au public le 11/11/2026, et un guide pratique pour que la cliente gère son site elle-même.",
            },
        ],

        preuves: {
            C: "Vérification et nettoyage de la base reprise après piratage, scripts PHP d'export et d'import pour ne garder que les données saines, pare-feu Wordfence avec limitation des robots, double authentification des comptes administrateurs, honeypot et jeton anti-spam, sauvegardes externes UpdraftPlus, versions numérotées dans Git.",
            D: "Suivi des logs, du trafic de robots et des spams du formulaire de contact (honeypot, jeton, limitation par Wordfence), 404 corrigées par 75 redirections 301, onglet « Anomalies » pour suivre les demandes de la cliente.",
            F: "Rendez-vous client datés, retours tracés et traités un par un, validation de la cliente avant toute modification visible, 164 h relevées et comparées au budget.",
        },

        documents: [],
        images: [
            { src: '/projets/originel/labels.png', alt: "Page des labels avec le sélecteur IGP, AOP, Bio, Label Rouge", caption: 'Page label développée sur mesure' },
            { src: '/projets/originel/carte-territoires.png', alt: "Carte interactive des territoires", caption: 'Carte interactive des territoires' },
        ],
        codeBlocks: [],
        competences: ['C', 'D', 'F'],
    },

    // ============================================================
    // 02 — SITE DE LA PSYCHOLOGUE (stage)
    // ============================================================
    {
        num: '02',
        category: 'Stage 2ᵉ année',
        cadre: 'stage2',
        periode: 'dates à préciser',
        title: 'Site de Julie Bastien',
        subtitle: 'Site vitrine en Astro, déployé automatiquement',
        contribution: "Développement du site en Astro, mise en place de l'hébergement sur Cloudflare avec un déploiement automatique depuis GitHub, et audit d'accessibilité WCAG.",
        date: 'Stage chez Lernumérique',
        duration: 'À préciser',
        location: 'Lernumérique, Strasbourg',
        role: 'Développeur stagiaire',
        shortDescription: "Site vitrine pour une psychologue, développé en Astro hors de WordPress, hébergé sur Cloudflare avec déploiement automatique depuis GitHub, et audité pour l'accessibilité (WCAG).",
        longDescription: "Site vitrine réalisé pendant mon stage pour une psychologue. C'est mon projet de développement web en dehors de WordPress : le site est écrit avec le framework Astro, versionné sur GitHub et publié automatiquement sur Cloudflare à chaque mise à jour. Une attention particulière a été portée à l'accessibilité, avec un audit selon les règles WCAG.",
        stack: ['Astro', 'HTML', 'CSS', 'JavaScript', 'GitHub', 'Cloudflare'],
        slug: 'site-psychologue',
        featured: true,
        liveUrl: null,
        githubUrl: null,

        sections: [
            {
                title: 'Un site hors WordPress',
                content: "Le site est développé avec Astro, un framework qui génère des pages HTML statiques : elles sont rapides à charger et n'ont pas de base de données ni d'administration exposée à protéger. C'est un bon complément à mes projets WordPress.",
                image: {
                    src: '/projets/psychologue/avant.png',
                    alt: "Ancien site de la psychologue",
                    caption: "Avant : l'ancien site"
                },
            },
            {
                title: 'Déploiement automatique',
                content: "Le code est versionné sur GitHub, et Cloudflare publie automatiquement le site à chaque modification poussée. Il n'y a aucune copie manuelle de fichiers : la version en ligne est toujours celle du dépôt.",
                image: {
                    src: '/projets/psychologue/apres.png',
                    alt: "Nouveau site de la psychologue en Astro",
                    caption: "Après : le nouveau site en Astro"
                },
            },
            {
                title: 'Accessibilité',
                content: "Un site de psychologue doit être utilisable par tous. J'ai réalisé un audit d'accessibilité selon les règles WCAG (le référentiel international dont s'inspire le RGAA en France).",
                image: {
                    src: '/projets/psychologue/plan-du-site.png',
                    alt: "Plan du site interactif avec la liste des pages",
                    caption: "Plan du site : chaque page reste accessible par une liste claire"
                },
            },
        ],

        preuves: {
            E: "Création du site vitrine de la psychologue, publié en ligne, avec un audit d'accessibilité WCAG.",
            G: "Mise à disposition du site sur Cloudflare avec un déploiement automatique depuis GitHub à chaque mise à jour.",
        },
        documents: [],
        images: [],
        codeBlocks: [],
        competences: ['E', 'G'],
    },

    // ============================================================
    // 03 — JOBSECU (stage 1re année)
    // ============================================================
    {
        num: '03',
        category: 'Stage 1ʳᵉ année',
        cadre: 'stage1',
        periode: '27/04/26 → 10/07/26',
        title: 'Jobsecu',
        subtitle: 'Import automatisé d\'un catalogue EPI vers WooCommerce',
        contribution: "Analyse du besoin et du Google Sheet du client, architecture (PDF → IA → règles métier → Sheets → CSV), développement complet du back Laravel et du front Vue 3, intégration des API Claude et Google Sheets, moteur de règles métier et documentation. Le client a fourni le catalogue, les PDF et les décisions métier.",
        date: 'Juillet 2026',
        duration: 'Développement du 06/07 au 08/07/2026',
        location: 'Lernumérique, Strasbourg',
        role: 'Développeur stagiaire full-stack',
        shortDescription: "Outil qui lit les fiches techniques PDF des fournisseurs, en extrait les données avec une IA, remplit le catalogue Google Sheets du client et génère le CSV d'import WooCommerce.",
        longDescription: "Jobsecu vend des équipements de protection individuelle (chaussures de sécurité, casques, gants…) et migre son catalogue vers WooCommerce. La saisie à la main prenait environ 15 minutes par produit, soit plus de 47 heures, avec un risque d'erreur sur des données de sécurité (normes, type de coquille). J'ai développé un outil qui automatise cette saisie sans écraser ce que le client a déjà rempli : 262 fiches PDF traitées avec l'API Claude pour 0,12 $ au total, puis la préparation de l'import de 289 produits.",
        stack: ['Laravel', 'PHP 8.3', 'Vue 3', 'Vite', 'API Claude', 'Google Sheets API', 'JWT'],
        slug: 'jobsecu',
        featured: true,
        liveUrl: null,
        githubUrl: null,

        sections: [
            {
                title: 'Le principe',
                content: "L'utilisateur glisse les PDF dans l'interface. Le texte est extrait, l'IA (Claude Haiku, environ 0,001 € par fiche) le transforme en données structurées, puis un moteur de règles métier écrit en PHP décide des valeurs finales. Le résultat est écrit dans le Google Sheet du client, cellule par cellule, avec une couleur pour ce qui est trouvé, manquant ou douteux. Pas de base de données : le Google Sheet reste la source de vérité, c'est l'outil habituel du client.",
                image: {
                    src: '/projets/jobsecu/interface.png',
                    alt: "Interface Jobsecu : zone de dépôt des PDF et choix de l'onglet Google Sheets",
                    caption: "L'interface : on glisse les fiches PDF, l'API Claude est connectée"
                },
            },
            {
                title: 'L\'IA lit, le code décide',
                content: "Les règles métier sont codées une fois en PHP et non confiées à l'IA : le résultat est donc toujours le même pour une même fiche. Exemple : déduire le genre à partir de la plage de pointures.",
                code: {
                    title: 'RulesEngine — genre selon les pointures',
                    description: "Trois petites fonctions pures, faciles à tester et à expliquer.",
                    language: 'php',
                    code: `private function genreFemme(?int $min): string
{
    return ($min !== null && $min <= 38) ? 'Femme' : '';
}

private function genreHomme(?int $max): string
{
    return ($max !== null && $max >= 43) ? 'Homme' : '';
}

private function genreMixte(?int $min, ?int $max): string
{
    return ($min !== null && $max !== null && $min <= 38 && $max >= 43) ? 'Mixte' : '';
}`
                },
            },
            {
                title: 'Ne jamais écraser les données du client',
                content: "Au début, l'écriture remplaçait des cellules déjà saisies par le client (URL, catégorie). Je suis passé de values.update à batchUpdate, qui agit cellule par cellule : une cellule n'est écrite que si l'IA a trouvé une valeur, et les colonnes saisies par le client ne sont jamais touchées.",
                code: {
                    title: 'Écriture cellule par cellule',
                    description: "Un seul appel à l'API pour toutes les modifications.",
                    language: 'php',
                    code: `foreach ($colonnes as $index => $lettre) {
    $valeur = $valeurs[$index] ?? '';

    // Ne jamais écrire dans les colonnes A à J (saisies par le client)
    if ($this->lettreVersIndex($lettre) < 10) continue;

    // Ne pas écraser si Claude n'a rien trouvé
    if ($valeur === '' || $valeur === null) continue;

    $requests[] = [ 'updateCells' => [ /* valeur + fond vert */ ] ];
}
// Un seul appel : POST .../spreadsheets/{id}:batchUpdate`
                },
            },
            {
                title: 'Authentification Google sans SDK',
                content: "Le SDK Google pèse plusieurs centaines de Mo. J'ai construit et signé moi-même le jeton JWT du compte de service (RS256) pour obtenir un jeton d'accès OAuth 2. Côté habilitations, le compte de service n'a accès qu'au seul Sheet partagé avec lui, et les identifiants restent hors du dépôt Git.",
                code: {
                    title: 'Signature du JWT',
                    description: "openssl_sign signe l'en-tête et les informations avec la clé privée du compte de service.",
                    language: 'php',
                    code: `$toSign = $header . '.' . $claim;
openssl_sign($toSign, $signature, $credentials['private_key'], 'SHA256');
$jwt = $toSign . '.' . base64_encode($signature);

$response = Http::asForm()->post('https://oauth2.googleapis.com/token', [
    'grant_type' => 'urn:ietf:params:oauth:grant-type:jwt-bearer',
    'assertion'  => $jwt,
]);`
                },
            },
            {
                title: 'Registre des incidents',
                content: "Neuf problèmes réels diagnostiqués et résolus, dont : erreur SSL cURL 60 sous MAMP (contournement en local uniquement, correctif propre avec cacert.pem prévu avant tout déploiement), fichier .xlsx refusé par l'API Sheets (conversion en Google Sheets natif), JSON renvoyé entouré de Markdown (nettoyage avant json_decode), caractères UTF-8 invalides dans certains PDF, lignes parasites dans le CSV.",
            },
            {
                title: 'Tests, documentation et suite',
                content: "Tests manuels progressifs avec des commandes Artisan dédiées (test:pdf, test:sheets), puis sur des PDF réels de cinq fournisseurs, y compris des cas limites (fiche en allemand, accessoires, encodage défectueux). Documentation : README, documentation technique, guide utilisateur et dictionnaire de données. Phase 2 prévue : déploiement avec un certificat SSL valide, authentification et tests automatisés.",
                image: {
                    src: '/projets/jobsecu/export-csv.png',
                    alt: "Guide d'utilisation et bouton d'export CSV WooCommerce",
                    caption: "Le guide intégré et l'export CSV pour WooCommerce"
                },
            },
        ],

        documents: [],
        images: [],
        codeBlocks: [],
        preuves: {
            D: "Registre de neuf incidents réels diagnostiqués et résolus (SSL, fichier refusé par l'API, JSON mal formé, encodage, écrasement de données), et traitement des demandes d'évolution du client.",
            H: "Apprentissage autonome de l'API Claude, de l'API Google Sheets et d'OAuth 2 avec JWT signé à la main, documentation réutilisable pour d'autres catalogues.",
        },
        competences: ['D', 'H'],
    },

    // ============================================================
    // 04 — LERNEURO (stage 1re année)
    // ============================================================
    {
        num: '04',
        category: 'Stage 1ʳᵉ année',
        cadre: 'stage1',
        periode: '27/04/26 → 10/07/26',
        title: 'LerNeuro',
        subtitle: 'Plateforme de pré-bilan neurodéveloppemental',
        contribution: "Authentification côté interface (connexion, inscription en 2 étapes patient / professionnel, contrôle du numéro RPPS), limite de 2 tests gratuits, navigation selon le rôle, page profil reliée à l'API, migrations et route PATCH /api/me côté Laravel, refonte de la fiche patient côté pro, documentation (README, API.md, FRONTEND.md) et tests Postman. J'ai utilisé un assistant IA pour accélérer l'écriture et le débogage ; chaque modification a été relue, intégrée et testée par moi.",
        date: 'Avril → Juillet 2026',
        duration: '11 semaines',
        location: 'Lernumérique, Strasbourg',
        role: 'Développeur stagiaire (Vue 3 et API Laravel)',
        shortDescription: "Application web de pré-bilan pour personnes neuroatypiques : questionnaires, scores automatiques, espaces patient et professionnel, API Laravel sécurisée.",
        longDescription: "Lernumérique accompagne des personnes neuroatypiques. LerNeuro permet de passer des questionnaires structurés (TDAH, TSA, sensoriel, émotions, addictions), calcule les scores automatiquement et produit des synthèses lisibles par des professionnels de santé. L'application traite des données de santé : la sécurité et le RGPD sont prioritaires. Ce n'est pas un outil de diagnostic, il oriente vers un professionnel.",
        stack: ['Vue 3', 'TypeScript', 'Vue Router', 'Pinia', 'Vite', 'Laravel', 'Sanctum', 'MySQL'],
        slug: 'lerneuro',
        featured: true,
        liveUrl: null,
        githubUrl: null,

        sections: [
            {
                title: 'Contexte',
                content: "Deux types d'utilisateurs : les patients (passation de tests, historique, objectifs personnels) et les professionnels de santé (suivi des patients, assignation de tests, notes cliniques). Le projet est mené avec une psychologue clinicienne partenaire, et une feuille de route prévoit un abonnement pour les professionnels.",
                image: {
                    src: '/lerneuro/images/accueil.png',
                    alt: "Page d'accueil de LerNeuro",
                    caption: "Page d'accueil de l'application"
                },
            },
            {
                title: 'Limiter les tests gratuits',
                content: "Un visiteur sans compte peut passer 2 tests gratuits, puis la création d'un compte devient obligatoire. La limite est définie dans le fichier .env : la changer ne demande aucune modification du code. Limite assumée : le compteur est dans localStorage, donc contournable ; un contrôle côté serveur sera nécessaire si l'enjeu devient réel.",
                image: {
                    src: '/lerneuro/images/testtdah.png',
                    alt: "Questionnaire de dépistage TDAH en cours",
                    caption: "Passation d'un questionnaire"
                },
                code: {
                    title: 'useGuestTests.ts',
                    description: "Un utilisateur connecté n'est jamais limité. Pour un visiteur, on compare le nombre de tests terminés à la limite du .env.",
                    language: 'typescript',
                    code: `function checkSubmitPermission() {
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
}`
                },
            },
            {
                title: 'Deux rôles : patient et professionnel',
                content: "Avant chaque changement de page, une garde de navigation vérifie le rôle : un patient qui tente d'ouvrir une page réservée aux professionnels est redirigé. Cette garde améliore l'expérience mais ne remplace pas la sécurité : le rôle est lu dans localStorage, donc modifiable. C'est pourquoi les routes de l'API sont protégées séparément par auth:sanctum.",
                code: {
                    title: 'router/index.ts',
                    description: "Chaque route déclare ses exigences dans meta (requiresPro, requiresNotPro).",
                    language: 'typescript',
                    code: `router.beforeEach((to, from, next) => {
  const isPro = localStorage.getItem('lerneuro_ispro') === 'true'

  // Page réservée aux pros
  if (to.meta.requiresPro && !isPro) {
    next({ path: '/settings', query: { message: 'pro_required' } })
    return
  }

  // Page inutile si déjà pro
  if (to.meta.requiresNotPro && isPro) {
    next({ path: '/dashboard' })
    return
  }

  next()
})`
                },
            },
            {
                title: 'API Laravel : modifier son profil',
                content: "La route PATCH /api/me ne prend pas d'identifiant : l'utilisateur vient du jeton Sanctum, donc chacun ne peut modifier que son propre compte. Seuls les champs autorisés sont retenus, si bien que le rôle ou la vérification RPPS ne peuvent pas être changés par ce biais. Tests réalisés avec Postman et vérifiés dans phpMyAdmin.",
                image: {
                    src: '/lerneuro/images/dashboard.png',
                    alt: "Tableau de bord de LerNeuro",
                    caption: "Tableau de bord"
                },
                code: {
                    title: 'AuthController.php — update()',
                    description: "Validation, unicité de l'e-mail en ignorant l'utilisateur lui-même, et liste blanche des champs modifiables.",
                    language: 'php',
                    code: `public function update(Request $request)
{
    $user = $request->user();

    $request->validate([
        'name'   => 'sometimes|required|string|max:255',
        'email'  => 'sometimes|required|string|email|unique:users,email,' . $user->id,
        'phone'  => 'nullable|string|max:20',
        'avatar' => 'nullable|string',
    ]);

    $user->update($request->only(['name', 'email', 'phone', 'avatar']));

    return response()->json($user);
}`
                },
            },
            {
                title: 'Incidents résolus',
                content: "Une inscription « professionnel » était enregistrée comme « patient » : en lisant le contrôleur, j'ai trouvé que register() ne validait ni n'enregistrait le rôle, donc la valeur par défaut de la migration s'appliquait. Autres pannes diagnostiquées : barre latérale absente après connexion (computed non réactif sur localStorage), variables CSS inopérantes dans un style scoped, photos de profil trop lourdes (redimensionnement et compression dans le navigateur avec l'API Canvas).",
            },
            {
                title: 'Bilan et suite',
                content: "Le service d'authentification et de profil fonctionne de bout en bout, en local. Avant une mise en ligne : APP_DEBUG=false, HTTPS, CORS et Sanctum durcis, migration vers l'API des données encore gardées dans localStorage, et tests automatisés.",
            },
        ],

        documents: [
            { label: 'Cahier des charges', file: '/lerneuro/docs/cahier-des-charges.pdf', type: 'pdf', description: 'Cahier des charges du projet' },
        ],

        images: [],
        codeBlocks: [],
        preuves: {
            G: "Service d'inscription, de connexion et de profil utilisable de bout en bout (Vue 3 + API Laravel Sanctum), parcours visiteur limité à 2 tests, tests Postman, documentation utilisateur FRONTEND.md.",
            H: "Montée en compétences en situation réelle sur Vue 3, TypeScript et Laravel, prise en compte des exigences RGPD des données de santé, documentation technique de passation.",
        },
        competences: ['G', 'H'],
    },

]

// Helper pour trouver un projet par son slug
export const getProjectBySlug = (slug) => {
    return projects.find(p => p.slug === slug)
}
