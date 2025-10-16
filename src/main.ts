import { ApiExpresss } from "./api/express/api.express";
import { ProductController } from "./api/express/controllers/product.controller";

function main() {
    const api = ApiExpresss.build();

    const productController = ProductController.build(<any>null);

    api.addGetRoute("/products", productController.list);
    api.addPostRoute("/products", productController.create);
    api.addPostRoute("/products/:id/buy", productController.buy);
    api.addPostRoute("/products/:id/sell", productController.sell);
    
    api.start(8000);
}

main();
