(function () {
  "use strict";
  // Datos de la marca. Si cambia un teléfono o correo, edítalo aquí y en el HTML.
  window.__BRAND__ = {
    name: "Impulsa Asesores",
    phone: "800 902 3456",
    phoneHref: "tel:8009023456",
    email: "atencion@impulsaasesores.mx",
    whatsapp: "https://wa.link/m6wvk3",
    quote: {
      // Parámetros del cotizador (mismos que el cotizador del sitio anterior).
      primaRate: 0.012,          // prima anticipo / cumplimiento
      primaRateLicitacion: 0.03, // prima licitación / concurso
      primaMin: 2600,            // prima mínima
      derechosRate: 0.035,       // derechos sobre prima
      gastosExpedicion: 2600,    // gastos de expedición por póliza
      iva: 0.16
    }
  };
})();
