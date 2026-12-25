---
type: method
interface: IMotionPlotFeatureData
member: IGetYAxis
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents, features]
---

# IMotionPlotFeatureData.IGetYAxis

Gets y-axis features of a plot.

## Signature

```csharp
Feature IGetYAxis(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of y-axis features

## Return Value

- in-process, unmanaged C++: Pointer to an array of y-axis features

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `IMotionPlotFeatureData.GetYAxis`
- `IMotionPlotFeatureData.GetXAxis`
