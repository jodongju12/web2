import React, { useState } from 'react';
import DistanceInput from './DistanceInput';
import styles from './DistanceConverter.module.css';

function DistanceConverter() {
    const [km, setKm] = useState('');
    const [mile, setMile] = useState('');

    const handleKmChange = (value) => {
        setKm(value);
        setMile(value === '' ? '' : (Number(value) * 0.621371).toFixed(3));
    };

    const handleMileChange = (value) => {
        setMile(value);
        setKm(value === '' ? '' : (Number(value) / 0.621371).toFixed(3));
    };

    return (
        <div className={styles.container}>
            <h1>거리 단위 변환기</h1>

            <DistanceInput
                unit="km"
                distance={km}
                onDistanceChange={handleKmChange}
            />

            <DistanceInput
                unit="mile"
                distance={mile}
                onDistanceChange={handleMileChange}
            />
        </div>
    );
}

export default DistanceConverter;