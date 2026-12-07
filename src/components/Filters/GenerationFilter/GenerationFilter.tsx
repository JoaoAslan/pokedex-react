import styles from './GenerationFilter.module.css';

import DropdownFilter from '../DropdownFilter/DropdownFilter';
import { POKEMON_GENERATIONS } from '../../../constants/pokemonConstants';

type GenerationFilterProps = {
    selected: string[],
    onChange: (selected?: string[]) => void;
}

function GenerationFilter({
    selected,
    onChange
}: GenerationFilterProps) {
    
    const formatValue = (limit=2) => {
        if (selected.length === POKEMON_GENERATIONS.length) return "Todas as regiões";
        if (!selected.length) return "Selecione uma região..."; 

        const itemsFormatted = selected
            .slice(0, limit)
            .map((name) => name.charAt(0).toUpperCase() + name.slice(1))
            .join(', ');

        return selected.length > limit ? `${itemsFormatted}...` : itemsFormatted; 
    }

    const handleToggleGen = (gen: string) => {
        if (selected.includes(gen)) {
            onChange(selected.filter((g) => g !== gen).toSorted((a, b) => a.localeCompare(b, "pt-BR")));
        } else {
            onChange([...selected, gen].toSorted((a, b) => a.localeCompare(b, "pt-BR")));
        }
    }

    return (
        <DropdownFilter
            value={formatValue()}
            onSelectAll={() => onChange(POKEMON_GENERATIONS)}
            onClear={() => onChange([])}
        >
            <div className={styles.genList}>
                {POKEMON_GENERATIONS.map((gen) => {
                    const isSelected = selected.includes(gen);
                    return (
                        <button
                            key={gen}
                            type="button"
                            className={`${styles.genOption}`}
                            onClick={() => handleToggleGen(gen)}
                            >
                            <span className={`material-symbols-outlined ${isSelected ? styles.genActive : ''}`}>
                                {isSelected ? "check_circle" : "radio_button_unchecked"} 
                            </span>
                            <label>{formatText(gen)}</label>
                        </button>
                    );
                })
                }
            </div>
        </DropdownFilter>
    )
}

function formatText(txt: string) {
    return txt.charAt(0).toUpperCase() + txt.slice(1);
}

export default GenerationFilter;