# OnlineSellingApp

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 16.1.6.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## MongoDB API server

1. Install MongoDB locally and make sure it is running.
2. Copy `.env.example` to `.env` if you want to change the database URL.
3. Run `npm install` after pulling the dependencies.
4. Run `npm run server` to start the API at `http://localhost:3002/api`.
5. In another terminal, run `npm start` to start Angular at `http://localhost:4200`.

The server automatically seeds the product list if the MongoDB `products` collection is empty. You can also reset the product list with `npm run seed`.

In MongoDB Compass, open `lazhoppee_db`. Product catalog data is stored in `products`. Cart data appears in `cartitems` after you click **Add to Cart** in the web app.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help

To get more help on the Angular CLI use `ng help` or go check out the [Angular CLI Overview and Command Reference](https://angular.io/cli) page.
