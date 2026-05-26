export class ProductSave {
    constructor(
        public name: string, 
        public description: string, 
        public price_buy: number,
        public sale_price_min: number, 
        public sale_price: number, 
        public stock: number,
        public sales: number, 
        public categories: string[]
    ) { }

}

export class ProductSaveBuilder {
    private _name: string;
    private _description: string;
    private _price_buy: number;
    private _sale_price_min: number;
    private _sale_price: number;
    private _stock: number;
    private _sales: number;
    private _categories: string[];

    constructor(){
        this._name = "";
        this._description = "";
        this._price_buy = 0;
        this._sale_price_min = 0;
        this._sale_price = 0;
        this._stock = 0;
        this._sales = 0;
        this._categories = [];
    }

    public name(name: string): ProductSaveBuilder {
        this._name = name;
        return this;
    }
    public description(description: string): ProductSaveBuilder {
        this._description = description;
        return this;
    }

    public price_buy(price_buy: number): ProductSaveBuilder {
        this._price_buy = price_buy;
        return this;
    }
    public sale_price_min(sale_price_min: number): ProductSaveBuilder {
        this._sale_price_min = sale_price_min;
        return this;
    }
    public sale_price(sale_price: number): ProductSaveBuilder {
        this._sale_price = sale_price;
        return this;
    }
    public stock(stock: number): ProductSaveBuilder {
        this._stock = stock;
        return this;
    }
    public sales(sales: number): ProductSaveBuilder {
        this._sales = sales;
        return this;
    }

    public categories(categories: string[]): ProductSaveBuilder {
        this._categories = categories;
        return this;
    }

    public build(): ProductSave {
        return new ProductSave(this._name, this._description, this._price_buy,
            this._sale_price_min, this._sale_price, this._stock, this._sales,
            this._categories);
    }

}



//String name, String description, Long price_buy,
//Long sale_price_min, Long sale_price, Long stock,
//List<String> categories, Long sales


export class Product {

    constructor(
        public id: number, 
        public name: string, 
        public description: string, 
        public price_buy: number,
        public sale_price_min: number, 
        public sale_price: number, 
        public stock: number,
        public sales: number, 
        public categories: string[], 
        public image_url: string
    ) { }
    
}

// "id": 1,
// "name": "tanga",
// "description": "tanga roja talle M",
// "price_buy": 6500,
// "sale_price_min": 8500,
// "sale_price": 12000,
// "stock": 6,
// "categories": [
//     "ropa",
//     "colales",
//     "vedetina"
// ],
// "sales": 10,
// "image_url": "http://localhost:8080/uploads/jean.jpg"