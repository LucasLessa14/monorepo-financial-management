import { CategoryType } from "@prisma/client";
import { prisma } from '../src/lib/prisma'

async function main() {
  console.log("🌱 Iniciando seed do banco de dados...");

  // Criar categorias padrão
  const incomeCategory = await prisma.category.upsert({
    where: { id: "00000000-0000-0000-0000-000000000001" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000001",
      name: "Salário",
      type: CategoryType.INCOME,
      color: "#22c55e",
      icon: "💰",
    },
  });

  const expenseCategory = await prisma.category.upsert({
    where: { id: "00000000-0000-0000-0000-000000000002" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000002",
      name: "Alimentação",
      type: CategoryType.EXPENSE,
      color: "#ef4444",
      icon: "🍔",
    },
  });

  // Criar métodos de pagamento padrão
  const cashPayment = await prisma.paymentMethod.upsert({
    where: { id: "00000000-0000-0000-0000-000000000003" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000003",
      name: "Dinheiro",
    },
  });

  const cardPayment = await prisma.paymentMethod.upsert({
    where: { id: "00000000-0000-0000-0000-000000000004" },
    update: {},
    create: {
      id: "00000000-0000-0000-0000-000000000004",
      name: "Cartão de Crédito",
    },
  });

  console.log("✅ Seed concluído com sucesso!");
  console.log("Categorias criadas:", { incomeCategory, expenseCategory });
  console.log("Métodos de pagamento criados:", { cashPayment, cardPayment });
}

main()
  .then(() => {
    console.log("✅ Processo de seed finalizado.");
    process.exit(0);
  })
  .catch((e) => {
    console.error("❌ Erro ao executar seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });


