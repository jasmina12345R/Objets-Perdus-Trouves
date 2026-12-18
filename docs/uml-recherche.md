@startuml

left to right direction

actor "Utilisateur / Visiteur" as User

rectangle "Objets-Perdus-Trouves" {

  usecase "Rechercher un objet" as UC1

  usecase "Filtrer par mot-clÃ© (q)" as UC2

  usecase "Filtrer par catÃ©gorie" as UC3

  usecase "Filtrer par couleur" as UC4

  usecase "Filtrer par type\\n(perte / trouvaille)" as UC5

  usecase "Filtrer par statut" as UC6

  usecase "Filtrer par date" as UC7

  usecase "Consulter les rÃ©sultats" as UC8

  usecase "Afficher 'Aucun rÃ©sultat'" as UC9

  usecase "Afficher erreur\\n(400 / 500)" as UC10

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

