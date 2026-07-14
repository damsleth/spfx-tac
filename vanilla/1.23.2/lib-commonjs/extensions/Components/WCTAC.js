"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WcTac = void 0;
var tslib_1 = require("tslib");
var WCTAC_module_scss_1 = tslib_1.__importDefault(require("./WCTAC.module.scss"));
// WebComponent-TAC — a minimal custom element demonstrating the lifecycle
// callbacks. Renders into the light DOM on purpose: SPFx CSS-module styles are
// injected into the document <head> and do not cross a shadow-DOM boundary, so
// a shadow root would leave the content unstyled.
var WcTac = /** @class */ (function (_super) {
    tslib_1.__extends(WcTac, _super);
    function WcTac() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Object.defineProperty(WcTac, "observedAttributes", {
        // attributeChangedCallback only fires for attributes declared here; without
        // this the data/title handling below is dead code.
        get: function () {
            return ['data', 'title'];
        },
        enumerable: false,
        configurable: true
    });
    WcTac.prototype.connectedCallback = function () {
        // Called when the element is added to the DOM
        console.log('WcTac added to DOM');
        if (this.querySelector('h1')) {
            return;
        } // guard against duplicate renders
        var h1 = document.createElement('h1');
        h1.className = WCTAC_module_scss_1.default.wcTac;
        h1.textContent = 'Hello Vanilla-TAC.';
        this.appendChild(h1);
    };
    WcTac.prototype.disconnectedCallback = function () {
        // Called when the element is removed from the DOM
        console.log('WcTac removed from DOM');
        this.innerHTML = '';
    };
    WcTac.prototype.adoptedCallback = function () {
        // Called when the element is moved to a new page
        console.log('WcTac moved to new page');
    };
    // Called when an observed attribute has been added, removed, updated, or replaced
    WcTac.prototype.attributeChangedCallback = function (name, _oldValue, newValue) {
        if (name === 'data') {
            this.dataset.data = newValue;
        }
        else if (name === 'title') {
            this.title = newValue;
        }
        console.log("Attribute: ".concat(name, " changed to ").concat(newValue));
    };
    return WcTac;
}(HTMLElement));
exports.WcTac = WcTac;
// Guard against "already defined" if the bundle is evaluated more than once.
if (!customElements.get('wc-tac')) {
    customElements.define('wc-tac', WcTac);
}
//# sourceMappingURL=WCTAC.js.map