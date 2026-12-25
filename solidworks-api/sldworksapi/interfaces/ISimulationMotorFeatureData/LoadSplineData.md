---
type: method
interface: ISimulationMotorFeatureData
member: LoadSplineData
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, features]
---

# ISimulationMotorFeatureData.LoadSplineData

Loads the spline data from the specified file for this motor feature.

## Signature

```csharp
System.Boolean LoadSplineData(System.String Value)
```

## Parameters

- `Value` (System.String): File from which to load the spline data point values

## Return Value

True if the operation succeeds, false if it fails

## Remarks

The file should contain one data point per line. The data point consists of two values:
- Time
- Value at that time

Use commas or spaces as separators between the values.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Create Linear Motor Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Linear_Motor_Feature_Example_VB.htm)

## See Also

- `ISimulationMotorFeatureData.SplineData`
