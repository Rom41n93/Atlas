<<<<<<< Updated upstream
define(
  (require, exports) => {
    const buildRoutes = require('./routes');

    return {
      title: 'Jobs',
      buildRoutes,
      baseUrl: 'jobs',
      icon: 'tasks',
    };
  }
=======
define(
  (require, exports) => {
    const ko = require('knockout');
    const buildRoutes = require('./routes');

    return {
      title: ko.i18n('navigation.jobs', 'Jobs'),
      buildRoutes,
      navUrl: () => '#/jobs',
      icon: 'tasks',
			statusCss: () => ''
    };
  }
>>>>>>> Stashed changes
);