import './App.css';
import { observer } from 'mobx-react-lite';
import { InputWithActions } from './components/InputWithActions';
import { InputWithSuggestions } from './components/InputWithSuggestions';
import { InputWithActionsModel } from './components/InputWithActions/model/InputWithActionsModel';

const App = observer(() => {
    const handleClearInput = (model: InputWithActionsModel) => {
        model.clearValue();
    };

    const handleHelloWorld = (model: InputWithActionsModel) => {
        model.setValue('Hello World');
    };

    const handleShowText = (model: InputWithActionsModel) => {
        alert(`Текст: ${model.value}`);
    };

    const handleCheckIsNumber = (model: InputWithActionsModel) => {
        const value = model.value;
        if (!isNaN(Number(value)) && value.trim() !== '') {
            alert(`Число: ${value}`);
        } else {
            alert('Введено не число!');
        }
    };

    return (
        <div className="app">
            <h1>Тестовое задание для Syntellect</h1>
            <section className="item-section">
                <h4>Контрол с двумя кнопками справа</h4>
                <InputWithActions
                    buttonsRight={[
                        { name: 'Очистить', onClick: handleClearInput },
                        { name: 'Установить "Hello World"', onClick: handleHelloWorld },
                    ]}
                />
            </section>
            <section className="item-section">
                <h4>Контрол с одной кнопкой слева и одной справа</h4>
                <InputWithActions
                    buttonsLeft={[{ name: 'Проверка на число', onClick: handleCheckIsNumber }]}
                    buttonsRight={[{ name: 'Показать алёрт', onClick: handleShowText }]}
                />
            </section>
            <section className="item-section">
                <h4>Контрол с подсказками (макс. 3)</h4>
                <InputWithSuggestions maxSuggestions={3} />
            </section>
            <section className="item-section">
                <h4>Контрол с подсказками (макс. 10)</h4>
                <InputWithSuggestions maxSuggestions={10} />
            </section>
        </div>
    );
});

export default App;

