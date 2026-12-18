@startuml

left to right direction

actor "Utilisateur / Visiteur" as User



rectangle "Objets-Perdus-Trouves" {

&#x20; usecase "Rechercher un objet" as UC1

&#x20; usecase "Filtrer par mot-clé (q)" as UC2

&#x20; usecase "Filtrer par catégorie" as UC3

&#x20; usecase "Filtrer par couleur" as UC4

&#x20; usecase "Filtrer par type\\n(perte / trouvaille)" as UC5

&#x20; usecase "Filtrer par statut" as UC6

&#x20; usecase "Filtrer par date" as UC7

&#x20; usecase "Consulter les résultats" as UC8

&#x20; usecase "Afficher 'Aucun résultat'" as UC9

&#x20; usecase "Afficher erreur\\n(400 / 500)" as UC10

}



User --> UC1

User --> UC8



UC1 .> UC2 : <<include>>



UC3 .> UC1 : <<extend>>

UC4 .> UC1 : <<extend>>

UC5 .> UC1 : <<extend>>

UC6 .> UC1 : <<extend>>

UC7 .> UC1 : <<extend>>

UC9 .> UC8 : <<extend>>

UC10 .> UC1 : <<extend>>

@enduml

