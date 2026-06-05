const Servicio = require('../Servicios/MantenimientoServicio');
const ManejarError = require('../Utilidades/ErrorControladores');
const ResponderExito = require('../Utilidades/RespuestaExitosaControlador');

const Listado = async (req, res) => {
  try {
    const { CodigoUsuario } = req.query;

    if (!CodigoUsuario) {
      return res.status(400).json({
        mensaje: 'CodigoUsuario es requerido'
      });
    }

    const Objeto = await Servicio.Listado(Number(CodigoUsuario));

    return ResponderExito(
      res,
      'Listado de mantenimientos obtenido correctamente.',
      Objeto || []
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al obtener los mantenimientos');
  }
};

const ObtenerPorCodigo = async (req, res) => {
  try {
    const { Codigo } = req.params;
    const Objeto = await Servicio.ObtenerPorCodigo(Codigo);
    return ResponderExito(
      res,
      'Mantenimiento obtenido correctamente.',
      Objeto
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al obtener el mantenimiento');
  }
};

const Buscar = async (req, res) => {
  try {
    const { TipoBusqueda, ValorBusqueda } = req.params;
    const Objeto = await Servicio.Buscar(TipoBusqueda, ValorBusqueda);
    return ResponderExito(
      res,
      'Búsqueda de mantenimientos realizada correctamente.',
      Objeto
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al realizar la búsqueda');
  }
};

const Crear = async (req, res) => {
  try {
    const creado = await Servicio.Crear(req.body);
    return ResponderExito(
      res,
      'El mantenimiento se creó exitosamente.',
      creado,
      201
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al crear el mantenimiento');
  }
};

const Editar = async (req, res) => {
  try {
    const { Codigo } = req.params;
    const actualizado = await Servicio.Editar(Codigo, req.body);
    return ResponderExito(
      res,
      'El mantenimiento se actualizó exitosamente.',
      actualizado
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al actualizar el mantenimiento');
  }
};

const Eliminar = async (req, res) => {
  try {
    const { Codigo } = req.params;
    const eliminado = await Servicio.Eliminar(Codigo);
    return ResponderExito(
      res,
      'El mantenimiento se eliminó exitosamente.',
      eliminado
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al eliminar el mantenimiento');
  }
};

module.exports = {
  Listado,
  ObtenerPorCodigo,
  Buscar,
  Crear,
  Editar,
  Eliminar
};