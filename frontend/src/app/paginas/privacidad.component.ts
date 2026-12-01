import { Component } from '@angular/core';
import { environment } from '../../environments/environment';

/** Politica de privacidad (publica, sin sesion). Describe lo que la
 *  plataforma hace realmente con los datos; si cambia el tratamiento,
 *  hay que actualizar este texto y su fecha. Ley 1581 de 2012. */
@Component({
  selector: 'lis-privacidad',
  standalone: true,
  template: `
    <article class="politica">
      <h1>Política de privacidad</h1>
      <p class="subtitulo">LIS Dona · Actualizada el {{ actualizada }}</p>

      <h2>1. Quién trata tus datos</h2>
      <p>
        LIS Dona es un proyecto académico del curso Estructura de Datos de la Universidad de Antioquia,
        desarrollado para el Laboratorio Integrado de Sistemas (LIS). Conecta donaciones con necesidades
        de estudiantes, con el LIS como intermediario. Mientras dure el proyecto, el responsable del
        tratamiento es su equipo de desarrollo. Contacto: <a [href]="'mailto:' + correo">{{ correo }}</a>.
      </p>

      <h2>2. Qué datos recogemos</h2>
      <table>
        <thead><tr><th>De quién</th><th>Datos</th></tr></thead>
        <tbody>
          <tr>
            <td>Toda persona que inicia sesión</td>
            <td>Identificador de tu cuenta de Google, correo y nombre. No recibimos tu contraseña ni
              accedemos a tu correo, archivos o contactos.</td>
          </tr>
          <tr>
            <td>Estudiantes</td>
            <td>Respuestas de la caracterización socioeconómica, grupo Sisbén, peticiones y, si decides
              subirlo, tu certificado de estudio.</td>
          </tr>
          <tr>
            <td>Donadores</td>
            <td>Donaciones publicadas con su descripción y fotografía.</td>
          </tr>
          <tr>
            <td>Entregas</td>
            <td>Fotografía y nombre de quien entrega o recibe cada producto en el LIS.</td>
          </tr>
          <tr>
            <td>Uso del servicio</td>
            <td>Fechas de ingreso, avisos de tu bandeja e historial de cambios de estado. La dirección IP
              se usa solo en memoria para limitar abusos y no se guarda en la base de datos.</td>
          </tr>
        </tbody>
      </table>

      <h2>3. Para qué los usamos</h2>
      <ul>
        <li>Identificarte y darte acceso según tu perfil (estudiante, donador o personal del LIS).</li>
        <li>Aprobar publicaciones, emparejar donaciones con peticiones y ordenarlas por prioridad
          (caracterización, Sisbén y antigüedad de la petición).</li>
        <li>Coordinar la recepción, custodia y entrega de los productos, con sus plazos y avisos.</li>
        <li>Dejar trazabilidad de cada donación y producir indicadores de cumplimiento.</li>
      </ul>
      <p>No vendemos ni cedemos tus datos, y no los usamos para publicidad.</p>

      <h2>4. Quién puede verlos</h2>
      <ul>
        <li>El catálogo público es <strong>anónimo</strong>: nadie ve quién publicó una donación o una petición.
          Donadores y estudiantes no conocen la identidad del otro.</li>
        <li>El <strong>personal del LIS</strong> ve nombres y correos para coordinar las entregas.</li>
        <li>Solo el <strong>administrador</strong> ve las respuestas de la caracterización, el grupo Sisbén y el
          certificado de estudio. El personal auxiliar no los ve.</li>
        <li>Las fotos de recepción y entrega solo las ve el personal del LIS; el donador recibe la foto de la
          entrega final de su propia donación.</li>
      </ul>

      <h2>5. Dónde se guardan y cómo se protegen</h2>
      <p>
        Los datos se guardan en una base PostgreSQL administrada por Supabase y los procesa una API alojada
        en Render; ambos servicios están en Estados Unidos. La página se publica en Vercel. Las conexiones
        van cifradas (HTTPS y TLS), los permisos se validan en el servidor según tu rol, la aplicación usa un
        usuario de base de datos con permisos mínimos y el historial de cambios no se puede modificar.
      </p>

      <h2>6. Cuánto tiempo los conservamos</h2>
      <p>
        Mientras exista tu cuenta y dure el proyecto. El historial de estados y las fotos de entrega se
        conservan para la trazabilidad de las donaciones. Puedes corregir tu caracterización y borrar tu
        certificado desde la plataforma.
      </p>

      <h2>7. Tus derechos</h2>
      <p>Según la Ley 1581 de 2012, puedes:</p>
      <ul>
        <li>conocer, actualizar y rectificar tus datos;</li>
        <li>pedir prueba de tu autorización y saber cómo se han usado tus datos;</li>
        <li>revocar la autorización o pedir que se eliminen, cuando no deban conservarse por la trazabilidad
          de una donación;</li>
        <li>presentar quejas ante la Superintendencia de Industria y Comercio.</li>
      </ul>
      <p>
        Para ejercerlos escribe a <a [href]="'mailto:' + correo">{{ correo }}</a>. Responderemos en los plazos de
        la ley: 10 días hábiles para consultas y 15 para reclamos.
      </p>

      <h2>8. Datos de Google</h2>
      <p>
        El uso de la información recibida de Google se limita a iniciar sesión y cumple la Política de Datos
        de Usuario de los Servicios de API de Google, incluidos sus requisitos de uso limitado.
      </p>

      <h2>9. Cambios</h2>
      <p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha.</p>
    </article>
  `,
  styles: [`
    .politica { max-width: 820px; line-height: 1.6; }
    .politica h2 { font-size: 1.1rem; margin: 1.6rem 0 .5rem; }
    .politica table { width: 100%; border-collapse: collapse; margin: .5rem 0; }
    .politica th, .politica td { text-align: left; vertical-align: top; padding: .5rem .6rem; border-bottom: 1px solid var(--borde); }
    .politica th { font-size: .85rem; color: var(--suave); }
    .politica ul { padding-left: 1.2rem; }
  `],
})
export class PrivacidadComponent {
  readonly correo = environment.correoPrivacidad;
  readonly actualizada = '1 de diciembre de 2026';
}
