 let currentIndex = 0;
 const slides = document.getElementsByClassName("slide");
 const thumbnails =document.getElementsByClassName("thumbnail");
 const lightbox =document.getElementsByClassName("lightbox")[0];
 const lightboxSlide =document.getElementsByClassName("lightbox-slide")[0];
 const lightboxThumb = document.getElementsByClassName("lightbox-thumb");
 const closeBtn = document.getElementsByClassName("close");
 const cartSave= document.getElementsByClassName("cart-save")[0];
 const cart = document.getElementsByClassName("cart");
 const quantitySpan = document.getElementsByClassName("number")[0]

 
 
  let cartItems=[];
  
  let currentQuantity=0
   quantitySpan.textContent=currentQuantity
  const itemPrice=125.00;
 function updateSlides(){
  for(let i = 0 ;i<slides.length;i++){
    slides[i].style.display="none"
    thumbnails[i].classList.remove("active")
  }
  slides[currentIndex].style.display="block"
  thumbnails[currentIndex].classList.add("active")
  currentIndex = (currentIndex + 1)%slides.length
 }

  for (let i =0 ;i<thumbnails.length; i++){
   thumbnails[i].onclick = ()=>{
    currentIndex =i
    updateSlides()
  }
 }
 setInterval(updateSlides,3000)

//end of slider and start of the lightbox
function updateLightbox(){
  lightboxSlide.src=slides[currentIndex].src
  for(let i =0 ; i<lightboxThumb.length;i++){
    lightboxThumb[i].classList.remove("active");
  }
  lightboxThumb[currentIndex].classList.add("active");
  lightbox.style.display="block"
}



for (let i =0 ; i<lightboxThumb.length;i++){
  lightboxThumb[i].onclick = () =>{
    currentIndex = i
     
    updateLightbox()
  }
}



//close button & use Enter for close
  function closeBox(){
     lightbox.style.display="none"
  }

  document.addEventListener("keydown",(event)=>{
    if(event.key==="Enter"){
           lightbox.style.display="none"

    }
  })
 
 //cart
   function cartfunc(){
    if(cartSave.style.display === "none" || cartSave.style.display===""){
    cartSave.style.display="block"
    }else{
    cartSave.style.display="none"
   }
  }
 

 function addTocart(index) {
  if(currentQuantity===0){
      alert("please increase your products")
      return;
  }
  const items={
    id:index,
    src:slides[index].src,
    name:`products${index +1}`,
    quantity:currentQuantity
  }
  
  const existingItem =cartItems.find(item => item.id===index)
 if(existingItem){
  existingItem.quantity++
 }else{
  cartItems.push(items)
 }
  updateCart();
 }



 function updateCart(){
const cartCount = document.getElementById("cart-count");
const cartItemsdiv = document.querySelector("#cart-items");
if(cartItems.length===0){
  cartCount.innerHTML="your cart is empty";
  cartItemsdiv.innerHTML="";
}else{
  cartCount.innerHTML=`${cartItems.reduce((sum,item) =>sum+item.quantity,0)}`
  cartItemsdiv.innerHTML=cartItems.map((item , idx) => `<div class="cart-item">
    <img src="${item.src}" width="50">
    <span>${item.name}-intruduce:Fall Limited Edition Sneakers${item.id +1}</span>
    <span>${(item.quantity * itemPrice).toFixed(2)}</span>
    <span class="removeItem" onclick="removeItem(${item.id})" style="cursor:pointer;">remove</span>
    </div>`)
    const totalPrice = cartItems.reduce((sum, item)=> sum+(item.quantity*itemPrice),0).toFixed(2)
    cartItemsdiv.innerHTML += `<p class="total-price">total price:$${totalPrice}</p>`
    if(cartItems.length>0){
      cartItemsdiv.innerHTML+=`<button type="button"onclick="empty()" class="check  btn">Checkout</button>`
    }
    console.log(cartCount);
    
  }
 }


   function removeItem(itemId){
cartItems=cartItems.filter( item => item.id !==itemId)
     updateCart()
   }
   
 


const minusButton = document.querySelector(".minus")
const plusButton =document.querySelector(".plus")
minusButton.onclick=()=>{
  if(currentQuantity>0){
    currentQuantity --;
    quantitySpan.textContent =currentQuantity;
  }
}

plusButton.onclick=()=>{
 currentQuantity++
     quantitySpan.textContent =currentQuantity;

}

 const addButton = document.querySelector(".add")
 addButton.onclick = () =>{
  addTocart(currentIndex)
 }

function empty(){
  document.querySelectorAll(".cart-item").innerHTML="";
  document.querySelectorAll(".total-price").innerHTML="";
  cartItems=[];
  updateCart();
}


