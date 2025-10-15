import clsx from 'clsx';
import { FC } from 'react';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const Button: FC<ButtonProps> = ({ className, children, onClick, ...computedProps }) => {
    return (
        <button {...computedProps} onClick={onClick} className={clsx(className, 'btn')}>
            {children}
        </button>
    );
};
