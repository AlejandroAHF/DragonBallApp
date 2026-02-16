import { useEffect , useState} from "react"
import styles from './Character.module.css'
import { Loading } from "@Componentes/Loading/Loading";//si te preguntas que onda con el "@Componentes" ve a vite.config.ts
import { ErrorApi } from "@Componentes/ErrorApi/ErrorApi";
import { FcLike } from "react-icons/fc";
import {getCharacters} from "../../Services/Characters.services";
import { Item } from "@Interfaces/Characters.interfaces";
//ingresamos el siguiente comando en la terminal: npm i swr
//y digitamos la siguiente importacion
import useSWR from "swr";

/* si aparecen errores en la consola aunque funcione la app, tenemos que recargar la pagina */

export const Character = () => {
    //creamos el usestate que nos almacenara el numero de pagina
    const [page,setPage] = useState<number>(1)//inicalizamos el state en 1

    //de esta manera se puede mandar los parametros a una funcion
    //y de esta manera se puede llamar una funcion asincronica
    const fetcher = () => getCharacters(page,15);

    //con esto capturamos la data y cualquier error y el estado del loading
    //tambien podemos hacerlo de esta manera: const {data,error,isLoading} = useSWR(fetcher)
    const {data,error,isLoading} = useSWR(`api/characters?page=${page}`,fetcher)//con esto hacemos un refresh: ?page=${page}

    const handleNextPage = () => {
        setPage(page+1)
    }

    const handlePreviousPage = () => {
        if(page <= 1){
            setPage(1)
        }else{
            setPage(page-1)
        }
    }

    if(isLoading){//vericamos si loading es verdadero, y si es verdadero se va a importar el componente loading
        return <Loading/>
    }

    if(error){
        return <ErrorApi/>
    }

  return (
    <div>
        <h1>Dragon Ball characters</h1>
        <div className={styles.container}>
            {data?.map((character)=>(//el data proviene de: const {data,error,isLoading} = useSWR('api/characters',getCharacters)
                <div key={character.id} className={styles.card}> {/* cada ves que recoramos la appi con un map siempre tenemos que usar el key para que no se confunda */}
                    <img src={character.image} alt={character.name} />
                    <h3>{character.name}</h3>
                    <p>{character.description}</p>
                    <div className={styles.footer}>
                        <FcLike/>
                    </div>
                </div>
            ))}
        </div>
        {/* paginacion */}
        <div className={styles.containerButtons}>
            <button onClick={handlePreviousPage}>Previous</button>
            <span>page {page}</span>
            <button onClick={handleNextPage}>Next</button>
        </div>
    </div>
  )
}
