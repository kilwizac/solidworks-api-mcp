---
type: method
interface: ICosmosMotionStudyResults
member: GetPlotCount
returns: System.Int32
docset: swmotionstudy
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# ICosmosMotionStudyResults.GetPlotCount

Gets the number of plots.

## Signature

```csharp
System.Int32 GetPlotCount()
```

## Return Value

Number of plots

## Remarks

Call this method before calling ICosmosMotionStudyResults::IGetPlotFeatures to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Motion Study Properties and Results (VBA)](https://help.solidworks.com/2026/english/api/swmotionstudyapi/Get_COSMOSMotion_Motion_Study_Properties_and_Results_Example_VB.htm)

## See Also

- `ICosmosMotionStudyResults.GetPlotFeatures`
