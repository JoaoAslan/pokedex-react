import styles from './SearchFilter.module.css';

type SearchFilterProps = {
    setSearchTerm: (value: string) => void,
    searchTerm: string
}

function SearchFilter({
    searchTerm,
    setSearchTerm
}: SearchFilterProps) {

    return (
        <label htmlFor={'search-input'} className={styles['filter-container']}>
            <span className={`material-symbols-outlined ${styles['search-icon']}`}>
                search
            </span>
            <input
                id={'search-input'}
                className={styles['input-text']}
                type="text" 
                placeholder="Qual Pokémon está buscando?" 
                value={searchTerm} 
                onChange={(e) => setSearchTerm(e.target.value)} 
            />
        </label>
    );
}

export default SearchFilter;