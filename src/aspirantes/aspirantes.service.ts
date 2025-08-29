import { Injectable } from '@nestjs/common';
import { CreateAspiranteDto } from './dto/create-aspirante.dto';
import { UpdateAspiranteDto } from './dto/update-aspirante.dto';
import { Aspirante } from './entities/aspirante.entity';
@Injectable()
export class AspirantesService {

  //Establecer el origen de 
  //datos como un arreglo

  private aspirantes: Aspirante[] = [

    new Aspirante(1, 'Juan', 'Pérez', 'juan.perez@example.com', '123456789', 'Activo', 'curriculum.pdf', true, 1),
    new Aspirante(2, 'María', 'Gómez', 'maria.gomez@example.com', '987654321', 'Inactivo', 'curriculum2.pdf', false, 2)

  ];
  create(createAspiranteDto: CreateAspiranteDto) {
    return 'This action adds a new aspirante';
  }

  findAll() {
    return this.aspirantes;
  }

  findOne(id: number) {
    return this.aspirantes.find(function(aspirante){
      return aspirante.idAspirante === id;
    }) 
  }

  update(id: number, updateAspiranteDto: UpdateAspiranteDto) {
    return `This action updates a #${id} aspirante`;
  }

  remove(id: number) {
    this.aspirantes = this.aspirantes.filter(function(aspirante){
      return aspirante.idAspirante !== id;
    });
  }
}
