Ext.define('MyApp.view.main.MainController', {
    extend: 'Ext.app.ViewController',
    alias: 'controller.main',
    
    requires: [
        'MyApp.store.ProductsStore'
    ],

    onProductsClick: function() {
        var tabPanel = this.lookupReference('mainTabPanel');
        
        var newTab = tabPanel.add({
            title: 'Товары',
            xtype: 'panel',
            layout: 'vbox',
            closable: true,
            items: [
                {
                    xtype: 'component',
                    html: '<div style="padding: 15px; font-size: 18px; font-weight: bold; background: #f5f5f5; border-bottom: 1px solid #ddd;">Список товаров</div>',
                    width: '100%'
                },
                {
                    xtype: 'container',
                    layout: 'hbox',
                    padding: 10,
                    width: '100%',
                    style: 'background: #f9f9f9; border-bottom: 1px solid #eee;',
                    items: [
                        {
                            xtype: 'label',
                            text: 'Фильтры:',
                            style: 'font-weight: bold; margin-right: 10px;',
                            margin: '5 10 0 0'
                        },
                        {
                            xtype: 'textfield',
                            fieldLabel: 'ID товара',
                            labelWidth: 70,
                            emptyText: 'Введите ID...',
                            margin: '0 15 0 0',
                            listeners: {
                                specialkey: function(field, e) {
                                    if (e.getKey() === e.ENTER) {
                                        var grid = field.up('panel').down('grid');
                                        var store = grid.getStore();
                                        var idValue = field.getValue().trim();
                                        
                                        store.clearFilter();
                                        if (idValue) {
                                            var idNum = parseInt(idValue);
                                            if (!isNaN(idNum)) {
                                                store.filter({
                                                    property: 'id',
                                                    value: idNum,
                                                    exactMatch: true
                                                });
                                                Ext.toast('Найдено: ' + store.getCount() + ' товаров');
                                            }
                                        }
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'textfield',
                            fieldLabel: 'Описание',
                            labelWidth: 70,
                            emptyText: 'Введите текст...',
                            margin: '0 15 0 0',
                            listeners: {
                                specialkey: function(field, e) {
                                    if (e.getKey() === e.ENTER) {
                                        var grid = field.up('panel').down('grid');
                                        var store = grid.getStore();
                                        var descValue = field.getValue().trim();
                                        
                                        store.clearFilter();
                                        if (descValue) {
                                            store.filter({
                                                property: 'description',
                                                value: descValue,
                                                anyMatch: true,
                                                caseSensitive: false
                                            });
                                            Ext.toast('Найдено: ' + store.getCount() + ' товаров');
                                        }
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'button',
                            text: 'Сбросить',
                            margin: '0 0 0 10',
                            handler: function(button) {
                                var panel = button.up('panel');
                                var grid = panel.down('grid');
                                var store = grid.getStore();
                                
                                panel.query('textfield').forEach(function(field) {
                                    field.reset();
                                });
                                
                                store.clearFilter();
                                Ext.toast('Фильтры сброшены. Показано: ' + store.getCount() + ' товаров');
                            }
                        }
                    ]
                },
                {
                    xtype: 'grid',
                    flex: 1,
                    width: '100%',
                    store: Ext.create('MyApp.store.ProductsStore'),
                    columns: [
                        { text: 'ID', dataIndex: 'id', width: 50 },
                        { text: 'ИМЯ', dataIndex: 'name', flex: 1 },
                        { text: 'ОПИСАНИЕ', dataIndex: 'description', flex: 2 },
                        { 
                            text: 'ЦЕНА', 
                            dataIndex: 'price', 
                            width: 100,
                            renderer: function(value) {
                                return value ? Ext.util.Format.number(value, '0,000.00') + ' ₽' : '0.00 ₽';
                            }
                        },
                        { 
                            text: 'КОЛ-ВО', 
                            dataIndex: 'quantity', 
                            width: 80,
                            renderer: function(value, metaData) {
                                if (value === 0) {
                                    metaData.tdStyle = 'background-color: #ff4444; color: white; font-weight: bold; text-align: center;';
                                    return value;
                                }
                                return value;
                            }
                        }
                    ],
                    viewConfig: {
                        stripeRows: true
                    }
                }
            ]
        });
        
        tabPanel.setActiveTab(newTab);
        Ext.toast('Создана новая вкладка товаров');
    },

    onLogoutClick: function() {
        var viewport = Ext.ComponentQuery.query('viewport')[0];
        if (viewport) {
            viewport.removeAll(true);
            viewport.add({
                xtype: 'container',
                layout: {
                    type: 'vbox',
                    pack: 'center',
                    align: 'center'
                },
                items: [{ xtype: 'loginform' }]
            });
        }
    }
});