import clsx from 'clsx';
import { FC } from 'react';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input: FC<InputProps> = ({ className, ...computedProps }) => {
    return <input {...computedProps} className={clsx(className, 'input')} type="text" placeholder="Ввод..." />;
};
