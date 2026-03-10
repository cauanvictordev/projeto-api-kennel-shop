import { createUser } from './services/userService.js';

test('Deve dar erro se o nome estiver vazio (RF-02)', () => {
  expect(() => {
    createUser({ age: 20 }); // Enviando sem nome
  }).toThrow("O nome do usuário é obrigatório.");
});

test('Deve dar erro se for menor de idade (RF-03)', () => {
  expect(() => {
    createUser({ name: "Cauan", age: 17 }); // Menor de idade
  }).toThrow("O usuário deve ser maior de idade.");
});

test('Deve criar usuário com sucesso (RF-01)', () => {
  const user = createUser({ name: "Cauan", age: 25 });
  expect(user.name).toBe("Cauan");
  expect(user).toHaveProperty('id');
});
