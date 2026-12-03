(() => {
  const categories = [
    { id: 'electronics', name: 'Electronics', icon: 'headphones' },
    { id: 'fashion', name: 'Fashion', icon: 'shirt' },
    { id: 'footwear', name: 'Footwear', icon: 'shoe' },
    { id: 'home-living', name: 'Home & Living', icon: 'home' },
    { id: 'accessories', name: 'Accessories', icon: 'watch' }
  ];
  const image = (photo, width = 700) =>
    'https://images.unsplash.com/photo-' + photo + '?auto=format&fit=crop&w=' + width + '&q=82';
  const entries = [
    ['Electro Studio Headphones','electronics','Electro',2499,3999,4.8,18,'1505740420928-5e560c06d30e','Soft over-ear cushions and a folding design make these wireless headphones an easy travel companion.','1505740106531-4243f3831c78'],
    ['Court Classic Sneakers','footwear','Offbeat',3299,4499,4.6,13,'1542291026-7eec264c27ff','A bold court silhouette with a cushioned footbed and grippy rubber sole.','1608231387042-66d1773070a5'],
    ['Everyday Carry Backpack','accessories','Form & Field',1899,2499,4.7,21,'1553062407-98eeb64c6a62','A compact daypack with internal organization and padded shoulder straps.'],
    ['Arc Analog Watch','accessories','Arc',2999,3799,4.7,9,'1523275335684-37898b6baf30','A clean analog dial in a slim case with an adjustable strap.'],
    ['Core Cotton Tee','fashion','Sunday Standard',799,1099,4.5,30,'1521572163474-6864f9cf17ab','Midweight cotton jersey with a relaxed fit and a ribbed crew neck.'],
    ['Pocket Bluetooth Speaker','electronics','Electro',1799,2499,4.5,14,'1608043152269-423dbba4e7e1','A portable speaker with straightforward controls for listening around the house.'],
    ['Studio Desk Lamp','home-living','Common Room',2199,2799,4.6,8,'1507473885765-e6ed057f782c','A focused desk light with an adjustable shade for work and reading.'],
    ['Low Profile Trainers','footwear','Offbeat',2699,3499,4.4,16,'1600269452121-4f2416e55c28','A low-cut everyday trainer with a flexible outsole and a breathable upper.'],
    ['Weekender Denim Jacket','fashion','Sunday Standard',2799,3299,4.8,7,'1543076447-215ad9ba6923','A structured denim layer with metal buttons and practical chest pockets.'],
    ['Drift Polarized Sunglasses','accessories','Arc',1299,1899,4.4,17,'1511499767150-a48a237f0083','Lightweight frames with polarized lenses and an easy everyday fit.'],
    ['Field Mirrorless Camera','electronics','Fieldwork',38999,42999,4.8,3,'1516035069371-29a1b244cc32','A compact camera for street photography, portraits and weekend trips.'],
    ['Lounge Accent Chair','home-living','Common Room',7499,8999,4.7,5,'1503602642458-232111445657','An accent chair with a supportive seat and a compact footprint.'],
    ['Essential Fleece Hoodie','fashion','Sunday Standard',1599,1999,4.5,24,'1556821840-3a63f95609a7','Soft brushed fleece with a roomy hood and a front pocket.'],
    ['Stride Mesh Runners','footwear','Offbeat',3799,4799,4.6,12,'1600185365483-26d7a4cc7519','A breathable mesh runner with a padded collar and a responsive sole.'],
    ['Canvas Market Tote','accessories','Form & Field',699,899,4.5,19,'1544816155-12df9643f363','A reusable canvas bag with long handles for daily errands.'],
    ['Stoneware Coffee Mug','home-living','Common Room',599,749,4.7,26,'1514228742587-6b1558fcca3d','A glazed stoneware mug with a generous handle and substantial base.'],
    ['Compact Mechanical Keyboard','electronics','Electro',4499,5499,4.8,11,'1587829741301-dc798b83add3','A compact layout frees desk space while keeping a tactile typing feel.'],
    ['Linen Blend Shirt','fashion','Sunday Standard',1499,2099,4.4,15,'1598033129183-c4f50c736f10','A breathable button-front shirt with a light, textured weave.'],
    ['Trail High Tops','footwear','Fieldwork',4599,5299,4.7,0,'1608256246200-53e635b5b65f','A sturdy high-top with a lugged sole and a supportive padded collar.'],
    ['Indoor Planter & Foliage','home-living','Common Room',999,1399,4.6,10,'1485955900006-10f4d324d411','An easy-care foliage plant in a compact planter for a bright indoor spot.']
  ];
  const products = entries.map(([name, categoryId, brand, price, originalPrice, rating, stock, photo, description, alternate], index) => {
    const id = 'PROD' + String(index + 1).padStart(3, '0');
    return {
      id, sku: 'UC-' + id.slice(4), name, description,
      categoryId, categoryName: categories.find(category => category.id === categoryId).name,
      brand, price, originalPrice, currency: 'INR', rating, stock,
      stockStatus: stock ? 'in_stock' : 'out_of_stock', imageUrl: image(photo),
      productUrl: 'product.html?id=' + id,
      gallery: [{ url: image(photo, 1100), label: 'Product photo' }, alternate
        ? { url: image(alternate, 1000), label: 'Lifestyle reference' }
        : { url: image(photo, 1000), label: 'Zoomed detail', zoom: true }]
    };
  });
  window.UrbanCatalog = { categories, products, image };
})();
