Ext.define('MyApp.view.login.LoginFormController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.loginform',
    
    onLoginClick: function() {
        var form = this.getView();
        var values = form.getValues();
        var errorCmp = this.lookupReference('errorMsg');

        if (values.login === 'a' && values.password === 'a') {
           
            if (errorCmp && !errorCmp.isHidden()) {
                errorCmp.hide();
            }
            
            
            var viewport = Ext.ComponentQuery.query('viewport')[0];
            if (viewport) {
                viewport.removeAll(true);
                viewport.add({ xtype: 'mainview' });
            } else {
                form.up('container').add({ xtype: 'mainview' });
                form.destroy();
            }
        } else {
            
            if (errorCmp) {
                errorCmp.show();
            }
        }
    }
});
