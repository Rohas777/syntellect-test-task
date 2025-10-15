import { FC } from 'react';
import { CountryInfo } from '../../../api/apiService';

interface CountryListItemProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    item: CountryInfo;
}

export const CountryListItem: FC<CountryListItemProps> = ({ item, ...computedProps }) => {
    return (
        <button {...computedProps} className="country-item">
            <img src={item.flag} alt={item.fullName} />
            <div className="country-item__desc">
                <h4>{item.name}</h4>
                <p>{item.fullName}</p>
            </div>
        </button>
    );
};
