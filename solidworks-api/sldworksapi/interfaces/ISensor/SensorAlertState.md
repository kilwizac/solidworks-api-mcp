---
type: property
interface: ISensor
member: SensorAlertState
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [ui]
readonly: true
---

# ISensor.SensorAlertState

Gets whether an alert is currently triggered for this sensor.

## Signature

```csharp
System.Boolean SensorAlertState {get;}
```

## Return Value

True if an alert is currently triggered for this sensor, false if not

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)

## See Also

- `ISensor.SensorAlertType`
- `ISensor.SensorAlertValue1`
- `ISensor.SensorAlertValue2`
- `ISensor.SensorAlertEnabled`
