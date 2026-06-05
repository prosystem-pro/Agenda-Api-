const Express = require('express');
const App = Express();
const EmpresaRuta = require('./Rutas/EmpresaRuta');
const ModelosTypescriptRuta = require("./Rutas/ModelosTypescriptRuta");
const SubirImagenRuta = require("./Rutas/SubirImagenRuta");
const UsuarioRuta = require("./Rutas/UsuarioRuta");
const RolRuta = require("./Rutas/RolRuta");
const PermisoRuta = require("./Rutas/PermisoRuta");
const PermisoRolRecursoRuta = require("./Rutas/PermisoRolRecursoRuta");
const RecursoRuta = require("./Rutas/RecursoRuta");

const PermisosTablasDisponibles = require("./Rutas/PermisosTablasDisponiblesRuta");
const Pago = require("./Rutas/PagoRuta");
const Viajes = require("./Rutas/ViajesRuta");
const Mantenimiento = require("./Rutas/MantenimientoRuta");
const ResumenGeneralPago = require("./Rutas/EstadoTecnicoEmpresaRuta");
const InformacionBd_Ruta = require("./Rutas/InformacionBd_Ruta");

const Login = require("./Rutas/LoginRuta");
const Ruter = 'api';
const CuerpoJson = require('./FuncionIntermedia/CuerpoJson');
const CuerpoUrlCodificado = require('./FuncionIntermedia/CuerpoUrlCodificado');
const { ConfiguracionCors } = require('./FuncionIntermedia/Cors');

App.use(Express.text({ type: 'text/plain' }));
App.use(ConfiguracionCors());
App.use(CuerpoJson);
App.use(CuerpoUrlCodificado);

App.use(`/${Ruter}`, EmpresaRuta);
App.use(`/${Ruter}`, UsuarioRuta);
App.use(`/${Ruter}`, RolRuta);
App.use(`/${Ruter}`, PermisoRuta);
App.use(`/${Ruter}`, PermisoRolRecursoRuta);
App.use(`/${Ruter}`, RecursoRuta);

App.use(`/${Ruter}`, PermisosTablasDisponibles);
App.use(`/${Ruter}`, Pago);
App.use(`/${Ruter}`, Viajes);
App.use(`/${Ruter}`, Mantenimiento);
App.use(`/${Ruter}`, ResumenGeneralPago);
App.use(`/${Ruter}`, InformacionBd_Ruta);

App.use(`/${Ruter}`, ModelosTypescriptRuta);
App.use(`/${Ruter}`, SubirImagenRuta);
App.use(`/${Ruter}`, Login);

module.exports = App;