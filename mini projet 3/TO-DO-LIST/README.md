# Ma To-Do List

Projet 3 de Programmation Web — ESEN, deuxième année Business Computing.

## Structure

- index.html : interface
- css/style.css : mise en forme responsive
- js/script.js : gestion des tâches
- README.md : présentation

## Utilisation

Ouvrir index.html dans un navigateur. Écrire une tâche puis cliquer sur Ajouter ou appuyer sur Entrée. Cliquer sur une tâche pour la terminer ou la réactiver. Cliquer sur Supprimer pour la retirer. Les boutons Toutes, Actives et Terminées filtrent la liste.

Les tâches sont sauvegardées dans le localStorage du navigateur et restaurées au rechargement de la page.

## Explication

Les tâches sont enregistrées dans un tableau. Chaque tâche contient son texte et un état (false : active, true : terminée). JSON.stringify transforme le tableau en texte pour le stockage et JSON.parse le transforme de nouveau en tableau.

Le formulaire utilise onsubmit pour gérer le bouton et Entrée. return false empêche le rechargement. innerHTML construit les éléments de la liste, puis textContent insère le texte saisi sans l'interpréter comme du HTML. classList.add et classList.remove appliquent ou retirent le style barré.

## Bonus

Le filtrage est réalisé. La modification d'une tâche n'est pas réalisée.
