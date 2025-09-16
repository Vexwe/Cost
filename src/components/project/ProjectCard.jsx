import styles from "./ProjectCard.module.css";
import { Link } from "react-router-dom";
import { BsPencil, BsFillTrashFill } from "react-icons/bs";

function ProjectCard({ id, name, budget, category, handleRemove }) {
  const remove = (e) => {
    e.preventDefault();
    handleRemove(id);
  };

  return (
    <div className={styles.project_card}>
      <h4>{name}</h4>
      <p>
        <span>Orçamento:</span> R${budget}
      </p>

      {/* ✅ Verifica se category existe antes de usar .toLowerCase */}
      <p className={styles.category_text}>
        <span className={category ? styles[category.toLowerCase()] : ""}></span>
        {category || "Sem categoria"}
      </p>

      <div className={styles.project_card_actions}>
        {/* ✅ Agora a rota bate com App.jsx */}
        <Link to={`/project/${id}`}>
          <BsPencil /> Editar
        </Link>
        <button onClick={remove}>
          <BsFillTrashFill /> Excluir
        </button>
      </div>
    </div>
  );
}

export default ProjectCard;
