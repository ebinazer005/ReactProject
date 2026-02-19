import ProductItem from './ProductItem';
import classes from './Products.module.css';


const Products = (props) => {

  const Dummy_data =[
  {
    id :1,
    title : 'Test',
    price : 6,
    description : 'This is a first product - amazing!' 

  },
  {
    id :2,
    title : 'Test 2',
    price : 8,
    description : 'This is a first product - amazing!' 

  },
]
  return (
    <section className={classes.products}>
      <h2>Buy your favorite products</h2>
      {Dummy_data.map((item)=>(
        <ul key = {item.id}>
        <ProductItem
          id = {item.id}
          title={item.title}
          price={item.price}
          description={item.description}
        />
      </ul>

      ))}
    </section>
  );
};

export default Products;
