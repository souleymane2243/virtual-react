

import logo from '../assets/hero.png';

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 py-3 backdrop-blur-lg border-b border-neutral-700/80 ">
          <div className='flex items-center gap-35'> 
          <div className="flex  items-center ml-14 ">
         <img className="h-10 w-10 mr-2" src={logo} alt="logo" />
         <span className="text-xl tracking-tight">Virtual</span>
           </div>
             <nav className="flex justify-between items-center gap-8">
               <a href="#" className="text-gray-100 text-sm  hover:text-amber-700">Features</a>
               <a href="#" className="text-gray-100 text-sm  hover:text-amber-700">Workflow</a>
                <a href="#" className="text-gray-100 text-sm  hover:text-amber-700">Pricing</a>
         <a href="#" className="text-gray-100 text-sm hover:text-amber-700">Testimonials</a>
          </nav>
                <div className='hidden lg:flex justify-center space-x-12 justify-between items-center'>
                  <a href="#" className='py-1 px-2 border text-sm ml-30  rounded-md'>Sign In</a>
                  <a href="#" className='bg-gradient-to-r from-orange-500 to-orange-800 py-2 px-2 text-base ml-15 rounded-md text-sm'>Create an account</a>

                  </div>  
        </div>
    </nav>
 
  );
};

export default Navbar


