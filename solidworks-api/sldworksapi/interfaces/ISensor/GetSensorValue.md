---
type: method
interface: ISensor
member: GetSensorValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [ui]
---

# ISensor.GetSensorValue

Gets the value and units of this sensor.

## Signature

```csharp
System.Boolean GetSensorValue(out System.Double Value, out System.String Units)
```

## Parameters

- `Value` (System.Double): Value of the sensor
- `Units` (System.String): Units of the sensor

## Return Value

True if successful, false if not

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0
