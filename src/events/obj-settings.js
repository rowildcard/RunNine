// All about Settings -----
// - Save the players settings for the game. 
export const settings = {
    _userHintSetting: null,
    _userShuffleSetting: null,
    _userSlideSetting: null,
    _userTimerSetting: null,
    _userUndoSetting: null,

    get userHintSetting() {
        return this._userHintSetting;
    },
    get userShuffleSetting() {
        return this._userShuffleSetting;
    },
    get userSlideSetting() {
        return this._userSlideSetting;
    },
    get userTimerSetting() {
        return this._userTimerSetting;
    },
    get userUndoSetting() {
        return this._userUndoSetting;
    },

    set userHintSetting(value) {
        this._userHintSetting = value;
    },
    set userShuffleSetting(value) {
        this._userShuffleSetting = value;
    },
    set userSlideSetting(value) {
        this._userSlideSetting = value;
    },
    set userTimerSetting(value) {
        this._userTimerSetting = value;
    },
    set userUndoSetting(value) {
        this._userUndoSetting = value;
    }
}