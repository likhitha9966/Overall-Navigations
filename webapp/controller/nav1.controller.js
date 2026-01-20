sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("project2.controller.nav1", {
        onNav1: function(){
            this.getOwnerComponent().getRouter().navTo("nav2");
        },
        onNavBack:function() {
            history.go(-1);
        }
    });
});