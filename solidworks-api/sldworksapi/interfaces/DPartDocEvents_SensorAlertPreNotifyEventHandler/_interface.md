---
type: event
interface: DPartDocEvents_SensorAlertPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [parts]
---

# DPartDocEvents_SensorAlertPreNotifyEventHandler

Fired before a sensor's value deviates from its limits in a part document.

## Signature

```csharp
public delegate System.Int32 DPartDocEvents_SensorAlertPreNotifyEventHandler(System.Object SensorIn, System.Int32 SensorAlertType)
```

## Parameters

- `SensorIn` (System.Object): Sensor
- `SensorAlertType` (System.Int32): Type of sensor as defined in swSensorAlertType_e

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2

## Examples

- [Get and Set Sensor (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_CSharp.htm)
- [Get and Set Sensor (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VBNET.htm)
- [Get and Set Sensor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Sensor_Example_VB.htm)
