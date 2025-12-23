import '../styles/SearchBar.css'
export default function SearchBar (){
  

    return(
    
    <div className='search-container'>
        <form className='search-form'>
   
        <input type="search" placeholder=" Recherche ville " className='search-input'/>
        <button className='search-button'>ok</button>
    
    </form>
    
    
    </div>);



}