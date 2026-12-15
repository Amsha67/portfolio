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
        contribution: "Vérification de la base reprise, import des 299 produits, paramétrage de WooCommerce et des extensions de sécurité, tests, déploiement sur OVH et documentation. Une grande partie du code de l'extension et du thème a été proposée par une IA (Claude) : mon travail a été de cadrer, choisir, tester, intégrer, déployer et comprendre ce code. La mise en production et les tests de paiement ont été faits par la cliente.",
        date: 'Octobre 2026 → en cours',
        duration: '164 h au 18/11/2026',
        location: 'Lernumérique, Strasbourg',
        role: 'Développeur stagiaire WordPress / WooCommerce',
        shortDescription: "Reconstruction complète d'une boutique de produits du terroir après un piratage : 299 produits, 6 classements sur mesure, référencement conservé. Site ouvert le 11/11/2026.",
        longDescription: "Originel vend en ligne des produits du terroir sous signe officiel de qualité (AOP, IGP, Label Rouge, bio…). L'ancien site WordPress avait été piraté : la cliente a choisi de reconstruire entièrement le site. J'ai repris la base déjà nettoyée, vérifié qu'il ne restait rien de suspect, importé le catalogue dans un nouveau site, puis construit et mis en ligne la nouvelle boutique avec ma tutrice et la cliente.",
        stack: ['WordPress', 'WooCommerce', 'PHP 8', 'JavaScript', 'MySQL', 'Git', 'OVH / SSH'],
        slug: 'originel',
        featured: true,
        liveUrl: 'https://produits-origine.com',
        githubUrl: null,

        sections: [
            {
                title: 'Contexte et objectifs',
                content: "Le cahier des charges, rédigé par ma tutrice, fixait six objectifs : informer tous les publics sur les labels, valoriser labels et médailles, mettre en avant producteurs et terroirs, vendre simplement (y compris sur téléphone), avoir un site sain et sauvegardé que la cliente modifie elle-même, et garder le référencement de l'ancien site.",
            },
            {
                title: 'Vérifier la base avant de la réutiliser',
                content: "Avant tout import, j'ai écrit des requêtes SQL d'inventaire et de contrôle sur la base reprise : code injecté dans les produits, comptes administrateurs, doublons de métadonnées, variations orphelines, extensions de l'ancien site à ne pas réinstaller. J'ai appris le SQL appliqué à WordPress à cette occasion.",
            },
            {
                title: 'Des données enfin structurées',
                content: "Dans l'ancien site, le label ou la médaille était écrit dans le titre du produit (« … AOP Médaille d'or 2026 »), donc impossible à filtrer. Un script de conversion a séparé le nom court, les labels et les médailles, et j'ai déclaré six classements (taxonomies) attachés aux produits WooCommerce. Ajouter un classement revient à ajouter une ligne au tableau.",
                code: {
                    title: 'Les 6 classements des produits',
                    description: "Une boucle déclare chaque taxonomie au moment du hook init. public => true crée une page publique par valeur (par exemple /label/aop/), utile pour le référencement.",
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
                title: 'Répondre aux demandes de la cliente',
                content: "Après chaque rendez-vous (21/10, 27/10, 28/10, 04/11, 09/11), les retours sont notés dans l'onglet « Anomalies » du tableau de suivi : numéro, zone, constat, proposition, statut, décision. Exemple : la cliente voulait afficher la date de durabilité minimale (DDM) de chaque produit. J'utilise les hooks de WooCommerce au lieu de modifier son code, et la saisie est nettoyée puis validée par une expression régulière.",
                code: {
                    title: 'Un champ DDM dans la fiche produit',
                    description: "Seule une valeur AAAA-MM avec un mois de 01 à 12 est enregistrée. Le nonce et les droits sont vérifiés par WooCommerce à l'enregistrement.",
                    language: 'php',
                    code: `// originel/ddm.php
const ORIGINEL_DDM = '_originel_ddm';   // métadonnée « AAAA-MM »

function originel_ddm_lisible(string $valeur): string
{
    if (!preg_match('/^(\\d{4})-(0[1-9]|1[0-2])$/', $valeur, $m)) {
        return '';
    }
    return date_i18n('F Y', mktime(0, 0, 0, (int) $m[2], 1, (int) $m[1]));
}

// Enregistrer la valeur quand on sauvegarde le produit
add_action('woocommerce_admin_process_product_object', function (WC_Product $produit) {
    if (isset($_POST[ORIGINEL_DDM])) {
        $valeur = sanitize_text_field(wp_unslash($_POST[ORIGINEL_DDM]));
        $produit->update_meta_data(ORIGINEL_DDM, originel_ddm_lisible($valeur) !== '' ? $valeur : '');
    }
});`
                },
            },
            {
                title: 'Sécurité, sauvegardes et référencement',
                content: "Sauvegardes automatiques UpdraftPlus (base chaque jour, gardée 14 jours ; fichiers chaque semaine), pare-feu Wordfence avec double authentification des comptes administrateurs, anti-spam, bandeau de cookies. Côté référencement : 75 redirections des anciennes adresses pour ne pas perdre Google, données structurées, 43 descriptions de catégories, et une note PageSpeed mobile passée de 58 à 68 (images en WebP, préchargement, cache).",
            },
            {
                title: 'Déploiement et mise en service',
                content: "Développement sur un site local, puis copie complète sur l'hébergement OVH en SSH avec WP-CLI le 05/11. Ensuite, une étape = un ZIP = un commit Git, avec vérification de la syntaxe PHP (php -l) avant chaque envoi et le ZIP précédent gardé pour revenir en arrière. Recette avant ouverture (parcours d'achat, e-mails, factures, TVA), ouverture au public le 11/11/2026, et un guide pratique pour que la cliente gère son site elle-même.",
            },
            {
                title: 'Suivi du projet',
                content: "Le temps est relevé chaque jour dans un tableau de suivi : 164 heures sur 20 jours au 18/11/2026, comparées au budget estimé. Chaque nouveau visuel est d'abord construit caché, présenté à la cliente dans un dossier de validation, puis activé. Le projet continue : pages de label, espace « Mon compte » et nettoyage du code avant la version 1.",
            },
        ],

        documents: [],
        images: [],
        codeBlocks: [],
        competences: ['C', 'D', 'E', 'F', 'G', 'H'],
    },

    // ============================================================
    // 02 — LERNEURO (stage 1re année)
    // ============================================================
    {
        num: '02',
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
        competences: ['C', 'D', 'E', 'F', 'G', 'H'],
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
        longDescription: "Jobsecu vend des équipements de protection individuelle (chaussures de sécurité, casques, gants…) et migre un catalogue d'environ 190 produits vers WooCommerce. La saisie à la main prenait environ 15 minutes par produit, soit plus de 47 heures, avec un risque d'erreur sur des données de sécurité (normes, type de coquille). J'ai développé un outil qui automatise cette saisie sans écraser ce que le client a déjà rempli.",
        stack: ['Laravel', 'PHP 8.3', 'Vue 3', 'Vite', 'API Claude', 'Google Sheets API', 'JWT'],
        slug: 'jobsecu',
        featured: true,
        liveUrl: null,
        githubUrl: null,

        sections: [
            {
                title: 'Le principe',
                content: "L'utilisateur glisse les PDF dans l'interface. Le texte est extrait, l'IA (Claude Haiku, environ 0,001 € par fiche) le transforme en données structurées, puis un moteur de règles métier écrit en PHP décide des valeurs finales. Le résultat est écrit dans le Google Sheet du client, cellule par cellule, avec une couleur pour ce qui est trouvé, manquant ou douteux. Pas de base de données : le Google Sheet reste la source de vérité, c'est l'outil habituel du client.",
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
            },
        ],

        documents: [],
        images: [],
        codeBlocks: [],
        competences: ['C', 'D', 'E', 'F', 'G', 'H'],
    },

    // ============================================================
    // 04 — CPXCP (réalisation personnelle)
    // ============================================================
    {
        num: '04',
        category: 'Réalisation personnelle',
        cadre: 'perso',
        periode: '2026 → 28/10/26 (début à préciser)',
        title: 'cpxcp',
        subtitle: 'Site vitrine WordPress, de la création à la maintenance',
        contribution: "Projet mené seul pour un client : recueil et tri des besoins, choix techniques, installation chez Hostinger, thème enfant (shortcodes PHP, CSS, JavaScript), formulaires sécurisés, tests, déploiement de chaque version, gestion des incidents, SMTP et référencement. Le client a fourni les contenus et validé les étapes. Un assistant IA m'a aidé à concevoir et écrire le code, que j'ai relu, testé et intégré.",
        date: '2026',
        duration: 'Site validé le 28/10/2026, maintenance en novembre',
        location: 'Strasbourg',
        role: 'Conception, développement et maintenance',
        shortDescription: "Site vitrine de 12 pages de prestations pour une entreprise de nettoyage strasbourgeoise (ex-Clean & CO) : formulaires de devis et de recrutement sécurisés, SEO local, client autonome.",
        longDescription: "Cleaning Power & Check Power est une entreprise de nettoyage et de services à Strasbourg, pour les professionnels et les particuliers. Elle n'avait pas de site. J'ai conçu, mis en ligne et je maintiens sa vitrine : 12 pages de prestations, demandes de devis et candidatures en ligne, conformité RGPD et référencement local.",
        stack: ['WordPress', 'Astra (thème enfant)', 'Elementor', 'PHP', 'CSS', 'JavaScript', 'Hostinger'],
        slug: 'cpxcp',
        featured: true,
        liveUrl: 'https://cpxcp.com',
        githubUrl: null,

        sections: [
            {
                title: 'Contexte et objectifs',
                content: "Objectifs : un site professionnel et responsive au design premium (fond sombre, accent vert néon), 12 pages de prestations (5 pour les professionnels, 7 pour les particuliers), des formulaires de devis et de recrutement avec envoi de CV, le respect du RGPD, une bonne visibilité sur Google à Strasbourg, et un client autonome pour modifier ses textes.",
                image: {
                    src: '/clean-co/images/accueil.png',
                    alt: "Page d'accueil du site cpxcp",
                    caption: "Page d'accueil du site"
                },
            },
            {
                title: 'Un formulaire public bien protégé',
                content: "Un formulaire est une porte d'entrée pour les robots et les attaques. Le formulaire de devis est protégé en plusieurs couches : jeton anti-falsification (nonce, contre le CSRF), champ piège anti-robot, nettoyage, validation côté serveur et limite de 5 envois par tranche de 10 minutes et par adresse IP (IP hachée, pour ne pas la stocker en clair).",
                code: {
                    title: 'devis.php (extrait)',
                    description: "La validation du navigateur se contourne : tout est revérifié côté serveur.",
                    language: 'php',
                    code: `// 1. Nonce : le formulaire vient bien de notre page
if ( ! wp_verify_nonce( sanitize_text_field( cp_devis_champ( 'cp_devis_nonce' ) ), 'cp_devis_submit' ) ) {
    cp_devis_redirect( 'expire' );
}
// 2. Champ piège : un robot l'a rempli, on lui fait croire que c'est envoyé
if ( cp_devis_champ( 'cp_website' ) !== '' ) {
    cp_devis_redirect( 'ok' );
}
// 3. Nettoyage puis validation côté serveur
$email  = sanitize_email( cp_devis_champ( 'cp_email' ) );
$valide = $nom !== '' && mb_strlen( $nom ) <= 100
    && is_email( $email )
    && in_array( $type, array( 'b2b', 'b2c' ), true )
    && isset( $_POST['cp_rgpd'] );
// 4. Limite : 5 demandes par tranche de 10 minutes et par IP
$cle    = 'cp_devis_' . md5( $ip . wp_salt() );
$envois = (int) get_transient( $cle );
if ( $envois >= 5 ) {
    cp_devis_redirect( 'limite' );
}
set_transient( $cle, $envois + 1, 10 * MINUTE_IN_SECONDS );`
                },
            },
            {
                title: 'Incident : la page blanche du 24/10',
                content: "Le site affichait une page blanche, mais le cache masquait la panne et le journal d'erreurs PHP ne montrait rien. Diagnostic : le dossier des thèmes avait disparu du serveur. Solution : restauration complète depuis la sauvegarde de l'hébergeur du 20/10, puis vérification des modifications perdues, terminée le 27/10. Ce que j'en retiens : tester avec une adresse qui contourne le cache, et garder chaque version du thème en ZIP pour revenir en arrière.",
            },
            {
                title: 'Rendre le client autonome',
                content: "Une page d'administration « Contenu du site » regroupe environ 280 champs modifiables. La fonction cp_t() cherche d'abord le texte saisi par le client, sinon la valeur réglée dans Elementor, sinon le texte d'origine : un champ vidé par erreur ne laisse jamais de trou sur le site. Un guide client PDF de 13 pages accompagne l'outil.",
                image: {
                    src: '/clean-co/images/service.png',
                    alt: "Page d'une prestation du site cpxcp",
                    caption: "Une page de prestation"
                },
                code: {
                    title: 'cp-contenu.php — cp_t()',
                    description: "Trois niveaux de repli : saisie du client, réglage Elementor, texte d'origine.",
                    language: 'php',
                    code: `function cp_t( $key, $att = null ) {
    $saved = get_option( 'cp_contenu', array() );
    if ( isset( $saved[ $key ] ) && $saved[ $key ] !== '' ) return $saved[ $key ];
    if ( $att !== null && $att !== '' ) return $att;
    return cp_t_origine( $key );
}`
                },
            },
            {
                title: 'Déploiement et maintenance',
                content: "Le thème enfant est livré en ZIP versionné (v2 à v6), avec vérification php -l avant chaque envoi et l'ancienne version gardée en secours, puis purge du cache. En novembre : e-mails des formulaires qui tombaient en spam corrigés par SMTP (13/11), plan de référencement local (Search Console, fiche Google Business) et audit SEO et sécurité (18/11).",
            },
        ],

        documents: [],
        images: [],
        codeBlocks: [],
        competences: ['C', 'D', 'E', 'F', 'G', 'H'],
    },

]

// Helper pour trouver un projet par son slug
export const getProjectBySlug = (slug) => {
    return projects.find(p => p.slug === slug)
}
