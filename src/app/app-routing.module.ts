import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavComponent } from './nav/nav.component';
import { UserprofilComponent } from './userprofil/userprofil.component';

const routes: Routes = [
      {path:'acceuil', component : NavComponent },
      {path:'features', component: NavComponent},
      {path:'user/:id', component: UserprofilComponent }


];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
