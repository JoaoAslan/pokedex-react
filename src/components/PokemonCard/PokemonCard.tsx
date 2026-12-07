import { useState } from 'react';
import styles from './PokemonCard.module.css';
import type { Pokemon } from '../../types/pokemon';
import { TYPE_COLORS, TYPE_BADGE_COLORS } from '../../constants/pokemonConstants';

function PokemonCard({
    id, name, types, sprite
}: Pokemon) {
    const [rotate, setRotate] = useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -12;
        const rotateY = ((x - centerX) / centerX) * 12;

        setRotate({ x: rotateX, y: rotateY });
    };

    const handleMouseLeave = () => {
        setRotate({ x: 0, y: 0 }); // Reseta a inclinação quando o mouse sai
    };

    const idFormat = '#'+id.toString().padStart(2, '0');
    const nameFormat = formatString(name);

    const [ corPrimaria, corSecundaria ] = types.map((t) => TYPE_COLORS[t] ?? TYPE_COLORS.default);
    
    const cardStyle = {
        '--cor-primaria': corPrimaria,
        '--cor-secundaria': corSecundaria,
        transform: `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale(${rotate.x || rotate.y ? 1.02 : 1})`,
    } as React.CSSProperties;

    const boxCardStyles = `${styles['pokemon-card-box']} ${(types.length > 1)? `${styles['background-gradient']}` : `${styles['background-monocrhome']}`}`

    return (
        <div 
            className={boxCardStyles} 
            style={cardStyle}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className={styles['pokemon-info']}>
                <label className={styles['pokemon-id']}>{idFormat}</label>
                <label className={styles['pokemon-name']}>{nameFormat}</label>
                <div className={styles['pokemon-types-box']}>
                    {types.map((t) => (
                        <span className={styles['pokemon-type']} style={{backgroundColor: TYPE_BADGE_COLORS[t]}} key={t}>
                            <img className={styles['pokemon-type-icon']} src={`${import.meta.env.BASE_URL}icons/${t}.svg`} alt={t}/>
                            <label className={styles['pokemon-type-name']}>{formatString(t)}</label>
                        </span>
                    ))}
                </div>
            </div>
            <div className={styles['pokemon-sprite-box']}>
                <img className={styles['pokemon-sprite-img']} src={sprite} alt={name}></img>
            </div>
        </div>
    )
}

function formatString(text: string) {
    return text[0].toUpperCase() + text.slice(1);
}

export default PokemonCard;