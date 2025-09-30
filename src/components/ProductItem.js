// import React from 'react';
// import { useDispatch } from 'react-redux';
// import { deleteProduct, updateProduct } from '../redux/actions';

// function ProductItem({ product }) {
//   const dispatch = useDispatch();

//   const handleDelete = () => {
//   if (window.confirm(`Delete "${product.title}"?`)) {
//     dispatch(deleteProduct(product.id));
//     alert('Product deleted successfully!');
//   }
// };

// const handleUpdate = () => {
//   const updated = { ...product, price: product.price + 100 };
//   dispatch(updateProduct(updated));
//   alert('Price updated successfully!');
// };

//   return (
//     <div className="col-md-4 mb-3">
//       <div className="card h-100">
//         <img src={product.image} className="card-img-top" alt={product.title} style={{ height: '200px', objectFit: 'cover' }} />
//         <div className="card-body">
//           <h5>{product.title}</h5>
//           <p>₹{product.price}</p>
//           <p><strong>Category:</strong> {product.category}</p>
//           <button className="btn btn-warning me-2" onClick={handleUpdate}>Update Price</button>
//           <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductItem;


import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteProduct, updateProduct } from '../redux/actions';

function ProductItem({ product }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [newPrice, setNewPrice] = useState(product.price);

  const handleDelete = () => {
    if (window.confirm(`Delete "${product.title}"?`)) {
      dispatch(deleteProduct(product.id));
      alert('Product deleted successfully!');
    }
  };

  const handleUpdate = () => {
    if (!editing) {
      setEditing(true);
      return;
    }
    if (!newPrice || isNaN(newPrice)) {
      alert('Please enter a valid price');
      return;
    }
    const updated = { ...product, price: Number(newPrice) };
    dispatch(updateProduct(updated));
    alert('Price updated successfully!');
    setEditing(false); 
  };

  return (
    <div className="col-md-4 mb-3">
      <div className="card h-100">
        <img
          src={product.image}
          className="card-img-top"
          alt={product.title}
          style={{ height: '200px', objectFit: 'contain' }}
        />
        <div className="card-body">
          <h5>{product.title}</h5>
          <p>₹{product.price}</p>
          <p><strong>Category:</strong> {product.category}</p>

          {/* Show input only when editing */}
          {editing && (
            <input
              type="number"
              value={newPrice}
              onChange={(e) => setNewPrice(e.target.value)}
              className="form-control mb-2"
              placeholder="Enter new price"
            />
          )}

          <button className="btn btn-warning me-2" onClick={handleUpdate}>
            {editing ? "Save Price" : "Update Price"}
          </button>
          <button className="btn btn-danger" onClick={handleDelete}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductItem;
