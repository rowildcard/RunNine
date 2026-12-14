export default class Tile {
    #color;
    #value;
    #state;
    #asset;

    constructor(color, value, state = cellState.none, asset) {
        this.color = color;
        this.value = value;
        this.state = state;
        this.asset = asset;
    }

    get color() {
        return this.#color;
    }
    get value() {
        return this.#value ;
    }
    get state() {
        return this.#state;
    }
    get asset() {
        return this.#asset;
    }
    set color(newColor) {
        this.#color = newColor;
    }
    set value(newValue) {
        this.#value = newValue;
    }
    set state(newState) {
        this.#state = newState;
    }
    set asset(newAsset) {
        this.#asset = newAsset;
    }
}