import { prisma } from "@financial-management/database";

async function main() {
  console.log("📊 Microsserviço de Relatórios iniciado");
  
  // Teste de conexão
  try {
    const result = await prisma.$queryRaw`SELECT 1 as test`;
    console.log("✅ Conexão com banco de dados estabelecida");
    
    // Exemplo de uso do banco de dados
    const transactions = await prisma.transaction.findMany({
      take: 10,
    });
    
    console.log(`Total de transações encontradas: ${transactions.length}`);
  } catch (error) {
    console.error("❌ Erro ao conectar com o banco de dados:", error);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error("Erro:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

