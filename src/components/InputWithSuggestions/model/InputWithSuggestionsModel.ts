import { makeAutoObservable } from 'mobx';

export class InputWithSuggestionsModel<L = unknown> {
    searchValue: string = '';
    searchList: L[] = [];
    isLoading: boolean = false;
    selectedValue: string | null = '';

    constructor() {
        makeAutoObservable(this);
    }

    setSearchValue(newValue: string) {
        this.searchValue = newValue;
        this.isLoading = true;
    }

    setSearchList(list: L[]) {
        this.searchList = list;
        this.isLoading = false;
    }

    setSelectedValue(value: string) {
        this.selectedValue = value;
        this.searchValue = value;
    }

    resetSelectedValue() {
        this.selectedValue = null;
    }
}
