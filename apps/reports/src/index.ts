import { prisma } from '@financial-management/database';

async function main() {
  console.warn('📊 Microsserviço de Relatórios iniciado');

  // Teste de conexão
  try {
    await prisma.$queryRaw`SELECT 1 as test`;
    console.warn('✅ Conexão com banco de dados estabelecida');

    // Exemplo de uso do banco de dados
    const transactions = await prisma.transaction.findMany({
      take: 10,
    });

    console.warn(`Total de transações encontradas: ${transactions.length}`);
  } catch (error) {
    console.error('❌ Erro ao conectar com o banco de dados:', error);
    process.exit(1);
  }
}

main()
  .catch((e) => {
    console.error('Erro:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
