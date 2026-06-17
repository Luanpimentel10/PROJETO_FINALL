function ProductCard(props) {
  return (
    <div className="product-card">
      <img src={props.image} alt={props.title} />

      <h3>{props.title}</h3>
      <p>{props.description}</p>
      <span>{props.price}</span>
    </div>
  );
}

export default ProductCard;