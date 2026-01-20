sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageBox"
], (Controller,MessageBox) => {
    "use strict";

    return Controller.extend("project2.controller.nav2", {
        onsubmit: function(){
            MessageBox.show("Thank you for submitting");
            return;
        },
        onNavBack1:function() {
            history.go(-1);
        }
    });
});