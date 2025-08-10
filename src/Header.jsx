import ChefIcon from "./assets/chef-claude-icon.png"

export default function Header(){
  return(
    
    <header>
      <img className="logo" src={ChefIcon} alt="Chef Claude Logo" />
      <p className="companyName">Chef Claude</p>
    </header>

  );
}