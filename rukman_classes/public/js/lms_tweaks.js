/* Rukman Classes tweaks for the Frappe LMS single-page app.
 *
 * Loaded in <head> by rukman_classes/www/_lms.html, before the LMS app starts.
 * The LMS app itself is not modified. The server enforces the same rules
 * (rukman_classes/access.py); this file only keeps the UI in step with them.
 *
 * window.rkLms = { student: true|false } is set by _lms.html.
 */
;(function () {
	var cfg = window.rkLms || {}
	var root = document.documentElement

	/* ---- Pages nobody (or no student) may open: send them to the courses list. */

	// Certifications are not used in this LMS, for anyone.
	var BLOCKED_FOR_ALL = [
		/^\/[^/]+\/certified-participants(\/|$)/,
		/^\/[^/]+\/courses\/[^/]+\/certification(\/|$)/,
		/^\/[^/]+\/batches\/[^/]+\/certificates(\/|$)/,
		/^\/[^/]+\/user\/[^/]+\/certificates(\/|$)/,
	]
	var BLOCKED_FOR_STUDENTS = [/^\/[^/]+\/(statistics|job-openings?)(\/|$)/]
	var blocked = BLOCKED_FOR_ALL.concat(cfg.student ? BLOCKED_FOR_STUDENTS : [])

	function guard() {
		var path = location.pathname
		for (var i = 0; i < blocked.length; i++) {
			if (blocked[i].test(path)) {
				location.replace('/' + path.split('/')[1] + '/courses')
				return
			}
		}
	}
	;['pushState', 'replaceState'].forEach(function (name) {
		var original = history[name]
		history[name] = function () {
			var result = original.apply(this, arguments)
			guard()
			return result
		}
	})
	window.addEventListener('popstate', guard)
	guard()

	/* ---- Text in the UI that changes or goes away. */

	root.classList.add('rk-no-certification')
	if (cfg.student) root.classList.add('rk-student')

	// Exact label text -> new text.
	var RENAME = {
		'Pricing and certification': 'Pricing',
		'Enrollment & Certification': 'Enrollment',
	}
	if (cfg.student) {
		// Course and batch lists show a student only what they are enrolled in.
		RENAME['All Courses'] = 'My Courses'
		RENAME['Upcoming Batches'] = 'My Batches'
		RENAME['Enrolled Batches'] = 'My Batches'
	}

	// Checkboxes and toggles about certificates: the whole control is hidden.
	var HIDE_CHECKBOX = {
		Certification: 1,
		'Certification available': 1,
		'Completion certificate': 1,
		'Paid certificate': 1,
	}

	function hideCheckbox(textNode) {
		var el = textNode.parentElement
		while (el && el !== document.body) {
			if (el.querySelector && el.querySelector('input[type="checkbox"]')) {
				// Hide the tooltip wrapper of a filter toggle too, if there is one.
				var outer = el.parentElement
				if (outer && outer.children.length === 1) el = outer
				el.style.display = 'none'
				return
			}
			el = el.parentElement
		}
	}

	function scan(node) {
		if (!node) return
		var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT)
		var t
		var hide = []
		while ((t = walker.nextNode())) {
			var text = t.nodeValue.trim()
			if (!text) continue
			if (RENAME[text]) t.nodeValue = t.nodeValue.replace(text, RENAME[text])
			else if (HIDE_CHECKBOX[text]) hide.push(t)
		}
		hide.forEach(hideCheckbox)
	}

	new MutationObserver(function (records) {
		records.forEach(function (r) {
			if (r.type === 'characterData') return scan(r.target.parentNode)
			r.addedNodes.forEach(function (n) {
				scan(n.nodeType === 1 ? n : n.parentNode)
			})
		})
	}).observe(root, { childList: true, subtree: true, characterData: true })
})()
