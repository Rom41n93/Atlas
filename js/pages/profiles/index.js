<<<<<<< Updated upstream
define(
  (require, exports) => {
    const buildRoutes = require('./routes');

    return {
      title: 'Profiles',
      buildRoutes,
      baseUrl: 'profile',
      icon: 'user',
    };
  }
=======
define(
  (require, exports) => {
    const ko = require('knockout');
    const buildRoutes = require('./routes');

    return {
      title: ko.i18n('navigation.profiles', 'Profiles'),
      buildRoutes,
      navUrl: () => '#/profiles',
      icon: 'user',
        statusCss: () => ''
    };
  }
>>>>>>> Stashed changes
);