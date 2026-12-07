import styles from './Header.module.css';
import SearchFilter from '../Filters/SearchFilter/SearchFilter';
import TypeFilter from '../Filters/TypeFilter/TypeFilter';
import GenerationFilter from '../Filters/GenerationFilter/GenerationFilter';

type HeaderProps = {
    setSearchTerm: (value: string) => void;
    searchTerm: string;
    selectedTypes: string[];
    setSelectedTypes: (types: string[]) => void;
    selectedGen: string[];
    setSelectedGen: (types: string[]) => void;
};

function Header({
    searchTerm, setSearchTerm,
    selectedTypes, setSelectedTypes,
    selectedGen, setSelectedGen,
}: HeaderProps) {

    return (
        <div className={styles['header-div']}>
            <h1 className={styles['title']}>Pokédex</h1>
            <div className={styles['filter-div']}>
                <SearchFilter searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
                <GenerationFilter selected={selectedGen} onChange={(gen) => setSelectedGen(gen ?? [])} />
                <TypeFilter selected={selectedTypes} onChange={(types) => setSelectedTypes(types ?? [])} />
            </div>
        </div>
    );
}

export default Header;