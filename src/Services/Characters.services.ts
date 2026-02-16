import { Iresponse } from "@Interfaces/Characters.interfaces";

export const getCharacters = async(page:number,limit:number) => {//recibimos los parametros
    const response = await fetch(`https://dragonball-api.com/api/characters?page=${page}&limits=${limit}`);//esto es una paginacion ?page=${page}&limits=${limit}
    if(!response.ok){//verificamos si la peticion de la api se a ejecutado correctamente
        throw new Error("peticion API fallida");
    }
    const data:Iresponse = await response.json();
    return data.items
}