<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/profiles/?((\w|.)*)': (path) => {
          appModel.activePage(this.title);
          require(['profile-manager', 'cohort-definition-browser'], function () {
            path = path.split("/");
            appModel.componentParams = {
              model: appModel,
              sourceKey: (path[0] || null),
              personId: (path[1] || null),
              cohortDefinitionId: (path[2] || null)
            };
            appModel.currentView('profile-manager');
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
        '/profiles/?((\w|.)*)': new AuthorizedRoute((path) => {
          require(['./profile-manager', 'components/entityBrowsers/cohort-definition-browser'], function () {
            path = path.split("/");
            const params = {};
            params.sourceKey = (path[0] || null);
            params.personId = (path[1] || null);
            params.cohortDefinitionId = (path[2] || null);

            router.setCurrentView('profile-manager', params);
          });
        }),
      };
    }

    return routes;
  }
>>>>>>> Stashed changes
);