sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel"
], (Controller, JSONModel) => {
    "use strict";

    return Controller.extend("com.project1.project1.controller.View1",
        {
        onInit:function() {
            var oData = {
                 name: "Ravindra",
                 age: 22,
            };


            var oModel = new JSONModel(oData);
            this.getView().setModel(oModel,"user");
            

        }
    });
});