import { makeAutoObservable } from 'mobx';

export class InputWithActionsModel {
    value: string = '';

    constructor() {
        makeAutoObservable(this);
    }

    setValue(newValue: string) {
        this.value = newValue;
    }

    clearValue() {
        this.value = '';
    }
}
