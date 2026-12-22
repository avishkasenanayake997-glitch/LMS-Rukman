# Copyright (c) 2026, Rukman Classes and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

from rukman_classes.signup import normalize_nic, normalize_phone


class StaffProfile(Document):
	def validate(self):
		if self.nic:
			nic = normalize_nic(self.nic)
			if not nic:
				frappe.throw(frappe._("Invalid NIC number: {0}").format(self.nic))
			self.nic = nic
		for field in ("mobile_no", "whatsapp_no"):
			value = self.get(field)
			if value:
				phone = normalize_phone(value)
				if not phone:
					frappe.throw(frappe._("Invalid phone number: {0}").format(value))
				self.set(field, phone)
