import './Header.css'

function Header({ tema, onToggleTema }) {
    return (
        <header className="app-header">
            <button
                className="theme-toggle"
                onClick={onToggleTema}
                aria-label="Alternar tema"
                title={`Activar modo ${tema === 'light' ? 'oscuro' : 'claro'}`}
            >
                {tema === 'light' ? (
                    <svg className="theme-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                ) : (
                    <svg className="theme-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m2.828-9.9a5 5 0 117.07 7.07l-7.07-7.07z" />
                    </svg>
                )}
            </button>
            <h1>Registro de Gastos</h1>
            <p>Gestiona tus gastos de forma simple y efectiva</p>
        </header>
    )
}

export default Header
