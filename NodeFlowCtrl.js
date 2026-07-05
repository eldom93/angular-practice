(function () {
  'use strict';

  angular.module('todoApp', [])
    .controller('NodeFlowCtrl', NodeFlowCtrl);

  function NodeFlowCtrl($scope) {
    let nwArr = [];
    let user = [];
    let combine = [];
    let combined = [];
  
    $scope.nodeFlows = [{
        "user": {
          "id": 1,
          "email": "hello@apple.com"
        },
        "nextNode": "2",
        "id": "1"
      },
      {
        "user": {
          "id": 2,
          "email": "hello2@apple.com"
        },
        "nextNode": "3",
        "id": "2"
      },
      {
        "user": {
          "id": 3,
          "email": "hello3@apple.com"
        },
        "order": 30,
        "id": "3"
      }
    ];
  
    var json = angular.fromJson(
      JSON.stringify($scope.nodeFlows)
    );
  
    let jsonCopy = [];
    jsonCopy = jsonCopy.push(angular.copy(json, jsonCopy));
    console.log({
      'copy': jsonCopy
    });
  
    $scope.addNextNode = function() {
      var nwUser = $scope.nodeFlows;
      var nextNodeFlows = [];

      angular.forEach(nwUser, function(nodeFlow) {
        if (!nodeFlow.nextNode) {
          return;
        }

        var nextNode = nwUser.find(function(userNode) {
          return userNode.id === nodeFlow.nextNode;
        });

        if (!nextNode) {
          return;
        }

        nextNodeFlows.push({
          user: {
            id: nextNode.user.id,
            email: nextNode.user.email
          },
          nextNode: nextNode.nextNode,
          id: nextNode.id
        });
      });

      if (nextNodeFlows.length > 0) {
        $scope.nodeFlows = nextNodeFlows;
      }

      angular.copy($scope.nodeFlows, nwArr);
      angular.copy(nwUser, user);
      combine = [...nwArr, ...user];
      angular.copy(Object.freeze(combine), combined);
      return combined;
  
    }
  
  }
}());