const Express = require('express');
const Router = Express.Router();

const Modelo = 'viajes';
const Tabla = 'Viajes';

const {Listado,ObtenerPorCodigo,Buscar,Crear, Editar,Eliminar, ListadoReporte} = require('../Controladores/ViajesControlador');

const VerificarToken = require('../FuncionIntermedia/VerificarToken');

Router.get(`/${Modelo}/listado`, VerificarToken,Listado);
Router.get(`/${Modelo}/:Codigo`,VerificarToken,ObtenerPorCodigo);
Router.get(`/${Modelo}/buscar/:TipoBusqueda/:ValorBusqueda`,VerificarToken,Buscar);
Router.post(`/${Modelo}/crear`,VerificarToken,Crear);
Router.put(`/${Modelo}/editar/:Codigo`,Editar);
Router.delete(`/${Modelo}/eliminar/:Codigo`,Eliminar);
Router.get(`/${Modelo}/reporte/:anio/:mes`, VerificarToken, ListadoReporte);


module.exports = Router;
