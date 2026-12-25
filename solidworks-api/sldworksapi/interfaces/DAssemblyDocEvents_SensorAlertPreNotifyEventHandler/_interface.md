---
type: event
interface: DAssemblyDocEvents_SensorAlertPreNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2009 SP2
categories: [assemblies]
---

# DAssemblyDocEvents_SensorAlertPreNotifyEventHandler

Fired before a sensor's value deviates from its limits in an assembly document.

## Signature

```csharp
public delegate System.Int32 DAssemblyDocEvents_SensorAlertPreNotifyEventHandler(System.Object SensorIn, System.Int32 SensorAlertType)
```

## Parameters

- `SensorIn` (System.Object): Sensor
- `SensorAlertType` (System.Int32): Type of sensor as defined in swSensorAlertType_e

## Availability

SOLIDWORKS 2009 SP2, Revision Number 17.2
