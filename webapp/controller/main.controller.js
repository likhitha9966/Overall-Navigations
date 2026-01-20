sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], (Controller,MessageToast) => {
    "use strict";

    return Controller.extend("project2.controller.main", {
        onNavigate: function() {
            var sname=this.getView().byId("nameInput").getValue();
            var semail=this.getView().byId("emailInput").getValue();
            var spassword=this.getView().byId("passwordInput").getValue();
            var scheckbox=this.getView().byId("_IDGenCheckBox").getSelected();
            if(!sname){
                MessageToast.show("Enter your name");
                return;
            }
            if(!semail){
                MessageToast.show("Enter your email");
                return;
            }
            if(!spassword){
                MessageToast.show("Enter your password");
                return;
            }
            if(!scheckbox){
                MessageToast.show("click the check box");
                return;
            }
            this.getOwnerComponent().getRouter().navTo("nav1");
        }
    });
});