// lib/projets.js — le « loader » des projets
// Rôle : lire tous les fichiers .md du dossier content/projets,
// séparer l'en-tête (les données) du contenu (le texte),
// et transformer le texte Markdown en HTML.

import { parse as lireYaml } from 'yaml'
import MarkdownIt from 'markdown-it'

// 1. Le convertisseur Markdown → HTML
//    html: false  → tout HTML écrit à la main dans un .md est neutralisé (protection XSS)
//    linkify: true → une URL écrite en clair devient un lien cliquable
const md = new MarkdownIt({ html: false, linkify: true })

// 2. Vite lit TOUS les fichiers .md du dossier au moment du build.
//    query '?raw'     → on veut le texte brut du fichier
//    import 'default' → on récupère directement la chaîne de caractères
//    eager: true      → tout est chargé tout de suite (pas d'import asynchrone)
//    Résultat : { '../content/projets/lerneuro.md': '---\ntitre: …', … }
const fichiers = import.meta.glob('../content/projets/*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
})

// 3. Séparer l'en-tête du contenu
//    Un fichier projet commence par un en-tête entre deux lignes « --- ».
//    L'expression régulière capture :
//      (1) ce qu'il y a entre les deux « --- »  → l'en-tête YAML
//      (2) tout ce qui suit                     → le contenu Markdown
function separerEnTete(texte) {
    const resultat = texte.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
    if (!resultat) {
        return { attributes: {}, body: texte } // pas d'en-tête : tout est du contenu
    }
    return { attributes: lireYaml(resultat[1]), body: resultat[2] }
}

// 4. On transforme chaque fichier en un objet projet
function lireProjet(chemin, texte) {
    // Le slug vient du nom du fichier : '../content/projets/lerneuro.md' → 'lerneuro'
    const slug = chemin.split('/').pop().replace('.md', '')

    const { attributes, body } = separerEnTete(texte)

    return {
        slug,
        ...attributes,            // titre, cadre, debut, fin, stack, competences…
        html: md.render(body),    // le contenu converti en HTML
    }
}

// 5. La liste de tous les projets, triée par le champ « ordre »
//    Les fichiers qui commencent par « _ » (le modèle) sont ignorés.
const projets = Object.entries(fichiers)
    .filter(([chemin]) => !chemin.split('/').pop().startsWith('_'))
    .map(([chemin, texte]) => lireProjet(chemin, texte))
    .sort((a, b) => (a.ordre ?? 99) - (b.ordre ?? 99))

// 6. Les fonctions utilisées par les pages
export function getProjets() {
    return projets
}

export function getProjet(slug) {
    return projets.find((projet) => projet.slug === slug)
}
