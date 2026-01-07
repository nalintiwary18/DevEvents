import Link from "next/link"
import Image from "next/image";
const NavBar = () => {
    return(
        <header>
            <nav className="flex items-center justify-between px-10 py-4 backdrop-blur-md inset-x-0 top-0 z-10 backdrop-brightness-75">
                <Link href="/" className="logo flex items-center gap-3">
                    <Image alt="logo" src="/icons/logo.png" width={24} height={24}/>
                    <p className="text-gray-500 font-bold">DevEvents</p>
                </Link>
                <ul className="text-gray-500 font-bold space-x-10">
                    <Link href='/'></Link>
                    <Link href='/'>Events</Link>
                    <Link href='/'>Create Events</Link>
                </ul>
            </nav>
        </header>

    )
}

export default NavBar