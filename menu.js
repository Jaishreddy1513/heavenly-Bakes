// !filerItems

function filerItems(category) {
    let cards = document.querySelectorAll(".card")
    let buttons = document.querySelectorAll("#filter_btns button")
    cards.forEach(card => {
        if (category == "All") {
            card.style.display = "flex"
        }
        else {
            if (card.classList.contains(category)) {
                card.style.display = "flex"
            }
            else {
                card.style.display = "none"
            }
        }

    });
    buttons.forEach(btn => {
        btn.classList.remove("active")
    })
    addEventListener("click", (event) => {
        event.target.classList.add("active")
    })

}


// ! add to cart

let cart = []

let cards = document.querySelectorAll(".card ")

cards.forEach(ele => {
    let name = ele.querySelector("#card1 div h2").innerText
    let price = Number(ele.querySelector("#card1 div p").innerText.replace("₹", "").replace("/-", ""))
    let quantity = ele.querySelector("#card2 .card_quantity .quantity")
    let image = ele.querySelector("#card1 img").src
    // console.log(name);
    // console.log(price);
    // console.log(quantity);
    let plus = ele.querySelector("#card2 .card_quantity .plus")
    // console.log(plus);

    plus.addEventListener("click", () => {
        quantity.innerText = Number(quantity.innerText) + 1
    })
    let minus = ele.querySelector("#card2 .card_quantity .minus")
    minus.addEventListener("click", () => {
        let current = Number(quantity.innerText)
        if (current > 0) {
            quantity.innerText = current - 1
        }
    })


    //!addtocart
    let addtocart = ele.querySelector("#card2 button")
    addtocart.addEventListener("click", (event) => {
        let qty = Number(quantity.innerText)
        if (qty > 0) {
            let exitstingItems = cart.find((item) => {
                return item.name == name
            })
            if (exitstingItems) {
                exitstingItems.qty += qty
            }
            else {
                cart.push({ name, qty, price, image })
            }
            updateCart()

            console.log(cart);
        }
        else {
            alert("quantity is 0")
        }

        
    })


    function updateCart() {
        let totalQty = 0;
        let totalPrice = 0;

        cart.forEach((item) => {
            totalQty += item.qty
            totalPrice += item.price * item.qty
        })

        let cart_qty = document.querySelector(".cart_quantity")
        let cart_price = document.querySelector("#cart_price")
        cart_qty.innerText = totalQty
        cart_price.innerText = `₹${totalPrice}`

        additem()
        del()




    }


    function del() {
        let item_list = document.querySelectorAll(".item_info")
        item_list.forEach((ele) => {
            let name_del = ele.querySelector("aside #name").innerHTML.replace("PRODUCT:", "")
            // let num = ele.querySelector("aside #qty").innerHTML
            // console.log(num);
            let del = ele.querySelector("aside #del")
            del.addEventListener("click", () => {
                cart = cart.filter((itm) => {
                    return itm["name"] !== name_del
                })
                updateCart()
            })
        })
    }


    function additem() {
        let item_in_cart = document.querySelector("#sidebar_two")
        item_in_cart.innerHTML = ""
        cart.forEach((item) => {
            item_in_cart.innerHTML += `
                <div class="item_info" style="display: flex; justify-content: center; align-items: center; margin: 10px 20px; gap: 10px; border: 2px solid black; border-radius: 10px;">
                <img src="${item.image}" alt="" height="100px" width="100px" style="border-radius: 20px;">
                <aside style="width: 100%;">
                    <h2 style="font-size: 20px; " id="name">PRODUCT:${item.name}</h2>
                    <h2 style="font-size: 20px;" id="qty">Quantity:${item.qty}</h2>
                    <h2 style="font-size: 20px;" id="price">Price:${item.price}</h2>
                    <i class="ri-delete-bin-6-line" id="del" style="cursor: pointer;"></i>
                </aside>
                </div>
        `
        })

    }


});




//! nav
let add_cart = document.querySelector("#nav_3 .ri-shopping-cart-2-line")
let close_cart = document.querySelector("#sidebar #sidebar_one i")

close_cart.addEventListener("click", () => {
    let sidebar = document.querySelector("#sidebar")
    sidebar.style.right = "-500px"
    // sidebar.style.display = "none"

})

add_cart.addEventListener("click", () => {
    let sidebar = document.querySelector("#sidebar")
    sidebar.style.right = "0"
    // sidebar.style.display = "flex"
})



