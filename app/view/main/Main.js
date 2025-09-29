Ext.define('MyApp.view.main.Main', {
    extend: 'Ext.container.Container',
    alias: 'widget.mainview',
    controller: 'main',
    layout: {
        type: 'vbox',
        align: 'stretch',
        pack: 'start'
    },

    items: [{
        xtype: 'container',
        height: 70,
        style: '',
        layout: 'hbox',
        items: [{
            xtype: 'component',
            html: '<span style="color: white; font-weight: bold; font-size: 16px;">Учет товаров</span>',
            style: 'padding: 25px 20px 20px 20px;'
        }, {
            xtype: 'button',
            text: 'Товары',
            handler: 'onProductsClick',
            style: 'margin: 20px 10px 20px 0;'
        }, {
            xtype: 'button',
            text: 'Выход',
            handler: 'onLogoutClick',
            style: 'margin: 20px 20px 20px 0;'
        }]
    }, {
        xtype: 'container',
        style: 'background-color: #424242;',
        layout: 'fit',
        items: [{
            xtype: 'tabpanel',
            reference: 'mainTabPanel',
            activeTab: 0,
            bodyStyle: 'margin: 0; padding: 0;',
            
        }]
    }]
});

