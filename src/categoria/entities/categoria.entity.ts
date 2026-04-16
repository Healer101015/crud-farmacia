import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Produto } from '../../produto/entities/produto.entity';

@Entity({ name: 'tb_categorias' })
export class Categoria {
    @PrimaryGeneratedColumn()
    id!: number; // <-- Adicionado o '!'

    @Column({ length: 100, nullable: false })
    nome!: string; // <-- Adicionado o '!'

    @Column({ length: 255, nullable: false })
    descricao!: string; // <-- Adicionado o '!'

    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto!: Produto[]; // <-- Adicionado o '!'
}