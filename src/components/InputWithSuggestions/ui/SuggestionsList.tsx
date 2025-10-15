import { ReactNode } from 'react';
import { Loader } from '../../ui/Loader/Loader';

export const SuggestionsList = ({
    isEmpty,
    isLoading,
    children,
}: {
    isEmpty: boolean;
    isLoading: boolean;
    children: ReactNode;
}) => {
    if (isLoading)
        return (
            <div className="suggestions-list__wrapper">
                <Loader />
            </div>
        );
    if (!isEmpty)
        return (
            <div className="suggestions-list__wrapper">
                <span>Ничего не найдено</span>
            </div>
        );

    return <ul className="suggestions-list">{children}</ul>;
};
