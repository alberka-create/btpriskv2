sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"riskmanagv2/myapplication/test/integration/pages/RisksList",
	"riskmanagv2/myapplication/test/integration/pages/RisksObjectPage"
], function (JourneyRunner, RisksList, RisksObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('riskmanagv2/myapplication') + '/test/flpSandbox.html#riskmanagv2myapplication-tile',
        pages: {
			onTheRisksList: RisksList,
			onTheRisksObjectPage: RisksObjectPage
        },
        async: true
    });

    return runner;
});

