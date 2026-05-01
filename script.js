frappe.listview_settings['Rekreasiyalar'] = {
    onload: function(listview) {
        
        listview.page.fields_dict['mesebeylik_id'].get_query = function() {
            let mt = listview.page.fields_dict['mt_id'].get_value();
            if (mt) {
                return { filters: { 'rmtm_id': mt } };
            }
        };

        listview.page.fields_dict['dolay_id'].get_query = function() {
            let mesebeylik = listview.page.fields_dict['mesebeylik_id'].get_value();
            if (mesebeylik) {
                return { filters: { 'mesebeylik_id': mesebeylik } };
            }
        };

        listview.page.fields_dict['kvartal_id'].get_query = function() {
            let dolay = listview.page.fields_dict['dolay_id'].get_value();
            if (dolay) {
                return { filters: { 'dolay_id': dolay } };
            }
        };


        listview.page.fields_dict['mt_id'].$input.on('change', function() {
            listview.page.fields_dict['mesebeylik_id'].set_value('');
            listview.page.fields_dict['dolay_id'].set_value('');
            listview.page.fields_dict['kvartal_id'].set_value('');
        });

        listview.page.fields_dict['mesebeylik_id'].$input.on('change', function() {
            listview.page.fields_dict['dolay_id'].set_value('');
            listview.page.fields_dict['kvartal_id'].set_value('');
        });

        listview.page.fields_dict['dolay_id'].$input.on('change', function() {
            listview.page.fields_dict['kvartal_id'].set_value('');
        });
    }
};
