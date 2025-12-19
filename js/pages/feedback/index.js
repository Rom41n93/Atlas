<<<<<<< Updated upstream
define(
  (require, exports) => {
    const buildRoutes = require('./routes');

    return {
      title: 'Feedback',
      buildRoutes,
      baseUrl: 'feedback', // todo: {href: supportURL, target: targetSupportURL}
      icon: 'comment',
    };
  }
=======
define(
  (require, exports) => {
    const ko = require('knockout');
    const buildRoutes = require('./routes');

    return {
      title: ko.i18n('navigation.feedback', 'Feedback'),
      buildRoutes,
      navUrl: () => '#/feedback',
      icon: 'comment',
			statusCss: () => ''
    };
  }
>>>>>>> Stashed changes
);