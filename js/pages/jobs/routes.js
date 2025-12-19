<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/jobs': () => {
          appModel.activePage(this.title);
          require(['job-manager'], function () {
            appModel.componentParams = {
              model: appModel
            };
            appModel.currentView('job-manager');
          });
        },
      };
    }

    return routes;
  }
=======
define(
	(require, factory) => {
    const { AuthorizedRoute } = require('pages/Route');
    function routes(router) {
      return {
        '/jobs': new AuthorizedRoute(() => {
          require(['pages/jobs/job-manager'], function () {
            router.setCurrentView('job-manager');
          });
        }),
      };
    }

    return routes;
  }
>>>>>>> Stashed changes
);