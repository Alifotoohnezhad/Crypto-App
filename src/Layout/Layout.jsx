function Layout({children}) {
  return (
    <div className="flex flex-col min-h-screen">
    <header className="flex items-center justify-between bg-[#3874ff] py-5 px-20 mb-20 rounded-[10px]" >
        <h1 className="text-3xl font-bold">Crypto App</h1>
        <p className="text-xl">React.js Full Course</p>
    </header>
    {children}
    <footer className="flex justify-center items-center bg-[#3874ff] p-5 mt-20 rounded-[10px]">
        <p>Developed by Ali Fotoohnezhad</p>
    </footer>
    </div>
    
  )
}

export default Layout;