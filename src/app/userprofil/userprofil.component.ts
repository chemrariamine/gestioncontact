import { Component, OnInit } from '@angular/core';
import { Contact } from '../contact.module';
import { ActivatedRoute } from '@angular/router';
import { ContactService } from '../contact.service';

@Component({
  selector: 'app-userprofil',
  standalone: false,
  templateUrl: './userprofil.component.html',
  styleUrl: './userprofil.component.scss'
})
export class UserprofilComponent implements OnInit {
  id:number=0;
user: Contact[] = [];

  constructor(
    private routes: ActivatedRoute,


  ) {}

  ngOnInit(){
         this.id=Number(this.routes.snapshot.paramMap.get('id'));
  }

  

}
