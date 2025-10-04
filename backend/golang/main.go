package main

import (
	"log"
	"net/http"
	"golang-backend/database"
	"golang-backend/handlers"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {
	err := database.InitDB()
	if err != nil {
		log.Fatal("Failed to initialize database:", err)
	}

	router := gin.Default()

	config := cors.DefaultConfig()
	config.AllowAllOrigins = true
	router.Use(cors.New(config))

	router.GET("/", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{"message": "Go Backend is running!"})
	})

	api := router.Group("/api")
	{
		users := api.Group("/users")
		{
			users.GET("", handlers.GetAllUsers)
			users.GET("/:id", handlers.GetUserByID)
			users.POST("", handlers.CreateUser)
			users.PUT("/:id", handlers.UpdateUser)
			users.DELETE("/:id", handlers.DeleteUser)
		}
	}

	log.Println("Go server is running on port 8084")
	router.Run(":8084")
}
