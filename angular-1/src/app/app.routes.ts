import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { CssLessonComponent } from './features/css-lesson/css-lesson';
import { CdkComponent } from './features/cdk/cdk';
import { FormsComponent } from './features/forms/forms';
import { PatternsExampleComponent } from './features/patterns-example/patterns-example';
import { SearchControllComponent } from './features/search-control/search-control';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'css-lesson',
    component: CssLessonComponent,
  },
  {
    path: 'cdk',
    component: CdkComponent,
  },
  {
    path: 'forms',
    component: FormsComponent,
  },
  {
    path: 'patterns-example',
    component: PatternsExampleComponent,
  },
  {
    path: 'search-controll',
    component: SearchControllComponent,
  },
];
