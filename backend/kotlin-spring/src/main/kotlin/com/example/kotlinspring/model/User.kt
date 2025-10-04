package com.example.kotlinspring.model

import jakarta.persistence.*

@Entity
@Table(name = "users")
class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null
    
    @Column(nullable = false)
    var name: String = ""
    
    @Column(nullable = false, unique = true)
    var email: String = ""
    
    constructor()
    
    constructor(name: String, email: String) {
        this.name = name
        this.email = email
    }
    
    constructor(id: Long?, name: String, email: String) {
        this.id = id
        this.name = name
        this.email = email
    }
}
