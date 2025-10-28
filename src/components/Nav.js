import PrimaryA from "./primary-a";

function Nav(){
    return(
        <div className="h-16 flex items-center justify-center space-x-6">
            <PrimaryA href="/" value="Home" />
            <PrimaryA href="/basis" value="Basis" />
        </div>
    );
}

export default Nav;