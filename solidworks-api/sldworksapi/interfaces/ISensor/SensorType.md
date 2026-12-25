---
type: property
interface: ISensor
member: SensorType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [ui]
readonly: false
---

# ISensor.SensorType

Gets the type of this sensor.

## Signature

```csharp
System.Int32 SensorType {get; set;}
```

## Return Value

Type of sensor as defined in swSensorType_e

## Remarks

As of SOLIDWORKS 2009 SP02, only measurement (dimension) sensors of type swSensorType_e.swSensorDimension are supported.

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)
