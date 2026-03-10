export const createUser = (userData) => {
  // Validação: Nome obrigatório
  if (!userData.name) {
    throw new Error("O nome do usuário é obrigatório.");
  }
  // Validação: Maior de idade
  if (userData.age < 18) {
    throw new Error("O usuário deve ser maior de idade.");
  }

  // Retorno em caso de sucesso
  return {
    id: Math.floor(Math.random() * 1000),
    name: userData.name,
    age: userData.age,
    isActive: true,
    roles: ['user']
  };
};
