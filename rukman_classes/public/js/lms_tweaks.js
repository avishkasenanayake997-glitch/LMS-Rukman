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

	// Certifications, jobs and programming exercises are not used in this LMS, for anyone.
	var BLOCKED_FOR_ALL = [
		/^\/[^/]+\/certified-participants(\/|$)/,
		/^\/[^/]+\/courses\/[^/]+\/certification(\/|$)/,
		/^\/[^/]+\/batches\/[^/]+\/certificates(\/|$)/,
		/^\/[^/]+\/user\/[^/]+\/certificates(\/|$)/,
		/^\/[^/]+\/job-openings?(\/|$)/,
		/^\/[^/]+\/programming-exercises?(\/|-submission\/|$)/,
	]
	var BLOCKED_FOR_STUDENTS = [/^\/[^/]+\/statistics(\/|$)/]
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

	// Form controls about unused features (certificates, programming exercises):
	// the whole control, label included, is hidden. Matched on the exact label text.
	var HIDE_CONTROL = {
		Certification: 1,
		'Certification available': 1,
		'Completion certificate': 1,
		'Paid certificate': 1,
		'Certificate Email Template': 1,
		'Programming exercises': 1,
	}
	var CONTROL = 'input, select, textarea, button[role="combobox"], [role="switch"], [contenteditable="true"]'

	function hideControl(textNode) {
		var el = textNode.parentElement
		while (el && el !== document.body) {
			if (el.querySelector && el.querySelector(CONTROL)) {
				// Never hide a container that holds other fields too (a whole settings section).
				if (el.querySelectorAll('label').length > 1 || el.querySelectorAll(CONTROL).length > 3) return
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
			else if (HIDE_CONTROL[text]) hide.push(t)
		}
		hide.forEach(hideControl)
	}

	new MutationObserver(function (records) {
		records.forEach(function (r) {
			if (r.type === 'characterData') return scan(r.target.parentNode)
			r.addedNodes.forEach(function (n) {
				scan(n.nodeType === 1 ? n : n.parentNode)
			})
		})
	}).observe(root, { childList: true, subtree: true, characterData: true })
	/* ---- Sign-up details on the profile page (/lms/user/<username>, About tab).
	   Drawn in the LMS's own style (its utility classes), under the About section.
	   Data: rukman_classes.profile.get_member_details (see profile.py for who sees what). */

	function esc(v) {
		return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
		})
	}
	function waLink(n) {
		return 'https://wa.me/94' + String(n).replace(/^0/, '')
	}

	var profileCache = {}
	// Only the About tab: /<lms>/user/<username> with nothing after it.
	function profileUsername() {
		var m = location.pathname.match(/^\/[^/]+\/user\/([^/]+)\/?$/)
		return m ? decodeURIComponent(m[1]) : null
	}
	function loadDetails(username, fresh) {
		if (!fresh && profileCache[username]) return profileCache[username]
		profileCache[username] = fetch(
			'/api/method/rukman_classes.profile.get_member_details?username=' + encodeURIComponent(username),
			{ headers: { Accept: 'application/json' } }
		)
			.then(function (r) { return r.ok ? r.json() : {} })
			.then(function (r) { return r.message || null })
			.catch(function () { return null })
		return profileCache[username]
	}

	function row(label, value) {
		return '<div class="rk-drow"><dt class="text-p-sm text-ink-gray-5">' + label + '</dt>' +
			'<dd class="text-base text-ink-gray-8">' + (value || '<span class="text-ink-gray-4">—</span>') + '</dd></div>'
	}

	function renderCard(d, username) {
		var phone = d.mobile_no ? '<a href="tel:' + esc(d.mobile_no) + '">' + esc(d.mobile_no) + '</a>' : ''
		var wa = d.whatsapp_no ? '<a href="' + waLink(d.whatsapp_no) + '" target="_blank" rel="noopener">' + esc(d.whatsapp_no) + '</a>' : ''
		var rows = row('සම්පූර්ණ නම', esc(d.full_name)) + row('පරිශීලක නාමය', esc(d.username)) + row('WhatsApp අංකය', wa)
		// Private part: the person themselves and admins (the server leaves it out for anyone else).
		if (d.kind === 'student' || d.private) {
			rows = row('සම්පූර්ණ නම', esc(d.full_name)) +
				row('ජා.හැ. අංකය (NIC)', esc(d.nic)) +
				row('පරිශීලක නාමය', esc(d.username)) +
				row('ජංගම අංකය', phone) +
				row('WhatsApp අංකය', wa) +
				row('ලිපිනය', esc(d.address))
		}

		var card = document.createElement('div')
		card.id = 'rk-profile-card'
		card.className = 'mt-7 mb-10'
		card.dataset.user = username
		card.innerHTML =
			'<div class="rk-dhead mb-3">' +
				'<h2 class="text-lg-semibold text-ink-gray-9">පෞද්ගලික විස්තර</h2>' +
				(d.is_self ? '<button type="button" class="rk-dedit text-base text-ink-gray-8">' +
					'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>' +
					'<span>වෙනස් කරන්න</span></button>' : '') +
			'</div>' +
			'<dl class="rk-dgrid">' + rows + '</dl>' +
			(d.is_self && d.kind === 'student'
				? '<p class="text-p-sm text-ink-gray-5 mt-3">නම හෝ ජා.හැ. අංකය වෙනස් කිරීමට පරිපාලක අමතන්න.</p>'
				: '')

		var edit = card.querySelector('.rk-dedit')
		if (edit) edit.addEventListener('click', function () { openEditor(d, username) })
		return card
	}

	function openEditor(d, username) {
		var wrap = document.createElement('div')
		wrap.className = 'rk-modal'
		wrap.innerHTML =
			'<form class="rk-modal-box" novalidate>' +
				'<h3 class="text-xl-semibold text-ink-gray-9">පෞද්ගලික විස්තර</h3>' +
				'<label>ජංගම අංකය *<input name="mobile_no" type="tel" value="' + esc(d.mobile_no) + '" maxlength="15"><small></small></label>' +
				'<label>WhatsApp අංකය<input name="whatsapp_no" type="tel" value="' + esc(d.whatsapp_no || '') + '" maxlength="15"><small></small></label>' +
				'<label>ලිපිනය' + (d.kind === 'staff' ? '' : ' *') + '<textarea name="address" rows="3" maxlength="300">' + esc(d.address) + '</textarea><small></small></label>' +
				'<div class="rk-modal-actions"><button type="button" class="rk-btn-ghost">අවලංගු කරන්න</button>' +
				'<button type="submit" class="rk-btn-solid">සුරකින්න</button></div>' +
			'</form>'
		function close() { wrap.remove() }
		wrap.addEventListener('click', function (e) { if (e.target === wrap) close() })
		wrap.querySelector('.rk-btn-ghost').addEventListener('click', close)
		wrap.querySelector('form').addEventListener('submit', function (e) {
			e.preventDefault()
			var form = e.target
			var save = form.querySelector('.rk-btn-solid')
			form.querySelectorAll('small').forEach(function (s) { s.textContent = '' })
			save.disabled = true
			var body = new FormData(form)
			if (d.kind === 'staff' && d.designation) body.append('designation', d.designation)
			fetch('/api/method/rukman_classes.profile.update_my_details', {
				method: 'POST',
				body: body,
				headers: { Accept: 'application/json', 'X-Frappe-CSRF-Token': window.csrf_token || '' },
			})
				.then(function (r) { return r.json() })
				.then(function (r) {
					var res = r.message || {}
					if (!res.ok) {
						var errors = res.errors || { mobile_no: 'අසාර්ථකයි. නැවත උත්සාහ කරන්න.' }
						Object.keys(errors).forEach(function (k) {
							var input = form.querySelector('[name="' + k + '"]')
							if (input) input.parentNode.querySelector('small').textContent = errors[k]
						})
						return
					}
					close()
					var old = document.getElementById('rk-profile-card')
					if (old) old.remove()
					loadDetails(username, true)
					syncProfileCard()
				})
				.finally(function () { save.disabled = false })
		})
		document.body.appendChild(wrap)
		wrap.querySelector('input').focus()
	}

	var pending = null
	function profileContainer() {
		// The column that holds the profile header, the tabs and the tab's content.
		var tabs = document.querySelector('.max-w-4xl [data-slot="tab-buttons"]')
		return tabs && tabs.closest('.max-w-4xl')
	}
	function syncProfileCard() {
		var username = profileUsername()
		var existing = document.getElementById('rk-profile-card')
		if (!username) {
			if (existing) existing.remove()
			return
		}
		var container = profileContainer()
		if (existing && existing.dataset.user === username && existing.parentNode === container && !existing.nextElementSibling) return
		if (existing) existing.remove()
		if (!container || pending === username) return
		pending = username
		loadDetails(username).then(function (d) {
			pending = null
			var at = profileContainer()
			if (!d || !at || profileUsername() !== username || document.getElementById('rk-profile-card')) return
			// After the About section, as the last block of the column.
			at.appendChild(renderCard(d, username))
		})
	}
	var syncQueued = false
	new MutationObserver(function () {
		if (syncQueued) return
		syncQueued = true
		requestAnimationFrame(function () { syncQueued = false; syncProfileCard() })
	}).observe(root, { childList: true, subtree: true })
	window.addEventListener('popstate', syncProfileCard)
})()
