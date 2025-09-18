let posts = [1,2,3,4,5];

function obtenerPosts(){
    return new Promise((resolve, reject) => {
        const post = posts;
        if(post){
            resolve(post);
        }else{
            reject(new Error("No se encontraron posts"));
        }
    });
}
async function mostrarPosts(){
    try{
        let post = await obtenerPosts();
        console.log(post);
    }catch(error){
        console.error(error.message);
    }
}

function obtenerPostPorId(id){
    return new Promise((resolve, reject) => {
        const post = posts.find(p => p == id);
        if(post){
            resolve(post);
        }else{
            reject(new Error("Post no encontrado"));
        }
    });
}
async function mostrarPostPorId(id){
    try{
        let post = await obtenerPostPorId(id);
        console.log(post);
    }catch(error){
        console.error(error.message);
    }
}
mostrarPostPorId(3);
mostrarPostPorId(6);

function agregarPost(nuevoPost){
    return new Promise((resolve, reject) => {
        posts.push(nuevoPost);
        resolve(posts);
    });
}
async function mostrarPostsActualizados(nuevoPost){
    try{
        let post = await agregarPost(nuevoPost);
        console.log(post);
    }catch(error){
        console.error(error.message);
    }
}
agregarPost(6);
agregarPost(7);
mostrarPosts();