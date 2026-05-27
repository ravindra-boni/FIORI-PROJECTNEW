sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/core/Fragment"
], function (Controller, JSONModel, Fragment) {

    "use strict";

    return Controller.extend("com.project1.project1.controller.View2", {

        onInit: function () {

            var oData = {
                projects: [  
                    {
                        projectId: "P100",
                        name: "SAP BTP Integration",
                        status: "Completed"
                    },
                    {
                        projectId: "P200",
                        name: "Order Management API",
                        status: "In Progress"
                    }
                ]
            };

            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel, "user");
        },

        onGoto: function () {
            var oView = this.getView();

            if (!this._oDialog) {
                Fragment.load({
                    id: oView.getId(),
                    name: "com.project1.project1.fragment.Dialog",
                    controller: this
                }).then(function (oDialog) {
                    this._oDialog = oDialog;
                    oView.addDependent(this._oDialog);
                    this._oDialog.open();
                }.bind(this));
            } else {
                this._oDialog.open();
            }
        },

        onCloseDialog: function () {
            this._oDialog.close();
        }

    });

});