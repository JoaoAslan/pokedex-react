import styles from './TypeFilter.module.css';

import DropdownFilter from '../DropdownFilter/DropdownFilter';
import { POKEMON_TYPES, TYPE_BADGE_COLORS } from '../../../constants/pokemonConstants';

type TypeFilterProps = {
    selected: string[],
    onChange: (selected?: string[]) => void;
}

function TypeFilter({
    selected,
    onChange
}: TypeFilterProps) {
    
    const formatValue = (limit=2) => {
        if (selected.length === POKEMON_TYPES.length) return "Todos os tipos";
        if (!selected.length) return "Selecione um tipo..."; 

        const itemsFormatted = selected
            .slice(0, limit)
            .map((name) => name.charAt(0).toUpperCase() + name.slice(1))
            .join(', ');

        return selected.length > limit ? `${itemsFormatted}...` : itemsFormatted; 
    }

    const handleToggleType = (type: string) => {
        if (selected.includes(type)) {
            onChange(selected.filter((t) => t !== type).toSorted((a, b) => a.localeCompare(b, "pt-BR")));
        } else {
            onChange([...selected, type].toSorted((a, b) => a.localeCompare(b, "pt-BR")));
        }
    }

    return (
        <DropdownFilter
            value={formatValue()}
            onSelectAll={() => onChange(POKEMON_TYPES)}
            onClear={() => onChange([])}
        >
            <div className={styles.typeList}>
                {POKEMON_TYPES.map((type) => {
                    const isSelected = selected.includes(type);
                    return (
                        <button
                            key={type}
                            type="button"
                            title={formatText(type)}
                            className={`${styles.typeOption} ${isSelected ? styles.typeActive : ''}`}
                            style={ isSelected 
                                ? ({ '--type-color': TYPE_BADGE_COLORS[type] } as React.CSSProperties)
                                : undefined
                            }
                            onClick={() => handleToggleType(type)}
                            >
                            <img className={styles.typeIcon} src={`${import.meta.env.BASE_URL}icons/${type}.svg`} alt={type} />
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

export default TypeFilter;