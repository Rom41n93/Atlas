<<<<<<< Updated upstream
define(
  (require, factory) => {
    function routes(appModel) {
      return {        
        '/plp': () => {
          appModel.activePage(this.title);
          require(['plp-browser', 'plp-manager', 'plp-inspector'], function () {
            appModel.componentParams = {
              model: appModel
            };
            appModel.currentView('plp-browser');
          });
        },
        '/plp/:modelId:': (modelId) => {
          appModel.activePage(this.title);
          require(['plp-manager', 'plp-inspector', 'plp-roc', 'plp-calibration', 'plp-spec-editor', 'plp-r-code', 'plp-print-friendly', 'cohort-definition-browser', 'components/atlas.cohort-editor'], function () {
            appModel.currentPatientLevelPredictionId(+modelId);
            appModel.componentParams = {
              model: appModel,
              currentPatientLevelPredictionId: appModel.currentPatientLevelPredictionId,
              currentPatientLevelPrediction: appModel.currentPatientLevelPrediction,
              dirtyFlag: appModel.currentPatientLevelPredictionDirtyFlag,
            };
            appModel.currentView('plp-manager');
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

      const predictionViewEdit = new AuthorizedRoute((analysisId, section, sourceId) => {
        require([
          './prediction-manager',
          './components/editors/evaluation-settings-editor',
          './components/editors/execution-settings-editor',
          './components/editors/model-settings-editor',
          './components/editors/population-settings-editor',
          './components/editors/prediction-covariate-settings-editor',
        ], function() {
          atlasState.predictionAnalysis.selectedId(analysisId);
          router.setCurrentView('prediction-manager', {
            id: analysisId,
            section: section || 'specification',
            sourceId: section === 'executions' ? sourceId : null,
          });
        });
      });

      return {
        '/prediction': new AuthorizedRoute(() => {
          require(['./prediction-browser'], function() {
            router.setCurrentView('prediction-browser');
          })
        }),
        '/prediction/:analysisId:': predictionViewEdit,
        '/prediction/:analysisId:/:section:': predictionViewEdit,
        '/prediction/:analysisId:/:section:/:sourceId:': predictionViewEdit,
      };
    }

    return routes;
  }
>>>>>>> Stashed changes
);