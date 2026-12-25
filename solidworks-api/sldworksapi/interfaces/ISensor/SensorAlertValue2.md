---
type: property
interface: ISensor
member: SensorAlertValue2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [ui]
readonly: false
---

# ISensor.SensorAlertValue2

Gets or sets alert value for this sensor; only in effect when sensor alert type set to swSensorAlert_Between.

## Signature

```csharp
System.Double SensorAlertValue2 {get; set;}
```

## Return Value

Alert value

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)

## See Also

- `ISensor.SensorAlertValue1`
- `ISensor.SensorAlertState`
- `ISensor.SensorAlertEnabled`
