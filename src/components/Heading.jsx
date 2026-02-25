import styles from "./Heading.module.css"
export function Heading(props){
    let classe = ""
    const texto = String(props.children)
    if (texto.includes("Lucro"))
    {
        classe = "lucro"
    }
    else if (texto.includes("Prejuízo"))
    {
        classe = "prejuízo"
    }
    return(
    <h1 className={`${styles.titulo} ${styles[classe]}`}>{props.children}</h1>
    )
}