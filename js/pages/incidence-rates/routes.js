<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/iranalysis': () => {
          appModel.activePage(this.title);
          require(['ir-browser'], function () {
            appModel.componentParams = {
              model: appModel
            };
            appModel.currentView('ir-browser');
          });
        },
        '/iranalysis/new': (analysisId) => {
          appModel.activePage(this.title);
          require(['ir-manager'], function () {
            appModel.selectedIRAnalysisId(null);
            appModel.componentParams = {
              model: appModel
            };
            appModel.currentView('ir-manager');
          });
        },
        '/iranalysis/:analysisId:/?((\w|.)*)': (analysisId, path) => {
          appModel.activePage(this.title);
          path = path.split("/");
          var activeTab = null;
          if (path.length > 0 && path[0] != "") {
            activeTab = path[0];
          }
          require(['ir-manager'], function () {
            appModel.selectedIRAnalysisId(+analysisId);
            appModel.componentParams = {
              model: appModel,
              activeTab: activeTab
            };
            appModel.currentView('ir-manager');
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
		const atlasState = require('atlas-state');
    function routes(router) {
      return {
        '/iranalysis': new AuthorizedRoute(() =>  {
          require(['./ir-browser'], () => {
            router.setCurrentView('ir-browser');
          });
        }),
        '/iranalysis/:analysisId:/version/:version:': new AuthorizedRoute((analysisId, version) =>  {
          require(['./ir-manager'], () => {
            atlasState.IRAnalysis.selectedId(+analysisId);
            router.setCurrentView('ir-manager', { analysisId, activeTab: 'definition', version });
          });
        }),
        '/iranalysis/:analysisId:/?((\w|.)*)': new AuthorizedRoute((analysisId, path) => {
          analysisId = parseInt(analysisId);
          path = path.split("/");
          let activeTab = null;
          if (path.length > 0 && path[0] !== "") {
            activeTab = path[0];
          }
          let selectedSourceId = null;
          // source_id
          if (path.length > 1 && path[1] !== "") { 
            selectedSourceId = parseInt(path[1]);
          }
          require(['./ir-manager'], function () {
            atlasState.IRAnalysis.selectedId(+analysisId);
            atlasState.IRAnalysis.selectedSourceId(+selectedSourceId);
            router.setCurrentView('ir-manager', { analysisId, activeTab });
          });
        }),
      };
    }

    return routes;
  }
>>>>>>> Stashed changes
);