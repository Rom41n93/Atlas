<<<<<<< Updated upstream:js/modules/iranalysis/inputTypes/TimeAtRisk.js
define(['knockout', './FieldOffset'], function (ko, FieldOffset) {

	function TimeAtRisk(data) {
		var self = this;
		data = data || {};
		
		self.start = new FieldOffset(data.start);
		self.end = new FieldOffset(data.end);

	}
	
	return TimeAtRisk;
});
=======
define(['knockout', './FieldOffset'], function (ko, FieldOffset) {

	function TimeAtRisk(data) {
		var self = this;
		data = data || {};

		self.start = new FieldOffset(data.start, 'StartDate');
		self.end = new FieldOffset(data.end, 'EndDate');

	}
	
	return TimeAtRisk;
});
>>>>>>> Stashed changes:js/pages/incidence-rates/inputTypes/TimeAtRisk.js
