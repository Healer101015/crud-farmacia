import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Produto } from '../../produto/entities/produto.entity'; // Importe Produto

@Entity({ name: 'tb_categorias' })
export class Categoria {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ length: 100, nullable: false })
    nome: string;

    @Column({ length: 255, nullable: false })
    descricao: string;

    // Relacionamento 1:N
    @OneToMany(() => Produto, (produto) => produto.categoria)
    produto: Produto[];
}