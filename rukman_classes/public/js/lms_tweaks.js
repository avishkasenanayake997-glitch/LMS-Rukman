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
	/* ---- Student details card on the profile page (/lms/user/<username>).
	   Data: rukman_classes.profile.get_member_details (see profile.py for who sees what). */

	var ICON = {
		id: '<path d="M16 10h2M16 14h2M6.17 15a3 3 0 0 1 5.66 0"/><circle cx="9" cy="11" r="2"/><rect x="2" y="5" width="20" height="14" rx="2"/>',
		user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
		at: '<circle cx="12" cy="12" r="4"/><path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8"/>',
		phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/>',
		wa: '<path d="M3 21l1.65-4.7A9 9 0 1 1 7.7 19.35z"/><path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"/>',
		mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
		pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
		cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
		book: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
		edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z"/>',
		users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
		badge: '<path d="M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z"/><path d="M8.21 13.89 7 23l5-3 5 3-1.21-9.12"/>',
		check: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
		lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
	}
	function icon(name) {
		return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON[name] + '</svg>'
	}
	function esc(v) {
		return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
		})
	}
	var STATUS = {
		'Approved': ['අනුමතයි', 'ok'],
		'Pending Approval': ['අනුමැතිය බලාපොරොත්තුවෙන්', 'wait'],
		'Rejected': ['ප්‍රතික්ෂේපිතයි', 'no'],
	}
	var MONTHS = ['ජනවාරි', 'පෙබරවාරි', 'මාර්තු', 'අප්‍රේල්', 'මැයි', 'ජූනි', 'ජූලි', 'අගෝස්තු', 'සැප්තැම්බර්', 'ඔක්තෝබර්', 'නොවැම්බර්', 'දෙසැම්බර්']
	function siDate(iso) {
		var d = new Date(iso + 'T00:00:00')
		return isNaN(d) ? iso : d.getFullYear() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getDate()
	}
	function waLink(n) {
		return 'https://wa.me/94' + String(n).replace(/^0/, '')
	}

	var profileCache = {}
	function profileUsername() {
		var m = location.pathname.match(/^\/[^/]+\/user\/([^/]+)/)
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

	function item(iconName, label, value, wide) {
		return '<div class="rk-pitem' + (wide ? ' rk-pwide' : '') + '"><span class="rk-pico">' + icon(iconName) +
			'</span><div><dt>' + label + '</dt><dd>' + value + '</dd></div></div>'
	}

	function renderCard(d, username) {
		return d.kind === 'staff' ? renderStaffCard(d, username) : renderStudentCard(d, username)
	}

	function batchChips(list, empty) {
		if (!list.length) return '<span class="rk-muted">' + empty + '</span>'
		return list.map(function (b) {
			var code = (b.title.match(/\(([A-Z]+)\)\s*$/) || [])[1]
			return '<a class="rk-chip" href="/' + location.pathname.split('/')[1] + '/batches/' + encodeURIComponent(b.name) + '">' +
				(code ? '<b>' + esc(code) + '</b>' : '') + esc(b.title.replace(/\s*\([A-Z]+\)\s*$/, '')) + '</a>'
		}).join('')
	}

	function renderStaffCard(d, username) {
		var dash = '<span class="rk-muted">—</span>'
		var wa = d.whatsapp_no
			? '<a href="' + waLink(d.whatsapp_no) + '" target="_blank" rel="noopener">' + esc(d.whatsapp_no) + '</a>'
			: dash
		var stats =
			'<div><b>' + d.batches.length + '</b><span>පන්ති</span></div>' +
			'<div><b>' + d.course_count + '</b><span>පාඨමාලා</span></div>' +
			'<div><b>' + d.student_count + '</b><span>සිසුන්</span></div>'
		if (d.pending_approvals != null) {
			stats += '<div><b>' + d.pending_approvals + '</b><span><a href="/student-approvals">අනුමැතිය බලාපොරොත්තුවෙන්</a></span></div>'
		}
		var items =
			item('badge', 'තනතුර', d.designation ? esc(d.designation) : dash) +
			item('wa', 'WhatsApp', wa) +
			item('mail', 'ඊමේල්', d.email ? '<a href="mailto:' + esc(d.email) + '">' + esc(d.email) + '</a>' : dash)
		if (d.private) {
			items +=
				item('phone', 'ජංගම අංකය', d.mobile_no ? '<a href="tel:' + esc(d.mobile_no) + '">' + esc(d.mobile_no) + '</a>' : dash) +
				item('id', 'ජා.හැ. අංකය', d.nic ? esc(d.nic) : dash) +
				item('at', 'පරිශීලක නාමය', esc(d.username)) +
				item('pin', 'ලිපිනය', d.address ? esc(d.address) : dash, true)
		}
		var card = document.createElement('section')
		card.id = 'rk-profile-card'
		card.className = 'rk-staff'
		card.dataset.user = username
		card.innerHTML =
			'<header class="rk-phead">' +
				'<div><h2>' + (d.role === 'පරිපාලක' ? 'පරිපාලක තොරතුරු' : 'කථිකාචාර්ය තොරතුරු') + '</h2><p><span class="rk-pid">' + esc(d.id) + '</span>' +
				'<span class="rk-pstatus rk-role">' + esc(d.role) + '</span></p></div>' +
				(d.is_self ? '<button type="button" class="rk-pedit">' + icon('edit') + '<span>විස්තර වෙනස් කරන්න</span></button>' : '') +
			'</header>' +
			'<div class="rk-pstats rk-cols-' + (d.pending_approvals != null ? 4 : 3) + '">' + stats + '</div>' +
			'<dl class="rk-pgrid">' + items + '</dl>' +
			'<div class="rk-pbatches"><h3>' + icon('users') + 'උගන්වන පන්ති</h3><div>' + batchChips(d.batches, 'තවම පන්ති පවරා නැත.') + '</div></div>' +
			(d.is_self ? '<p class="rk-pnote">' + icon('lock') + 'ජා.හැ. අංකය, ජංගම අංකය සහ ලිපිනය පෙනෙන්නේ ඔබට සහ පරිපාලකයින්ට පමණි.</p>' : '')
		var edit = card.querySelector('.rk-pedit')
		if (edit) edit.addEventListener('click', function () { openEditor(d, username) })
		return card
	}

	function renderStudentCard(d, username) {
		var st = STATUS[d.status] || [d.status, 'wait']
		var phone = '<a href="tel:' + esc(d.mobile_no) + '">' + esc(d.mobile_no) + '</a>'
		var wa = d.whatsapp_no
			? '<a href="' + waLink(d.whatsapp_no) + '" target="_blank" rel="noopener">' + esc(d.whatsapp_no) + '</a>'
			: '<span class="rk-muted">—</span>'
		var batches = d.batches.length
			? d.batches.map(function (b) {
				var code = (b.title.match(/\(([A-Z]+)\)\s*$/) || [])[1]
				return '<a class="rk-chip" href="/' + location.pathname.split('/')[1] + '/batches/' + encodeURIComponent(b.name) + '">' +
					(code ? '<b>' + esc(code) + '</b>' : '') + esc(b.title.replace(/\s*\([A-Z]+\)\s*$/, '')) + '</a>'
			}).join('')
			: '<span class="rk-muted">තවම පන්තියකට ලියාපදිංචි වී නැත.</span>'

		var card = document.createElement('section')
		card.id = 'rk-profile-card'
		card.dataset.user = username
		card.innerHTML =
			'<header class="rk-phead">' +
				'<div><h2>ශිෂ්‍ය තොරතුරු</h2><p><span class="rk-pid">' + esc(d.id) + '</span>' +
				'<span class="rk-pstatus rk-' + st[1] + '">' + st[0] + '</span></p></div>' +
				(d.is_self ? '<button type="button" class="rk-pedit">' + icon('edit') + '<span>විස්තර වෙනස් කරන්න</span></button>' : '') +
			'</header>' +
			'<div class="rk-pstats">' +
				'<div><b>' + d.batches.length + '</b><span>පන්ති</span></div>' +
				'<div><b>' + d.course_count + '</b><span>පාඨමාලා</span></div>' +
				'<div><b>' + esc(siDate(d.member_since)) + '</b><span>සාමාජිකත්වය</span></div>' +
			'</div>' +
			'<dl class="rk-pgrid">' +
				item('user', 'සම්පූර්ණ නම', esc(d.full_name)) +
				item('id', 'ජා.හැ. අංකය', esc(d.nic)) +
				item('phone', 'ජංගම අංකය', phone) +
				item('wa', 'WhatsApp', wa) +
				item('at', 'පරිශීලක නාමය', esc(d.username)) +
				item('mail', 'ඊමේල්', d.email ? esc(d.email) : '<span class="rk-muted">—</span>') +
				item('pin', 'ලිපිනය', esc(d.address), true) +
			'</dl>' +
			'<div class="rk-pbatches"><h3>' + icon('book') + 'මගේ පන්ති</h3><div>' + batches + '</div></div>' +
			(d.is_self ? '<p class="rk-pnote">' + icon('lock') + 'නම හෝ ජා.හැ. අංකය වෙනස් කිරීමට පරිපාලක අමතන්න.</p>' : '')

		var edit = card.querySelector('.rk-pedit')
		if (edit) edit.addEventListener('click', function () { openEditor(d, username) })
		return card
	}

	function openEditor(d, username) {
		var wrap = document.createElement('div')
		wrap.className = 'rk-modal'
		wrap.innerHTML =
			'<form class="rk-modal-box" novalidate>' +
				'<h3>සම්බන්ධතා විස්තර</h3>' +
				(d.kind === 'staff' ? '<label>තනතුර<input name="designation" type="text" value="' + esc(d.designation || '') + '" maxlength="140"><small></small></label>' : '') +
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
			fetch('/api/method/rukman_classes.profile.update_my_details', {
				method: 'POST',
				body: new FormData(form),
				headers: { Accept: 'application/json', 'X-Frappe-CSRF-Token': window.csrf_token || '' },
			})
				.then(function (r) { return r.json() })
				.then(function (r) {
					var res = r.message || {}
					if (!res.ok) {
						Object.keys(res.errors || { mobile_no: 'අසාර්ථකයි. නැවත උත්සාහ කරන්න.' }).forEach(function (k) {
							var input = form.querySelector('[name="' + k + '"]')
							if (input) input.parentNode.querySelector('small').textContent = (res.errors || {})[k] || 'අසාර්ථකයි.'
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
	function syncProfileCard() {
		var username = profileUsername()
		var existing = document.getElementById('rk-profile-card')
		if (!username) {
			if (existing) existing.remove()
			return
		}
		if (existing && existing.dataset.user === username && existing.isConnected) return
		if (existing) existing.remove()
		// The card goes between the profile header and the tabs.
		var tabs = document.querySelector('.max-w-4xl [data-slot="tab-buttons"]')
		var anchor = tabs && tabs.closest('.max-w-4xl > div')
		if (!anchor || pending === username) return
		pending = username
		loadDetails(username).then(function (d) {
			pending = null
			if (!d || profileUsername() !== username || document.getElementById('rk-profile-card')) return
			var tabsNow = document.querySelector('.max-w-4xl [data-slot="tab-buttons"]')
			var at = tabsNow && tabsNow.closest('.max-w-4xl > div')
			if (at) at.parentNode.insertBefore(renderCard(d, username), at)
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
