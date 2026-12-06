import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListCof } from './pages/list-cof/list-cof';
import { NotFound } from './pages/not-found/not-found';
import { DetailConference } from './pages/detail-conference/detail-conference';

//first step prepare the routes table
export const routes: Routes = [
    {path:"home", component: Home},
    {path:"list-cof", component: ListCof},
    {path:"", redirectTo:"home", pathMatch:"full"},
    {path:"conference/:id", component: DetailConference},
    {path:"**", component: NotFound}
   
];
