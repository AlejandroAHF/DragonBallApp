//para instalara la libreria de los icono se usa el siguiente comando:npm install react-icons
//buscamos los iconos que necesitamos en: https://react-icons.github.io/react-icons/search/#q=spinner

import { ImSpinner9 } from "react-icons/im";//importamos el icono
import styles from './Loading.module.css'

export const Loading = () => {
  return (
    <div className={styles.loading}>
        <ImSpinner9 className={styles.icon}/>
    </div>
  )
}
