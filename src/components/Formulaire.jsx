
import '../styles/Formulaire.css'


export default function Formulaire (){
  

    return(<>
        <div className='container'>
            <h1>S'authentifier</h1>
            <form >
                <label htmlFor="name">Nom et Prenom</label>
                <input type="text" placeholder="entrez votre nom" nom="name" />

                <label htmlFor="email">E-mail</label>
                <input type="email" placeholder="entrez votre email" nom="email" />

                
                <label htmlFor="mdp">Mot de passe</label>
                <input type="password" placeholder="mdp" nom="mdp"/>

                <button type="submit">Se connecter</button>
            </form>
        </div>
        </>


    );
}