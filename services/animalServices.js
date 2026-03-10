export const validateAnimal = (animal) => {
  const { name, species, age, price } = animal;

  // Corrigido: Agora aceita preço 0 (adoção) e verifica se os campos existem
  if (!name || !species || age === undefined || price === undefined) {
    throw new Error("Todos os campos (nome, espécie, idade e preço) são obrigatórios!");
  }

  // Corrigido: Aceita idade mesmo que venha como "5" (texto) e converte para número
  if (isNaN(Number(age)) || Number(age) < 0) {
    throw new Error("A idade deve ser um número válido e positivo.");
  }

  // Corrigido: Não permite preços negativos
  if (Number(price) < 0) {
    throw new Error("O preço não pode ser negativo.");
  }

  return true;
};

// Corrigido: Agora calcula 10% de desconto real, não apenas 10 reais
export const calculateDiscount = (price, isMember) => {
  if (isMember) {
    return price * 0.9; // 10% de desconto
  }
  return price;
};