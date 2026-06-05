const Servicio = require('../Servicios/ViajesServicio');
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

    const registros = await Servicio.Listado(Number(CodigoUsuario));

    return ResponderExito(
      res,
      'Listado de viajes obtenido correctamente.',
      registros
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al obtener los viajes');
  }
};

const ObtenerPorCodigo = async (req, res) => {
  try {
    const { Codigo } = req.params;
    const Objeto = await Servicio.ObtenerPorCodigo(Codigo);
    return ResponderExito(
      res,
      'Viaje obtenido correctamente.',
      Objeto
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al obtener el viaje');
  }
};

const Buscar = async (req, res) => {
  try {
    const { TipoBusqueda, ValorBusqueda } = req.params;
    const Objeto = await Servicio.Buscar(TipoBusqueda, ValorBusqueda);
    return ResponderExito(
      res,
      'Búsqueda de viajes realizada correctamente.',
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
      'El viaje se creó exitosamente.',
      creado,
      201
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al crear el viaje');
  }
};

const Editar = async (req, res) => {
  try {
    const { Codigo } = req.params;
    const actualizado = await Servicio.Editar(Codigo, req.body);
    return ResponderExito(
      res,
      'El viaje se actualizó exitosamente.',
      actualizado
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al actualizar el viaje');
  }
};

const Eliminar = async (req, res) => {
  try {
    const { Codigo } = req.params;
    const eliminado = await Servicio.Eliminar(Codigo);
    return ResponderExito(
      res,
      'El viaje se eliminó exitosamente.',
      eliminado
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al eliminar el viaje');
  }
};

const ListadoReporte = async (req, res) => {
  try {
    const { anio, mes } = req.params;
    const { CodigoUsuario } = req.query;

    if (!CodigoUsuario) {
      return ManejarError(
        new Error('CodigoUsuario es requerido'),
        res,
        'Falta CodigoUsuario'
      );
    }

    const reporte = await Servicio.ListadoReporte(
      parseInt(anio),
      parseInt(mes),
      parseInt(CodigoUsuario)
    );

    return ResponderExito(
      res,
      'Reporte mensual generado correctamente.',
      reporte
    );
  } catch (error) {
    return ManejarError(error, res, 'Error al generar el reporte');
  }
};


module.exports = {
  Listado,
  ObtenerPorCodigo,
  Buscar,
  Crear,
  Editar,
  Eliminar,
  ListadoReporte
};