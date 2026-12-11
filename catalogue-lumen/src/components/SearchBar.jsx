import './SearchBar.css'

export default function SearchBar({search , setSearch}) {
    return (
        <search className="nav-search-container">
            <form className="search-form" onSubmit={(event) => event.preventDefault()}>
                <label htmlFor="nav-search">Trouve ton atelier : </label>
                <input
                    id="nav-search"
                    type="search"
                    name="q"
                    placeholder="Rechercher"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
                <button type="submit" aria-label="Rechercher">Recherche</button>
            </form>
        </search>
    )
}