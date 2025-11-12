import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ContactFormComponentComponent } from "./contact-form-component/contact-form-component.component";
import { ContactListComponentComponent } from "./contact-list-component/contact-list-component.component";
import { NavComponent } from './nav/nav.component';
import { UserprofilComponent } from './userprofil/userprofil.component';

@NgModule({
  declarations: [
    AppComponent,
    NavComponent,
    UserprofilComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ContactFormComponentComponent,
    ContactListComponentComponent
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
