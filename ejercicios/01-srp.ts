interface User {
  username: string;
  email: string;
}

class UserValidator {
  validate(email: string): void {
    if (!email.includes("@")) {
      throw new Error("el correo no es valido");
    }
  }
}

class UserRepository {
  private users: User[] = [];

  save(user: User): void {
    this.users.push(user);
  }
}

class EmailService {
  sendWelcomeEmail(email: string): string {
    return `email enviado a ${email}`;
  }
}

class UserRegistrationService {
  private validator: UserValidator;
  private repository: UserRepository;
  private emailService: EmailService;

  constructor(validator: UserValidator, repository: UserRepository, emailService: EmailService) {
    this.validator = validator;
    this.repository = repository;
    this.emailService = emailService;
  }

  register(username: string, email: string): string {
    this.validator.validate(email);
    this.repository.save({ username, email });
    return this.emailService.sendWelcomeEmail(email);
  }
}

const registrationService = new UserRegistrationService(
  new UserValidator(),
  new UserRepository(),
  new EmailService(),
);

console.log(registrationService.register("ana", "ana@ejemplo.com"));
