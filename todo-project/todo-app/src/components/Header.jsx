function Header(props){
  return(
    <header>
      <h1>TO_DO_APP</h1>

      <button onClick={props.toggleTheme}>
        {props.theme === 'light' ? 'Dark Mode' : 'Light Mode'}
      </button>
    </header>
  )
}

export default Header;