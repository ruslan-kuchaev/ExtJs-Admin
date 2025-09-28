Ext.define('MyApp.view.login.LoginForm', {
    extend: 'Ext.form.Panel',
    alias: 'widget.loginform',
    controller: 'loginform',
    
    title: 'Авторизация',
    width: 400,
    bodyPadding: 20,
    frame: true,
    resizable: false,
    closable: false,
    layout: 'anchor',
    defaults: {
        anchor: '100%'
    },
    
    items: [{
        xtype: 'textfield',
        name: 'login',
        fieldLabel: 'Логин',
        allowBlank: false,
        emptyText: 'Введите логин'
    }, {
        xtype: 'textfield',
        name: 'password',
        fieldLabel: 'Пароль',
        inputType: 'password',
        allowBlank: false,
        emptyText: 'Введите пароль'
    }, {
        xtype: 'displayfield',
        reference: 'errorMsg',
        hidden: true,
        hideEmptyLabel: false,
        fieldLabel: '&nbsp;',
        labelSeparator: '',
        value: '<span style="color:#c62828;">Неверный логин или пароль</span>'
    }],
    
    dockedItems: [{
        xtype: 'toolbar',
        dock: 'bottom',
        items: [
            '->',
            {
                xtype: 'button',
                text: 'Войти',
                formBind: true,
                handler: 'onLoginClick'
            }
        ]
    }],
    
    
});
