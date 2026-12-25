---
type: property
interface: ISensor
member: SensorAlertEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [ui]
readonly: false
---

# ISensor.SensorAlertEnabled

Gets or sets whether an alert is triggered when the limits of the sensor deviate from its specified values.

## Signature

```csharp
System.Boolean SensorAlertEnabled {get; set;}
```

## Return Value

True for an alert to be triggered when the limits of the sensor deviate from its specified values, false for it to not

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)

## See Also

- `ISensor.SensorAlertState`
- `ISensor.SensorAlertType`
- `ISensor.SensorAlertValue1`
- `ISensor.SensorAlertValue2`
- `DAssemblyDocEvents_SensorAlertPreNotifyEventHandler`
- `DPartDocEvents_SensorAlertPreNotifyEventHandler`
