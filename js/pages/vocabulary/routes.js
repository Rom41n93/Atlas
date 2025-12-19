<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/search/:query:': (query) => {
          appModel.activePage(this.title);
          require(['./vocabulary'], function (search) {
            appModel.componentParams = {
              model: appModel,
              query: unescape(query)
            };
            appModel.currentView('vocabulary');
          });
        },
        '/search': () => {
          appModel.activePage(this.title);
          require(['./vocabulary'], function (search) {
            appModel.componentParams = {
              model: appModel
            };
            appModel.currentView('vocabulary');
          });
        },
      };
    }

    return routes;
  }
=======
define(
    (require, factory) => {
        const ko = require('knockout');
        const { AuthorizedRoute } = require('pages/Route');

		function routes(router) {

            const search = new AuthorizedRoute(() => {
                require(['./vocabulary'], function (search) {
                    const view = 'vocabulary';
                    let params = {
                        query: router.qs().query ? unescape(router.qs().query) : null,
                    };
                    router.setCurrentView(view, params);
                });
            });

            const legacySearch = new AuthorizedRoute((query) => {
                window.location = '#/search?query=' + query;
            });

            return {
                'search/:query:': legacySearch,
                '/search': search, 
                'search':search,
            };
        }

        return routes;
    }
>>>>>>> Stashed changes
);