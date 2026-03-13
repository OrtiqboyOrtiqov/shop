let wrap = document.querySelector('.wrap')
function create() {
    fetch('https://fakestoreapi.com/products')
        .then(response => response.json())
        .then(data => {
            return (
                wrap.innerHTML = data.map((product, index) => (
                    `
                <div class="card">
                    <div class="card-header">
                        <img src=${product.image} alt="rover" />
                    </div>
                    <div class="card-body">
                        <span class="tag tag-teal">${product.category}</span>
                        <h4>
                           ${product.title}
                        </h4>
                        <p>
                            ${product.description}
                        </p>  
                        <div class="price">
                            <h3>${product.price}$</h3>
                        </div>
                        <div class="btn">
                            <button>Add +</button>
                        </div>
                    </div>
                </div>
                `
                )).join('')
            )
        });


}

create()