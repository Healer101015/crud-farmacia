import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoriaModule } from './categoria/categoria.module';
import { ProdutoModule } from './produto/produto.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root', // seu usuário do mysql
      password: 'JOAO@123', // sua senha do mysql
      database: 'db_farmacia', // crie este banco no seu MySQL
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Auto-cria as tabelas (apenas para dev)
    }),
    CategoriaModule,
    ProdutoModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }