@startuml
rectangle "Objets-Perdus-Trouves" {
  usecase "Rechercher un objet" as UC1
  usecase "Filtrer par mot-clé (q)" as UC2
  usecase "Filtrer par catégorie" as UC3
  usecase "Filtrer par couleur" as UC4
  usecase "Filtrer par type\n(perte / trouvaille)" as UC5
  usecase "Filtrer par statut" as UC6
  usecase "Filtrer par date" as UC7
  usecase "Consulter les résultats" as UC8
  usecase "Afficher 'Aucun résultat'" as UC9
  usecase "Afficher erreur\n(400 / 500)" as UC10
}
@enduml
