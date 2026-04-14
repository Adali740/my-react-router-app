export function Header() {
    return (
        <header className="w-screen-[100vw] bg-gray-800 h-[8vh] flex justify-evenly items-center">
            <div className="flex justify-center align-center w-[20%]">
                <h3 className="border border-white-400 p-[10px]">
                    Mi portafolio
                </h3>
            </div>
            <nav className= "w-[60%] ">
                <p className="text-center">
                    <ul className="flex justify-evenly aling-center">
                        <li><a href="">home</a></li>
                        <li><a href="">acerca de mi</a></li>
                    </ul>
                </p>
            </nav>
        </header>
    );
}