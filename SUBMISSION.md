Course Finder — Submission

Projet: Course Finder (mini-app)
Auteur: Achille Blanchart
Branche: submission (branche créée pour la remise)

Contenu
- App navigators: Drawer root -> Courses (Tabs -> Stack) + Profile
- Ecrans: CourseList, CourseDetail, Wishlist, Profile
- Exercices additionnels: exemples de Post list/detail, Shop navigator (dans app/screens/Shop)
- Screenshots: screenshot_course_list.png, screenshot_course_detail.png, screenshot_wishlist.png, screenshot_profile.png

Comment lancer
1. Installer dépendances: `npm install`
2. Lancer le serveur: `npx expo start`
3. Ouvrir sur web ou Expo Go

Notes
- Le layout principal est compatible avec `expo-router` (fichier `app/_layout.tsx`). La logique de navigation manuelle se trouve dans `app/index.tsx`.
- Si vous avez des problèmes au démarrage, lancer Metro avec cache vidé: `npx expo start -c`.

Livrables
- Code poussé sur `main` (derniers changements incorporés)
- Branche `submission` avec ce fichier pour la remise

Remarque: si l'enseignant souhaite une Pull Request, créez une PR depuis la branche `submission` vers `main` sur GitHub et joignez ce fichier comme description.
