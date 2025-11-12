import { Component, OnInit } from '@angular/core';
import { Contact } from '../contact.module';
import { ContactService } from '../contact.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-list-component',
  imports: [CommonModule],
  templateUrl: './contact-list-component.component.html',
  styleUrl: './contact-list-component.component.scss'
})
export class ContactListComponentComponent implements OnInit {
  contacts:Contact[]=[];
  constructor(private contactService:ContactService){}

  ngOnInit() {
    this.contactService.contact$.subscribe(data=>{
      this.contacts=data;
    });
  }
  supprimerContact(id: number) {
  this.contactService.deleteContact(id);
}



}
