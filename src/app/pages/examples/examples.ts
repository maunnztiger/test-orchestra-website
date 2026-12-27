import { Component } from '@angular/core';

interface TestExample {
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  filename: string;
  scenario: string;
  command: string;
  concepts: string[];
}

@Component({
  selector: 'app-examples',
  imports: [],
  templateUrl: './examples.html',
  styleUrl: './examples.scss',
})
export class Examples {
  readonly examples: TestExample[] = [
    {
      title: 'User Authentication',
      description:
        'Verify that a user can log in successfully, access the product page and see the expected product inventory.',
      difficulty: 'Beginner',
      filename: 'login.md',
      command: 'npm run login',
      concepts: [
        'BDD Keywords',
        'String Parameters',
        'Data Tables',
        'Xray Tags',
      ],
      scenario: `# Feature

@QTO-2
@Login

## Szenario: Überprüfen, ob Login funktioniert

**GEGEBEN** der Nutzer öffnet die Startseite von Saucedemo

**WENN** der Nutzer sich auf der Startseite einloggt
**UND** den Login-Button drückt
**DANN** ist in dem Fenster die Produktseite geöffnet
**UND** links oben befindet sich die Überschrift "Products"
**UND** der User sieht eine Liste mit den Produkten
| Products |
|----------|
| Sauce Labs Backpack |
| Sauce Labs Bike Light |
| Sauce Labs Bolt T-Shirt |
| Sauce Labs Fleece Jacket |
| Sauce Labs Onesie |
| Test.allTheThings() T-Shirt (Red) |`,
    },
    {
      title: 'Product Filtering',
      description:
        'Validate alphabetical sorting in both directions and verify that the expected products appear at the beginning and end of the product list.',
      difficulty: 'Intermediate',
      filename: 'filters.md',
      command: 'npm run filters',
      concepts: [
        'Reusable Steps',
        'String Parameters',
        'Sorting Validation',
        'Multiple Assertions',
      ],
      scenario: `# Feature

@Filters

## Szenario: Überprüft die Filterfunktionen auf der Produktseite

**GEGEBEN** der Nutzer öffnet die Startseite Saucedemo
**UND** loggt sich als current user ein
**UND** es öffnet sich die Produktseite von "Swag Labs"

**WENN** der User auf das Filter-Symbol rechts oben klickt
**DANN** öffnet sich ein Menü mit Filtern
**WENN** der User den Filter "Name (Z to A)" anklickt
**DANN** erscheint der folgende Artikel "Test.allTheThings() T-Shirt (Red)" an der Spitze der Liste
**UND** der Artikel "Sauce Labs Backpack" am Fuß der Liste
**WENN** der User den Filter dann auf "Name (A to Z)" setzt
**DANN** tauschen sich die Artikel Rucksack an der Spitze
**UND** das Tester-T-Shirt steht am Fuß der Liste`,
    },
    {
      title: 'Shopping Cart',
      description:
        'Follow a shopping workflow from authentication and product selection to cart validation, item removal and returning to the product inventory.',
      difficulty: 'Advanced',
      filename: 'order.md',
      command: 'npm run testorchestra -- run scenarios/ --tags Order',
      concepts: [
        'End-to-End Testing',
        'Business Workflows',
        'State Validation',
        'Navigation',
      ],
      scenario: `# Feature

@Order

## Szenario: Überprüfen, ob der Bestellvorgang funktioniert

**GEGEBEN** der Nutzer öffnet die Swag-Labs-Login-Page
**UND** loggt sich als Standard User ein

**WENN** der User auf ein Produkt klickt
**DANN** öffnet sich eine Detailansicht des Produkts

**WENN** der User auf den Button "Add to Cart" klickt
**DANN** landet das Produkt in seinem Warenkorb
**UND** an dem Symbol für seinen Warenkorb ist eine kleine 1 angezeigt

**WENN** der User auf den kleinen Einkaufswagen mit der 1 klickt
**DANN** erscheint eine Einzelansicht der aktuellen Bestellung
**UND** es ist ein Button "Remove" auf der rechten Seite der Bestellung
**UND** es ist ein grüner Button "Checkout" auf der rechten Seite
**UND** es ist ein Button "Continue Shopping" auf der linken Seite der Bestellung

**WENN** der User nun auf den Button "Remove" klickt
**DANN** verschwindet das vorher angezeigte Objekt der Bestellung aus der Anzeige
**UND** die kleine 1 am Warenkorb-Symbol rechts oben verschwindet

**WENN** der User mit dem Button "Continue Shopping" zur Produktliste zurückkehrt
**DANN** erscheint die Liste der Produkte wie oben im Filter eingestellt
**UND** der Warenkorb ist wieder leer`,
    },
  ];
}
