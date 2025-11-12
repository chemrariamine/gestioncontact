import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Contact } from './contact.module';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private contactsSource = new BehaviorSubject<Contact[]>([]);
  contact$ = this.contactsSource.asObservable();
  private contacts: Contact[]=[];

  addContact(contact:Contact){
    this.contacts.push(contact);
    this.contactsSource.next(this.contacts);
  }
  deleteContact(id: number) {
  this.contacts = this.contacts.filter(c => c.id !== id);
  this.contactsSource.next(this.contacts);
}


  constructor() { }
}
