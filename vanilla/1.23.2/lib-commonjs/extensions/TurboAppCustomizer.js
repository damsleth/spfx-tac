"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var tslib_1 = require("tslib");
var sp_application_base_1 = require("@microsoft/sp-application-base");
var WCTAC_1 = require("./Components/WCTAC");
var decorators_1 = require("@microsoft/decorators");
var TurboAppCustomizer = /** @class */ (function (_super) {
    tslib_1.__extends(TurboAppCustomizer, _super);
    function TurboAppCustomizer() {
        var _this = _super !== null && _super.apply(this, arguments) || this;
        _this.customPlaceholderName = "#spSiteHeader"; // modern sharepoint site header component
        return _this;
    }
    TurboAppCustomizer.prototype.onInit = function () {
        try {
            // Attach renderer
            console.group("TAC-Vanilla onInit()");
            this.context.placeholderProvider.changedEvent.add(this, this.renderPlaceHolders);
        }
        catch (e) {
            console.log(e);
        }
        finally {
            console.groupEnd();
        }
        return Promise.resolve();
    };
    // Renderer
    // Checks for an existing placeholder container and creates one if it doesn't
    // exist yet. If the placeholder already exists it is reused rather than
    // rendered again.
    TurboAppCustomizer.prototype.renderPlaceHolders = function () {
        console.group("TAC-Vanilla renderPlaceHolders()");
        this.customPlaceholder = this.getCustomPlaceholder(this.customPlaceholderName);
        if (this.customPlaceholder) {
            // We're agnostic to whether this is a new or existing placeholder
            console.log("CustomPlaceholder '".concat(this.customPlaceholderName, "' found"));
            console.log("Rendering TAC-Vanilla placeholder with id: ".concat(this.customPlaceholder.id));
            var wcTac = new WCTAC_1.WcTac();
            wcTac.id = "WcTac";
            this.customPlaceholder.appendChild(wcTac);
        }
        else {
            console.log("CustomPlaceholder '".concat(this.customPlaceholderName, "' not found"));
        }
        console.groupEnd();
    };
    // We deliberately bypass SPFx's Top/Bottom placeholder model and manage our
    // own element under the site header, so we return the DOM node directly
    // rather than wrapping it in a PlaceholderContent.
    TurboAppCustomizer.prototype.getCustomPlaceholder = function (query) {
        console.log("Trying to retrieve placeholder with query: ".concat(query));
        var placeholderContainer = document.querySelector(query);
        if (!placeholderContainer) {
            // changedEvent can fire on pages/timings where the site header isn't
            // mounted. Return null (renderPlaceHolders guards for it) rather than
            // throwing an unhandled error on every such event.
            console.log("Placeholder with query: '".concat(query, "' not found"));
            return null;
        }
        var placeholderId = "CustomPlaceholder";
        // Reuse the placeholder if we already created it, otherwise append a new one.
        var placeholder = placeholderContainer.querySelector("#".concat(placeholderId));
        if (placeholder) {
            console.log("Placeholder with query: '".concat(query, "' already exists"));
            return placeholder;
        }
        placeholder = document.createElement("div");
        placeholder.id = placeholderId;
        placeholder.style.width = "100%";
        placeholderContainer.appendChild(placeholder);
        return placeholder;
    };
    tslib_1.__decorate([
        decorators_1.override
    ], TurboAppCustomizer.prototype, "onInit", null);
    return TurboAppCustomizer;
}(sp_application_base_1.BaseApplicationCustomizer));
exports.default = TurboAppCustomizer;
//# sourceMappingURL=TurboAppCustomizer.js.map