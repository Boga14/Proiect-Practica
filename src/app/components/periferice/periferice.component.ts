import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-periferice',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './periferice.component.html',
  styleUrls: ['./periferice.component.css']
})
export class PerifericeComponent {

  periferice = [
    {
      categorie: 'Mouse',
      produse: [
        { id: 1, nume: 'Logitech G502', imagine: 'assets/mouse1.jpg', pret: 79.99 },
        { id: 2, nume: 'Razer DeathAdder V2', imagine: 'assets/mouse2.jpg', pret: 69.99 },
        { id: 3, nume: 'SteelSeries Rival 3', imagine: 'assets/mouse3.jpg', pret: 39.99 }
      ]
    },
    {
      categorie: 'Tastaturi',
      produse: [
        { id: 4, nume: 'Logitech G Pro', imagine: 'assets/tastatura1.jpg', pret: 199.99 },
        { id: 5, nume: 'Razer BlackWidow', imagine: 'assets/tastatura2.jpg', pret: 179.99 },
        { id: 6, nume: 'Corsair K70', imagine: 'assets/tastatura3.jpg', pret: 159.99 }
      ]
    },
    {
      categorie: 'Casti',
      produse: [
        { id: 7, nume: 'HyperX Cloud II', imagine: 'assets/casti1.jpg', pret: 99.99 },
        { id: 8, nume: 'SteelSeries Arctis 7', imagine: 'assets/casti2.jpg', pret: 149.99 },
        { id: 9, nume: 'Razer Kraken', imagine: 'assets/casti3.webp', pret: 89.99 }
      ]
    }
  ];
}