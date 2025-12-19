<<<<<<< Updated upstream
define([
	'knockout',
  'text!./vocabulary.html',
  'providers/Component',
  './components/search',
  './components/import',
  'components/heading',
  'less!./vocabulary.less'
], function (
  ko,
	view,
  Component,
  searchTab,
  importTab
) {
	class Vocabulary extends Component {
		static get name() {
			return 'vocabulary';
		}

		static get view() {
			return view;
		}

		constructor(params) {
			super(params);
      this.tabs = {
        search: {
					viewModel: new searchTab.viewModel(),
					template: searchTab.template
        },
        import: {
          viewModel: new importTab.viewModel({ model: params.model }),
          template: importTab.template
        },
			};

		}
	}

	return Component.build(Vocabulary);
});
=======
define([
	'knockout',
	'text!./vocabulary.html',
	'pages/Page',
	'./components/search',
	'utils/CommonUtils',
	'components/heading',
	'less!./vocabulary.less'
], function (
	ko,
	view,
	Page,
	searchTab,
	commonUtils
) {
		class Vocabulary extends Page {
			constructor(params) {
				super(params);
				this.model = params.model;
				this.query = ko.observable();
			}

			onRouterParamsChanged({ query }) {
				if (query !== undefined) {
					this.query(query);
				}
			}
		}

		return commonUtils.build('vocabulary', Vocabulary, view);
	});
>>>>>>> Stashed changes
