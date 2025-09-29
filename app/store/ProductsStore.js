Ext.define('MyApp.store.ProductsStore', {
    extend: 'Ext.data.Store',
    alias: 'store.productsstore',
        
    fields: ['id', 'name', 'description', 'price', 'quantity'],
    
    autoLoad: true,
    
    data: [
        { id: 1, name: 'Товар 1', description: 'Описание товара 1', price: 100.50, quantity: 5 },
        { id: 2, name: 'Товар 2', description: 'Описание товара 2', price: 250.75, quantity: 0 },
        { id: 3, name: 'Товар 3', description: 'Описание товара 3', price: 75.25, quantity: 10 },
        { id: 4, name: 'Товар 4', description: 'Описание товара 4', price: 300.00, quantity: 0 },
        { id: 5, name: 'Товар 5', description: 'Описание товара 5', price: 150.80, quantity: 3 }
    ]
});