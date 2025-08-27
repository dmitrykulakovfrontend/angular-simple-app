import { Component, signal, effect, WritableSignal } from '@angular/core';
import { User, MOCK_USERS, UserFilter } from './user.types';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.less',
})
export class UsersComponent {
  users: User[] = MOCK_USERS;
  filteredUsers: User[] = this.users;
  filter: WritableSignal<UserFilter> = signal({
    name: '',
    active: 'all',
  });
  selectedUser: User | null = null;
  constructor() {
    effect(() => {
      console.log('filter changed to:', this.filter());
      this.filterUsers();
    });
  }
  onSelect(user: User): void {
    if (this.selectedUser === user) {
      this.selectedUser = null;
    } else this.selectedUser = user;
  }
  updateNameFilter(value: string) {
    this.filter.set({ ...this.filter(), name: value });
  }
  updateActiveFilter(value: string) {
    this.filter.set({ ...this.filter(), active: value });
  }
  filterUsers() {
    const filter = this.filter();
    const filteredByName = this.users.filter((user) => {
      return user.name.toLowerCase().includes(filter.name.toLowerCase());
    });
    const filteredByActive = filteredByName.filter((user) => {
      switch (filter.active) {
        case 'all':
          return true;
        case 'active':
          return user.active === true;
        case 'notActive':
          return user.active === false;
        default:
          return true;
      }
    });
    this.filteredUsers = filteredByActive;
  }
}
