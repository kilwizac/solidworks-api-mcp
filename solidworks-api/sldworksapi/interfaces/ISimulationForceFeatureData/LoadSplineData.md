---
type: method
interface: ISimulationForceFeatureData
member: LoadSplineData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationForceFeatureData.LoadSplineData

Loads the spline data from the specified file for this Force feature.

## Signature

```csharp
System.Boolean LoadSplineData(System.String Value)
```

## Parameters

- `Value` (System.String): File from which to load the spline data point values

## Remarks

The file should contain one data point per line. The data point consists of two values:
- Time
- Value at that time

Use commas or spaces as separators between the values.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0
