import { IsNotEmpty, IsNumber } from 'class-validator';
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Categoria } from '../../categoria/entities/categoria.entity';

@Entity({ name: 'tb_produtos' })
export class Produto {
    @PrimaryGeneratedColumn()
    id!: number; // <-- Adicionado o '!'

    @IsNotEmpty()
    @Column({ length: 100, nullable: false })
    nome!: string; // <-- Adicionado o '!'

    @IsNumber({ maxDecimalPlaces: 2 })
    @Column('decimal', { precision: 8, scale: 2, nullable: false })
    preco!: number; // <-- Adicionado o '!'

    @Column({ length: 255, nullable: true })
    foto!: string; // <-- Adicionado o '!'

    @ManyToOne(() => Categoria, (categoria) => categoria.produto, {
        onDelete: 'CASCADE',
    })
    categoria!: Categoria; // <-- Adicionado o '!'
}