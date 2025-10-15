import { FC, ReactNode } from 'react';
import clsx from 'clsx';

interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
    className?: string;
}

export const Popover: FC<PopoverProps> = ({ children, className }) => {
    return <div className={clsx(className, 'popover')}>{children}</div>;
};

interface PopoverContentProps extends PopoverProps {
    align?: 'left' | 'center' | 'right';
    isOpen: boolean;
}

export const PopoverContent: FC<PopoverContentProps> = ({ children, className, align = 'center', isOpen }) => {
    if (!isOpen) return <></>;
    return <div className={clsx(className, 'popover-content', align)}>{children}</div>;
};
