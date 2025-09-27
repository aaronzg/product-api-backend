import swaggerJSDoc from "swagger-jsdoc";
import { SwaggerUiOptions } from "swagger-ui-express";

const options : swaggerJSDoc.Options = {
  swaggerDefinition: {
    openapi: '3.0.2',
    tags: [{ // Grupos de rutas, en nuestro caso solo tenemos Products
      name: 'Products',
      description: 'API operations related to products'
    }],
    info: {
      title: 'REST API Node.js / Express / TypeScript', // Titulo
      version: '1.0.0', // Version
      description: 'Api Docs for Products' // Descripcion
    }
  },
  apis: ['./src/router.ts'] // Path a nuestras rutas
}

const swaggerSpect = swaggerJSDoc(options)

const swaggerUIOptions : SwaggerUiOptions = {
  customCss: `
    .topbar-wrapper .link {
      content: url('https://codigoconjuan.com/wp-content/themes/cursosjuan/img/logo.svg');
      height: 120px;
      width: auto;
    } 
  `,
  customSiteTitle: 'Documentación REST API',

}

export default swaggerSpect
export {
  swaggerUIOptions
}