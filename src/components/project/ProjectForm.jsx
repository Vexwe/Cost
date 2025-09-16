import { useEffect, useState } from 'react'
import Input from '../form/Input'
import styles from './ProjectForm.module.css'
import Select from './../form/Select'
import SubmitButton from '../form/SubmitButton'
import { useNavigate } from 'react-router-dom'



function ProjectForm({handleSubmit, btnText , projectData}){
    const navigate = useNavigate()
    const [categories, setCategories] = useState([])
    const [project, setProject] = useState(projectData || {})
    useEffect(() =>{
        fetch("http://localhost:5000/categories", {
            method: "GET",
            headers:{
                'Content-type': 'application/json',
            },
        })
        .then((resp) => resp.json())
        .then((data) => { setCategories(data)
            navigate(('/projects', {message: 'Projeto criado com sucesso!'}))
        })
        .catch((err) => console.log(err))
    }, [])

    const submit = (e) =>{
        e.preventDefault()
        handleSubmit(project)
    }
    function handleChange(e){
        setProject({...project, [e.target.name]: e.target.value})
    }

    function handleCategory(e){
        setProject({...project, category :{
            id: e.target.value,
            name: e.target.options[e.target.selectIndex].text,
        },            
    })
}
return(
    <form onSubmit={submit} className={styles.form}>
        <Input type="text"
        text="Nome do Projeto" 
        name="name" 
        placeholder="Insira o nome do projeto"
        handleOnChange={handleChange}
        value={project.name ? project.name : ''}
        />
        
    <Input type="number"
        text="Orçamento do Projeto" 
        name="budget" 
        placeholder="Insira o orçamento total"
        handleOnChange={handleChange}
        value={project.budget}
        />


        <Select
        name="category_id"
        text="Selecione a categoria" 
        options={categories}
        handleCategory={handleCategory}
        value={project.category ? project.category.id : ''}
        />

    <SubmitButton text={btnText}/>
    </form>
) }

export default ProjectForm