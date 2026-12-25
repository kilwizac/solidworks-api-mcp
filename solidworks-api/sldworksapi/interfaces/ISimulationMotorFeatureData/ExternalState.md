---
type: property
interface: ISimulationMotorFeatureData
member: ExternalState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP1
categories: [documents, features]
readonly: false
---

# ISimulationMotorFeatureData.ExternalState

Gets or sets whether your application can listen to motor-related motion study event.

## Signature

```csharp
System.Boolean ExternalState {get; set;}
```

## Return Value

True to listen to IMotionStudy MotorTimeStepChangeNotify and MotorOutputTimeStepChangeNotify, false to not

## Remarks

When a motor's state is set to external, IMotionStudy MotorTimeStepChangeNotify and MotorOutputTimeStepChangeNotify events are called with the motor name, time, and a pointer for the return value. These events are called at every major step from ADAMS. You can implement any motion law after catching these events. The return value for each event is a double that specifies the new motor speed.

## Availability

SOLIDWORKS 2008 SP1, Revision Number 16.1

## Examples

- [Fire Events for External Output Time Step Changes (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_CSharp.htm)
- [Fire Events for External Output Time Step Changes (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VBNET.htm)
- [Fire Events for External Output Time Step Changes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fire_Events_for_External_Output_Time_Step_Changes_Example_VB.htm)
