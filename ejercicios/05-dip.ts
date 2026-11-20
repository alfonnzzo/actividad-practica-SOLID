interface Notifier {
  notify(to: string, message: string): void;
}

class EmailSender implements Notifier {
  notify(to: string, message: string): void {
    console.log(`correo para ${to}: ${message}`);
  }
}

class SmsSender implements Notifier {
  notify(to: string, message: string): void {
    console.log(`SMS para ${to}: ${message}`);
  }
}

class OrderService {
  private notifier: Notifier;

  constructor(notifier: Notifier) {
    this.notifier = notifier;
  }

  createOrder(customerEmail: string): void {
    console.log("pedido creado");
    this.notifier.notify(customerEmail, "tu pedido fue creado");
  }
}

new OrderService(new EmailSender()).createOrder("ana@ejemplo.com");
