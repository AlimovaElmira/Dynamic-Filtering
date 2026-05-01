# Dynamic-Filtering
Codes I wrote for dynamic filtering with chaining for the Ministry of Ecology

Rekreasiyalar List View Filter Management
This client-side script enhances the Rekreasiyalar List View in Frappe by implementing dependent filtering (cascading dropdowns) for geographical/administrative fields.

Features
Hierarchical Filtering: Automatically filters child fields based on the selected parent field value.

Dynamic Query Reset: Clears child filter values when a parent field is changed to prevent invalid filter combinations.

Real-time Interaction: Uses jQuery events to listen for changes in the filter inputs.

Logic Workflow
The filtering follows this hierarchical structure:
MT (mt_id) → Mesebeylik (mesebeylik_id) → Dolay (dolay_id) → Kvartal (kvartal_id)

1. Filter Constraints (get_query)
mesebeylik_id: Filtered by the selected mt_id.

dolay_id: Filtered by the selected mesebeylik_id.

kvartal_id: Filtered by the selected dolay_id.

2. Auto-Clear Logic
To ensure data consistency, the following reset logic is applied:

Changing MT clears: Mesebeylik, Dolay, and Kvartal.

Changing Mesebeylik clears: Dolay and Kvartal.

Changing Dolay clears: Kvartal.

Installation
Navigate to your custom app.

Locate or create the JavaScript file for the DocType: your_app/your_app/doctype/rekreasiyalar/rekreasiyalar_list.js.

Paste the code into the file.

Run bench clear-cache to ensure the script is loaded.

Code Example
JavaScript
frappe.listview_settings['Rekreasiyalar'] = {
    onload: function(listview) {
        // Sets dynamic filters for child fields
        listview.page.fields_dict['mesebeylik_id'].get_query = function() { ... };
        
        // Handles value resetting on parent change
        listview.page.fields_dict['mt_id'].$input.on('change', function() { ... });
    }
};
Requirements
Frappe Framework: v13, v14, or v15.

DocType: Must contain the fields mt_id, mesebeylik_id, dolay_id, and kvartal_id.
