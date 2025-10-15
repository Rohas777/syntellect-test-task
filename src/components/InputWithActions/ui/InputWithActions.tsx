import { FC, useMemo } from 'react';
import { Button, Input } from '../../ui';
import { observer } from 'mobx-react-lite';
import { InputWithActionsModel } from '../model/InputWithActionsModel';

interface InputWithActionsButtons {
    name?: string;
    onClick?: (model: InputWithActionsModel) => void;
}

interface InputWithActionsProps {
    buttonsLeft?: InputWithActionsButtons[];
    buttonsRight?: InputWithActionsButtons[];
}

export const InputWithActions: FC<InputWithActionsProps> = observer(({ buttonsLeft, buttonsRight }) => {
    const model = useMemo(() => new InputWithActionsModel(), []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        model.setValue(e.target.value);
    };

    return (
        <div className="input-with-actions">
            {buttonsLeft &&
                buttonsLeft.map((button, index) => (
                    <Button key={index} onClick={() => button.onClick && button.onClick(model)}>
                        {button.name}
                    </Button>
                ))}
            <Input value={model.value} onChange={handleInputChange} />
            {buttonsRight &&
                buttonsRight.map((button, index) => (
                    <Button key={index} onClick={() => button.onClick && button.onClick(model)}>
                        {button.name}
                    </Button>
                ))}
        </div>
    );
});
