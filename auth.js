// ================= USERS STORAGE =================

function getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
    localStorage.setItem("users", JSON.stringify(users));
}

// ================= REGISTER =================

function registerUser(name, email, password) {

    const users = getUsers();

    const exists = users.find(u => u.email === email);

    if (exists) {
        return { success:false, message:"User already exists" };
    }

    const newUser = {
        id: Date.now(),
        name,
        email,
        password
    };

    users.push(newUser);
    saveUsers(users);

    localStorage.setItem("currentUser", JSON.stringify(newUser));

    return { success:true };
}

// ================= LOGIN =================

function loginUser(email, password) {

    const users = getUsers();

    const user = users.find(
        u => u.email === email && u.password === password
    );

    if (!user) {
        return { success:false, message:"Wrong email or password" };
    }

    localStorage.setItem("currentUser", JSON.stringify(user));

    return { success:true };
}

// ================= SESSION =================

function getCurrentUser(){
    return JSON.parse(localStorage.getItem("currentUser"));
}

function logout(){
    localStorage.removeItem("currentUser");
}

// ================= CART SYSTEM =================

function getCartKey(){
    const user = getCurrentUser();
    if(!user) return null;
    return "cart_" + user.id;
}

function getCart(){
    const key = getCartKey();
    if(!key) return [];
    return JSON.parse(localStorage.getItem(key)) || [];
}

function saveCart(cart){
    const key = getCartKey();
    if(!key) return;
    localStorage.setItem(key, JSON.stringify(cart));
}

function addItemToCart(product){

    let cart = getCart();

    const existing = cart.find(p => p.id === product.id);

    if(existing){
        existing.qty++;
    } else {
        cart.push({...product, qty:1});
    }

    saveCart(cart);
}

function removeItemFromCart(id){
    let cart = getCart().filter(p => p.id !== id);
    saveCart(cart);
}

function updateQty(id, qty){
    let cart = getCart();

    const item = cart.find(p => p.id === id);
    if(item) item.qty = qty;

    saveCart(cart);
}

function clearCart(){
    saveCart([]);
}