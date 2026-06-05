const Express = require('express');
const Router = Express.Router();

const Modelo = 'mantenimiento';
const Tabla = 'Mantenimiento';

const { Listado, ObtenerPorCodigo, Buscar, Crear, Editar, Eliminar } = require('../Controladores/MantenimientoControlador');

const VerificarToken = require('../FuncionIntermedia/VerificarToken');
const VerificarPermisos = require('../FuncionIntermedia/VerificarPermisos');

Router.get(`/${Modelo}/listado`, Listado);
Router.get(`/${Modelo}/:Codigo`, VerificarToken, ObtenerPorCodigo);
Router.get(`/${Modelo}/buscar/:TipoBusqueda/:ValorBusqueda`, VerificarToken, Buscar);
Router.post(`/${Modelo}/crear`, Crear);
Router.put(`/${Modelo}/editar/:Codigo`, Editar);
Router.delete(`/${Modelo}/eliminar/:Codigo`, Eliminar);

module.exports = Router;
