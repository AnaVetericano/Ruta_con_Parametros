import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router'; //trae parametros de rutas //
@Component({
  selector: 'app-usuario',
  imports: [], // Aqui se coloca unicamente cuando se va a usar en el HTML
  templateUrl: './usuario.html',
  styleUrl: './usuario.css',
})

export class Usuario {
  id:number=0;
  nombre:string="Mario"
  apellido:string="Rodriguez"
  constructor(private route:ActivatedRoute){
    this.route.params.subscribe((params)=>{
      this.id=params['id']

    })

  }
}
