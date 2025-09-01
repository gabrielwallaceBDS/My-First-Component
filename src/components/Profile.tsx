import {Skills} from './skills'

const Profile:  React.FC = () => {
    return(
        <div id='Profile-component'>
            <img 
                src="https://i.pinimg.com/736x/9a/e2/e5/9ae2e50888513e0ce9f8c0cdfd7265aa.jpg" 
                alt="Luffy" 
                width= "300px"
            />
            <h3>Monkey D. Luffy</h3>
            <p><b>Cargo atual: </b>Futuro Rei dos Piratas | Mugiwara</p>
            <Skills/>
        </div>
    )
}

export default Profile;