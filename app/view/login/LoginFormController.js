Ext.define('MyApp.view.login.LoginFormController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.loginform',
    
    onLoginClick: function() {
        var form = this.getView();
        var values = form.getValues();
        var errorCmp = this.lookupReference('errorMsg');

        if (values.login === 'admin' && values.password === 'padmin') {
           
            if (errorCmp && !errorCmp.isHidden()) {
                errorCmp.hide();
            }
            
            form.hide();
        } else {
            
            if (errorCmp) {
                errorCmp.show();
            }
        }
    }
});
