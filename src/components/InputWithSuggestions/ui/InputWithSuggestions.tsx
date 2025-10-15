import { FC, useMemo, useState } from 'react';
import { Input, Popover } from '../../ui';
import { CountryInfo, getCountryByName } from '../../../api/apiService';
import { useClickOutside, useDebounceCallback } from '../../../lib/hooks/';
import { InputWithSuggestionsModel } from '../model/InputWithSuggestionsModel';
import { observer } from 'mobx-react-lite';
import { PopoverContent } from '../../ui/Popover/Popover';
import { CountryListItem } from '../../CountryListItem';
import { SuggestionsList } from './SuggestionsList';

interface InputWithSuggestionsProps {
    maxSuggestions?: number;
}

export const InputWithSuggestions: FC<InputWithSuggestionsProps> = observer(({ maxSuggestions = 5 }) => {
    const [isOpen, setIsOpen] = useState(false);
    const outsideClickRef = useClickOutside<HTMLDivElement>(() => setIsOpen(false));

    const model = useMemo(() => new InputWithSuggestionsModel<CountryInfo>(), []);

    const searchCountry = useDebounceCallback(async (value: string) => {
        if (value.trim() === '') {
            model.setSearchList([]);
            return;
        }

        try {
            const data = await getCountryByName(value);
            const uniqueData = Array.from(new Map(data.map((item: CountryInfo) => [item.name, item])).values());
            model.setSearchList(uniqueData.slice(0, maxSuggestions));
        } catch (error) {
            console.error('Ошибка при загрузке подсказок:', error);
            model.setSearchList([]);
        }
    }, 300);

    const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        const inputValue = e.target.value;
        model.setSearchValue(inputValue);
        model.resetSelectedValue();
        setIsOpen(true);
        if (!inputValue.length) return;
        searchCountry(inputValue);
    };

    const handleSelect = (value: string) => {
        model.setSelectedValue(value);
        setIsOpen(false);
    };

    return (
        <div ref={outsideClickRef} className="input-with-suggestions">
            <Popover>
                <Input value={model.searchValue} onChange={handleInput} />
                <PopoverContent isOpen={!!model.searchValue.length && isOpen}>
                    <SuggestionsList isEmpty={!!model.searchList.length} isLoading={model.isLoading}>
                        {model.searchList.map((elem, index) => (
                            <li key={index}>
                                <CountryListItem item={elem} onClick={() => handleSelect(elem.fullName)} />
                            </li>
                        ))}
                    </SuggestionsList>
                </PopoverContent>
            </Popover>
        </div>
    );
});
