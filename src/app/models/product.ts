export class Product {
    constructor(
        public id: number | null,
        public title: string,
        public srcImg: string,
        public description: string,
        public price: number
    ) { }
}

export class ProductBuilder {
    private id: number|null;
    private title: string;
    private srcImg: string;
    private description: string;
    private price: number;

    constructor(){
        this.id = null;
        this.title = "";
        this.srcImg = "";
        this.description = "";
        this.price = 0;
    }
    setId(id:number):ProductBuilder{
        this.id = id;
        return this;
    }
    setTitle(title:string):ProductBuilder{
        this.title = title;
        return this;
    }
    setSrcImg(srcImg:string):ProductBuilder{
        this.srcImg = srcImg;
        return this;
    }
    setDescription(description:string):ProductBuilder{
        this.description = description;
        return this;
    }
    setPrice(price:number):ProductBuilder{
        this.price = price;
        return this;
    }
    build():Product{
        return new Product(this.id, this.title, this.srcImg, this.description, this.price);
    }
}