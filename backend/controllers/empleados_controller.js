import {TablaEmpleados} from '../models/empleados_model.js';

TablaEmpleados.create({
    numero_empleado: 1,
    nombre: 'Juan Perez',
    sueldo: 50000
});

TablaEmpleados.create({
    numero_empleado: 2,
    nombre: 'Maria Lopez',
    sueldo: 60000
});


export const test = () => console.log("Si se está llamando el controlador correctamente");