interface Printer {
  print(document: string): void;
}

interface Scanner {
  scan(document: string): void;
}

interface Fax {
  fax(document: string): void;
}

class SimplePrinter implements Printer {
  print(document: string): void {
    console.log(`imprimiendo: ${document}`);
  }
}

class MultifunctionPrinter implements Printer, Scanner, Fax {
  print(document: string): void {
    console.log(`imprimiendo: ${document}`);
  }

  scan(document: string): void {
    console.log(`escaneando: ${document}`);
  }

  fax(document: string): void {
    console.log(`enviando fax: ${document}`);
  }
}

new SimplePrinter().print("tarea.txt");
