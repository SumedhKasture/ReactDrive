//C01
const products=[
    {id:"P1",name:"Lamp",priceCents:900},
    {id:"P2",name:"Table Lamp",priceCents: 900},
    {id:"P3",name:"chair",priceCents: 500}
];

let selectProducts=(product,terms,maxCents)=>
{
    return product.filter(ele=>ele.name.includes(terms) && ele.priceCents>=maxCents)
};

let a=selectProducts(products,"Lamp",900);
let b=selectProducts(products,"Table",800);
let c=selectProducts(products,"chair",600);
