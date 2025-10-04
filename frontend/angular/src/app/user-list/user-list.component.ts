import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../services/user.service';
import { User, CreateUserRequest } from '../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  users: User[] = [];
  newUser: CreateUserRequest = { name: '', email: '' };
  editingUser: User | null = null;
  isLoading = false;
  error: string | null = null;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.error = null;
    this.userService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to load users';
        this.isLoading = false;
        console.error('Error loading users:', err);
      }
    });
  }

  createUser(): void {
    if (!this.newUser.name || !this.newUser.email) {
      this.error = 'Name and email are required';
      return;
    }

    this.isLoading = true;
    this.error = null;
    this.userService.createUser(this.newUser).subscribe({
      next: (user) => {
        this.users.push(user);
        this.newUser = { name: '', email: '' };
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to create user';
        this.isLoading = false;
        console.error('Error creating user:', err);
      }
    });
  }

  startEdit(user: User): void {
    this.editingUser = { ...user };
  }

  updateUser(): void {
    if (!this.editingUser) return;

    this.isLoading = true;
    this.error = null;
    this.userService.updateUser(this.editingUser.id, this.editingUser).subscribe({
      next: (updatedUser) => {
        const index = this.users.findIndex(u => u.id === updatedUser.id);
        if (index !== -1) {
          this.users[index] = updatedUser;
        }
        this.editingUser = null;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to update user';
        this.isLoading = false;
        console.error('Error updating user:', err);
      }
    });
  }

  cancelEdit(): void {
    this.editingUser = null;
  }

  deleteUser(user: User): void {
    if (!confirm(`Are you sure you want to delete ${user.name}?`)) {
      return;
    }

    this.isLoading = true;
    this.error = null;
    this.userService.deleteUser(user.id).subscribe({
      next: () => {
        this.users = this.users.filter(u => u.id !== user.id);
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to delete user';
        this.isLoading = false;
        console.error('Error deleting user:', err);
      }
    });
  }
}
