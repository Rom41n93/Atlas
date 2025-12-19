<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/feedback': () => {
          appModel.activePage(this.title);
          require(['feedback'], function () {
            appModel.componentParams = {
              model: appModel,
            };
            appModel.currentView('feedback');
          });
        },
      };
    }

    return routes;
  }
=======
define(
  (require, factory) => {
    const { Route } = require('pages/Route');
    function routes(router) {
      return {
        '/feedback': new Route(() => {
          require(['feedback'], function () {
            router.setCurrentView('feedback');
          });
        }),
      };
    }

    return routes;
  }
>>>>>>> Stashed changes
);