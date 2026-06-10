import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-produs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produs.component.html',
  styleUrls: ['./produs.component.css']
})
export class ProdusComponent {

  produs: any;

  produse = [
    { id: 1, nume: 'Logitech G502', imagine: 'assets/mouse1.jpg', descriere: 'Mouse gaming performant', specificatii: 'DPI 25600' },
    { id: 2, nume: 'Razer DeathAdder V2', imagine: 'assets/mouse2.jpg', descriere: 'Mouse ergonomic', specificatii: 'DPI 20000' },
    { id: 3, nume: 'SteelSeries Rival 3', imagine: 'assets/mouse3.jpg', descriere: 'Mouse accesibil', specificatii: 'DPI 8500' },

    { id: 4, nume: 'Logitech G Pro', imagine: 'assets/tastatura1.jpg', descriere: 'Tastatura compacta', specificatii: 'Switch GX' },
    { id: 5, nume: 'Razer BlackWidow', imagine: 'assets/tastatura2.jpg', descriere: 'Tastatura mecanica', specificatii: 'Switch Green' },
    { id: 6, nume: 'Corsair K70', imagine: 'assets/tastatura3.jpg', descriere: 'Aluminiu premium', specificatii: 'Cherry MX' },

    { id: 7, nume: 'HyperX Cloud II', imagine: 'assets/casti1.jpg', descriere: 'Casti gaming', specificatii: '7.1 surround' },
    { id: 8, nume: 'SteelSeries Arctis 7', imagine: 'assets/casti2.jpg', descriere: 'Wireless', specificatii: '24h baterie' },
    { id: 9, nume: 'Razer Kraken', imagine: 'assets/casti3.jpg', descriere: 'Confortabile', specificatii: 'Sunet clar' }
  ];

  constructor(private route: ActivatedRoute) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produs = this.produse.find(p => p.id === id);
  }
}