import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add, trashOutline, cameraOutline, saveOutline, warningOutline } from 'ionicons/icons';

addIcons({ add, trashOutline, cameraOutline, saveOutline, warningOutline });

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [IonicModule]
})
export class AppComponent {
  constructor() {}
}