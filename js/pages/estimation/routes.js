<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/estimation': () => {
          appModel.activePage(this.title);
          require(['cohort-comparison-browser'], function () {
            appModel.componentParams = {
              model: appModel
            };
            appModel.currentView('cohort-comparison-browser');
          });
        },
        '/estimation/:cohortComparisonId:': (cohortComparisonId) => {
          appModel.activePage(this.title);
          require(['cohort-comparison-manager', 'cohort-definition-browser', 'components/atlas.cohort-editor', 'cohort-comparison-print-friendly', 'cohort-comparison-r-code', 'cohort-comparison-multi-r-code'], function () {
            appModel.currentCohortComparisonId(+cohortComparisonId);
            appModel.componentParams = {
              currentCohortComparisonId: appModel.currentCohortComparisonId,
              currentCohortComparison: appModel.currentCohortComparison,
              dirtyFlag: appModel.currentCohortComparisonDirtyFlag,
            };
            appModel.currentView('cohort-comparison-manager');
          });
        },
      };
    }

    return routes;
  }
=======
define((require, factory) => {
  const { AuthorizedRoute } = require('pages/Route');
  const atlasState = require('atlas-state');
    function routes(router) {

      const ccaViewEdit = new AuthorizedRoute((estimationId, section, sourceId) => {
        require(['./cca-manager'], function () {
          atlasState.estimationAnalysis.selectedId(estimationId);
          router.setCurrentView('cca-manager', {
            id: estimationId,
            section: section || 'specification',
            sourceId: section === 'executions' ? sourceId : null,
          });
        });
      });

      return {
        '/estimation': new AuthorizedRoute(() => {
          require(['./estimation-browser'], function () {
            router.setCurrentView('estimation-browser');
          });
        }),
        '/estimation/cca/:estimationId:': ccaViewEdit,
        '/estimation/cca/:estimationId:/:section:': ccaViewEdit,
        '/estimation/cca/:estimationId:/:section:/:sourceId:': ccaViewEdit,
      };
    }

    return routes;
  }
>>>>>>> Stashed changes
);