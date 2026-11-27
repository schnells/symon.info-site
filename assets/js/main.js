/*
	Vanilla JS — replaces jQuery and the HTML5UP helper scripts.
	Only the behaviour this page needs is kept: trigger the initial
	CSS animations once everything has loaded.
*/

(function () {
	'use strict';

	window.addEventListener('load', function () {
		window.setTimeout(function () {
			document.body.classList.remove('is-preload');
		}, 100);
	});
})();
