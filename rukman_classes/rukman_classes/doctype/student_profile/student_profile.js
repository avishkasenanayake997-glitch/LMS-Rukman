// Copyright (c) 2026, Rukman Classes and contributors
// For license information, please see license.txt

frappe.ui.form.on("Student Profile", {
	refresh(frm) {
		if (frm.is_new()) return;
		const call = (method, args) =>
			frappe.call({ method, args: { profile: frm.doc.name, ...args } }).then(() => frm.reload_doc());

		if (frm.doc.status !== "Approved") {
			frm.add_custom_button(__("Approve"), () => call("rukman_classes.signup.approve")).addClass("btn-primary");
		}
		if (frm.doc.status !== "Rejected") {
			frm.add_custom_button(__("Reject"), () =>
				frappe.prompt(
					{ fieldname: "reason", fieldtype: "Small Text", label: __("Reason (optional)") },
					(v) => call("rukman_classes.signup.reject", { reason: v.reason }),
					__("Reject sign up")
				)
			);
		}
	},
});
