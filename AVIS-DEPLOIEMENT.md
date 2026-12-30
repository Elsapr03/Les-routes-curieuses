# Avis voyageurs — branche de test

La production n'est pas modifiée. Les pages sont visibles en aperçu, mais les API sont fermées par défaut.

## Avant activation
- Utiliser pour les essais une base D1 distincte de production, liée sous DB, avec le schéma des demandes (db/001-demandes.sql) et la migration db/002-avis.sql. Ne pas utiliser de vraies coordonnées ni créer de faux avis publics. Pour essais contrôlés, utiliser une base dédiée avec dossier de démonstration et masquer l'aperçu par protection d'accès.
- Configurer AVIS_OUVERTS=1 et AVIS_ORIGINE avec l'origine exacte de l'environnement de test (https://... sans slash final), uniquement lorsque DB est isolée et prête. Les protections existantes restent intactes. Aucune variable ni migration n'est automatiquement appliquée.
- Tester la création d'un lien dans Administration > Avis voyageurs, le dépôt, un second dépôt refusé, la modération positive et négative, et l'affichage public. Tester retrait et expiration.
- Ne publier aucun exemple fictif. Pour la production, après validation et autorisation, appliquer la migration, définir les variables pour le domaine réel, vérifier le parcours et la politique de confidentialité. Ne pas ouvrir les commandes ou enlever la protection du site en même temps.
- Processus manuel : traiter tous les avis sous 14 jours ; en cas de refus, informer l'auteur avec le motif ; ne jamais refuser une note négative ; purger les avis et invitations arrivés à échéance au moins quotidiennement, ainsi que les sauvegardes selon la politique applicable. Le lien n'est ni envoyé automatiquement ni visible après création ; renouveler si nécessaire. Les demandes de retrait sont traitées depuis l'administration, et le rapprochement avec le dossier est conservé jusqu'à effacement.
