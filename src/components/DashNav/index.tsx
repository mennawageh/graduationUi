import { TbWorld } from "react-icons/tb";
import { LuCircleUser,LuSearch ,LuListFilter } from "react-icons/lu";
const Navbar = () => {
  return (
    <>
    <nav className="border-b border-secondary-ob px-6 py-4">
        <ul className="flex justify-between items-center ">
            <li>
                <h3></h3>
            </li>
            <li>
                <div className="flex  justify-between items-center gap-2 w-lg border border-secondary-ob p-2  text-lg  h-12 rounded-sm  text-secondary">
                     <button className="hover:text-text"><LuSearch/></button>
                    <input type="text" placeholder="search...." className="w-full text-text focus:outline-none"/>
                    <button className="hover:text-text"><LuListFilter/></button>
                </div>
                
            </li>
            <li className="flex text-2xl gap-4 ">
               <div className="bg-secondary-ob opacity-50 rounded-lg p-2 hover:opacity-100"> <TbWorld/></div>
               <div className="bg-secondary-ob opacity-50 rounded-lg p-2 hover:opacity-100"><LuCircleUser/></div>

            </li>
        </ul>
    </nav>
    </>
  )
}

export default Navbar