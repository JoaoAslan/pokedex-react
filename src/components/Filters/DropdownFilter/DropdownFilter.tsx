import { useCallback, useState } from 'react';
import styles from './DropdownFilter.module.css';

import useLostFocus from '../../../hooks/useLostFocus';

type DropdownFilterProps = {
    value: string;
    children?: React.ReactNode;
    onSelectAll: () => void;
    onClear: () => void;
};

function DropdownFilter({
    value,
    children,
    onSelectAll,
    onClear,
}: DropdownFilterProps) {
    const [show, setShow] = useState<boolean>(false);
    const handleShow = useCallback(() => setShow((prev) => !prev), []);
    const {containerRef} = useLostFocus<HTMLDivElement>({ handler: handleShow, isActive: show});

    return (
        <div ref={containerRef} className={styles.filterFather}>
            <button
                type="button"
                className={styles.filterButton}
                onClick={handleShow}
            >
                {value}
                <span className={`${styles.filterIcon} material-symbols-outlined`}>
                    filter_alt
                </span>
            </button>

            <div className={`${styles.filterDiv} ${show ? styles.extend : ''}`}>
                {children}
                <div className={styles.filterFooter}>
                    <button type="button" className={styles.footerAction} onClick={() => onSelectAll()}>
                        Selecionar todas
                    </button>
                    <button type="button" className={styles.footerAction} onClick={() => onClear()}>
                        Limpar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DropdownFilter;