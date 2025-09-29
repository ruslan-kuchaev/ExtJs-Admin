Ext.application({
    name: 'MyApp',

    requires: [
        'MyApp.view.login.LoginForm',
        'MyApp.view.login.LoginFormController',
        'MyApp.view.main.Main',
        'MyApp.view.main.MainController',
        'MyApp.store.ProductsStore'
    ],

    launch: function() {
        Ext.create('Ext.container.Viewport', {
            layout: 'fit',
            items: [{
                xtype: 'container',
                layout: {
                    type: 'vbox',
                    pack: 'center',
                    align: 'center'
                },
                items: [{
                    xtype: 'loginform'
                }]
            }]
        });
    }
});