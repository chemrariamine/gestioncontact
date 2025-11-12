import { Component } from '@angular/core';
import { Contact } from '../contact.module';
import { ContactService } from '../contact.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form-component',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form-component.component.html',
  styleUrl: './contact-form-component.component.scss'
})
export class ContactFormComponentComponent {

  nouveauContact: Contact={
    id:0,
    nom:'',
    email:'',
    
  };
  constructor(private contactService: ContactService){ }

  ajouterContact(){ 
    this.nouveauContact.id= Date.now();
    this.contactService.addContact({...this.nouveauContact});//cree copi independente
    this.nouveauContact={id:0 , nom:'', email:''};
  }
  

}
