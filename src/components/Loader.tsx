const Loader = () => {
    return (
        <div className="fixed inset-0 bg-slate-900 bg-opacity-75 flex justify-center items-center z-50">
            {/* Esta es la "ventana" que centrará el contenido */}
            <div className="bg-slate-800 p-10 rounded-xl shadow-2xl flex flex-col items-center gap-6">
                {/* El spinner */}
                <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-red-600"></div>
                {/* El texto */}
                <span className="text-white text-xl font-semibold">Cargando...</span>
            </div>
        </div>
    );
};

export default Loader;
