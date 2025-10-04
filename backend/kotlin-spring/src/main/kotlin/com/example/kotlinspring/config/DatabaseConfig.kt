package com.example.kotlinspring.config

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.boot.CommandLineRunner
import org.springframework.beans.factory.annotation.Autowired
import com.example.kotlinspring.repository.UserRepository
import com.example.kotlinspring.model.User

@Configuration
class DatabaseConfig {

    @Bean
    fun initDatabase(userRepository: UserRepository): CommandLineRunner {
        return CommandLineRunner {
            println("🚀 Initializing H2 Database...")
            println("📊 H2 Console available at: http://localhost:8081/h2-console")
            println("🔗 JDBC URL: jdbc:h2:mem:testdb")
            println("👤 Username: sa")
            println("🔑 Password: (empty)")
            
            // Create some sample data
            if (userRepository.count() == 0L) {
                println("📝 Creating sample users...")
                userRepository.save(User("John Doe", "john@example.com"))
                userRepository.save(User("Jane Smith", "jane@example.com"))
                println("✅ Sample data created!")
            } else {
                println("📋 Database already has ${userRepository.count()} users")
            }
        }
    }
}
