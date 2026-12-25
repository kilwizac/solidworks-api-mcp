---
type: method
interface: ICosmosMotionStudyResults
member: IGetPlotFeatures
returns: System.Object
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents, features]
---

# ICosmosMotionStudyResults.IGetPlotFeatures

Gets the plot features in this motion study.

## Signature

```csharp
System.Object IGetPlotFeatures(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of plots

## Return Value

- in-process, unmanaged C++: Pointer to an array of plot features

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ICosmosMotionStudyResults::GetPlotCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `ICosmosMotionStudyResults.GetPlotFeatures`
