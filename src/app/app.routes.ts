import { Routes } from '@angular/router';
import { Carousel } from './carousel/carousel';
import { Card } from './card/card';
import { Aerospace } from './aerospace/aerospace';
import { Industrial } from './industrial/industrial';
import { Locomotive } from './locomotive/locomotive';
import { Health } from './health/health';
import { Home } from './pages/home/home';
import { Banking } from './banking/banking';
import { Contact } from './contact/contact';

export const routes: Routes = [
     { path: '', component: Home },
     { path: 'Services', component: Card },
     { path: 'aeros',component:Aerospace},
     { path: 'industry',component:Industrial},
     { path: 'loco', component:Locomotive},
     { path: 'health', component:Health},
     { path: 'bank', component:Banking},
     { path: 'contact', component:Contact}
];
