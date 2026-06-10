import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';

interface Produs {
  id: number;
  nume: string;
  imagine: string;
  categorie: string;
  pret: number;
  descriere: string;
  specificatii: { [key: string]: string };
}

@Component({
  selector: 'app-produs',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './produs.component.html',
  styleUrl: './produs.component.css',
})
export class ProdusComponent implements OnInit {
  produs: Produs | null = null;

  private produseBaza: { [key: number]: Produs } = {
    1: {
      id: 1,
      nume: 'Logitech G502',
      imagine: 'assets/mouse1.jpg',
      categorie: 'Mouse',
      pret: 79.99,
      descriere: 'Mouse gaming profesional cu senzor HERO 25K și 11 butoane programabile.',
      specificatii: {
        'Senzor': 'HERO 25K',
        'DPI': '100 - 25,600',
        'Greutate': '121g',
        'Conexiune': 'USB Wired / 2.4GHz Wireless',
        'Butoane': '11 butoane programabile',
        'Culoare': 'Negru cu accent albastru',
        'Garantie': '2 ani'
      }
    },
    2: {
      id: 2,
      nume: 'Razer DeathAdder V2',
      imagine: 'assets/mouse2.jpg',
      categorie: 'Mouse',
      pret: 69.99,
      descriere: 'Mouse gaming ergonomic cu tehnologie Focus Pro 30K și design îmbunătățit.',
      specificatii: {
        'Senzor': 'Focus Pro 30K',
        'DPI': '100 - 30,000',
        'Greutate': '88g',
        'Conexiune': 'USB Wired',
        'Butoane': '8 butoane',
        'Culoare': 'Negru',
        'Garantie': '2 ani'
      }
    },
    3: {
      id: 3,
      nume: 'SteelSeries Rival 3',
      imagine: 'assets/mouse3.jpg',
      categorie: 'Mouse',
      pret: 39.99,
      descriere: 'Mouse gaming compact cu senzor TrueMove Core și design confortabil.',
      specificatii: {
        'Senzor': 'TrueMove Core',
        'DPI': '100 - 8,500',
        'Greutate': '77g',
        'Conexiune': 'USB Wired',
        'Butoane': '6 butoane',
        'Culoare': 'Alb/Negru/RGB',
        'Garantie': '1 an'
      }
    },
    4: {
      id: 4,
      nume: 'Logitech G Pro',
      imagine: 'assets/tastatura1.jpg',
      categorie: 'Tastaturi',
      pret: 199.99,
      descriere: 'Tastatură mecanică profesională cu comutatoare GX Brown și design compact.',
      specificatii: {
        'Tip': 'Mecanică',
        'Comutatoare': 'GX Brown',
        'Layout': '60%',
        'RGB': 'RGB per-key',
        'Conexiune': 'USB-C / 2.4GHz Wireless / Bluetooth',
        'Baterie': '36h (wireless)',
        'Garantie': '2 ani'
      }
    },
    5: {
      id: 5,
      nume: 'Razer BlackWidow',
      imagine: 'assets/tastatura2.jpg',
      categorie: 'Tastaturi',
      pret: 179.99,
      descriere: 'Tastatură mecanică cu comutatoare Green și design gaming agresiv.',
      specificatii: {
        'Tip': 'Mecanică',
        'Comutatoare': 'Razer Green',
        'Layout': 'Full Size',
        'RGB': 'Razer Chroma RGB',
        'Conexiune': 'USB Wired',
        'Taste progr.': '5 taste macro',
        'Garantie': '2 ani'
      }
    },
    6: {
      id: 6,
      nume: 'Corsair K70',
      imagine: 'assets/tastatura3.jpg',
      categorie: 'Tastaturi',
      pret: 159.99,
      descriere: 'Tastatură mecanică premium cu comutatoare Cherry MX și build-quality superior.',
      specificatii: {
        'Tip': 'Mecanică',
        'Comutatoare': 'Cherry MX Red',
        'Layout': 'Full Size',
        'RGB': 'Per-key RGB',
        'Conexiune': 'USB Wired',
        'Aluminiu': 'Carcasă din aluminiu',
        'Garantie': '5 ani'
      }
    },
    7: {
      id: 7,
      nume: 'HyperX Cloud II',
      imagine: 'assets/casti1.jpg',
      categorie: 'Casti',
      pret: 99.99,
      descriere: 'Casti gaming confortabile cu sunet suround 7.1 și microfon detașabil.',
      specificatii: {
        'Sunet': '7.1 Surround',
        'Driver': '53mm',
        'Impedanță': '60 Ohm',
        'Frecvență': '20Hz - 20kHz',
        'Microfon': 'Detașabil cu zgomot redus',
        'Conexiune': '3.5mm jack / USB',
        'Garantie': '2 ani'
      }
    },
    8: {
      id: 8,
      nume: 'SteelSeries Arctis 7',
      imagine: 'assets/casti2.jpg',
      categorie: 'Casti',
      pret: 149.99,
      descriere: 'Casti wireless premium cu baterie de 24h și sunet HD.',
      specificatii: {
        'Conexiune': '2.4GHz Wireless / Bluetooth',
        'Baterie': '24 ore',
        'Driver': '40mm',
        'Frecvență': '20Hz - 20kHz',
        'Microfon': 'ClearCast',
        'Culoare': 'Negru',
        'Garantie': '2 ani'
      }
    },
    9: {
      id: 9,
      nume: 'Razer Kraken',
      imagine: 'assets/casti3.webp',
      categorie: 'Casti',
      pret: 89.99,
      descriere: 'Casti gaming ergonomice cu sunet 7.1 și design inovator cu fier.',
      specificatii: {
        'Sunet': '7.1 Surround',
        'Driver': '50mm',
        'Impedanță': '32 Ohm',
        'Frecvență': '20Hz - 20kHz',
        'Microfon': 'Detașabil',
        'Design': 'Inovatorul fier',
        'Garantie': '1 an'
      }
    }
  };

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    this.route.params.subscribe(params => {
      const id = parseInt(params['id'], 10);
      this.produs = this.produseBaza[id] || null;
    });
  }
}
