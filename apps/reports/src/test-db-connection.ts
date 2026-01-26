import { prisma } from '@financial-management/database';

async function testConnection() {
  try {
    console.log('🔌 Testando conexão com o banco de dados...');

    // Teste simples: SELECT 1
    const result = await prisma.$queryRaw`SELECT 1 as test`;

    console.log('✅ Conexão com o banco de dados estabelecida com sucesso!');
    console.log('Resultado do teste:', result);

    // Teste adicional: contar tabelas
    const tableCount = await prisma.$queryRaw<Array<{ count: bigint }>>`
      SELECT COUNT(*)::int as count
      FROM information_schema.tables
      WHERE table_schema = 'public'
    `;

    console.log(
      `📊 Tabelas encontradas no banco: ${tableCount[0]?.count || 0}`,
    );

    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao conectar com o banco de dados:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

testConnection();
