# Réponses aux questions sur le TDD

**1.** En une ou deux phrases, expliquez le principe du TDD et ses trois étapes clés. *(5 pts)*

Le TDD (Test-Driven Development) est une méthodologie de dévelopement mettant l'accent sur l'écriture de tests avant le code de production afin de définir et garantir le comportement attendu du logiciel. Les trois étapes clés sont :

- Red : Écrire un test qui échoue.
- Green : Écrire le code minimum nécessaire pour faire passer le test.
- Refactor : Améliorer le code tout en s'assurant que les tests passent toujours

**2.** Citez deux avantages concrets du TDD. *(5 pts)*

- Anticipation des comportements : Le TDD permet de définir clairement les attentes et les comportements du code avant même de l'écrire, ce qui réduit les erreurs et les malentendus.

- Code plus maintenable : En écrivant des tests unitaires dès le départ, le TDD facilite la maintenance et l'évolution du code, car les tests servent de filet de sécurité lors des modifications.

**3.** Quelle est la différence entre un fake et un stub ? Donnez un exemple rapide. *(5 pts)*

La différence principale entre un fake et un stub réside dans leur complexité et leur usage. Un stub est une implémentation simplifiée d'une dépendance qui retourne des valeurs prédéfinies pour les tests, tandis qu'un fake est une version plus complète et fonctionnelle d'une dépendance, souvent utilisée pour simuler un comportement réel. Par exemple, un stub pourrait être une fonction qui retourne toujours "42" lorsqu'elle est appelée, tandis qu'un fake pourrait être une base de données en mémoire qui stocke et récupère des données comme une vraie base de données.

**4.** Expliquez en quelques lignes comment vous intégreriez ces tests dans un pipeline CI/CD

Pour intégrer les tests dans un pipeline CI/CD, je configurerais le pipeline pour qu'il exécute automatiquement les tests unitaires à chaque commit ou pull request. Cela impliquerait d'ajouter une étape dans le pipeline qui installe les dépendances, compile le code si nécessaire, puis lance la suite de tests. Si tous les tests passent, le pipeline peut continuer vers les étapes suivantes, comme le déploiement. En cas d'échec des tests, le pipeline s'arrêterait et notifierait l'équipe de développement pour corriger les erreurs avant de poursuivre.