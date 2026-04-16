import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root', // seu usuário do mysql
      password: 'root', // sua senha do mysql
      database: 'db_farmacia', // crie este banco no seu MySQL
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Auto-cria as tabelas (apenas para dev)
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }