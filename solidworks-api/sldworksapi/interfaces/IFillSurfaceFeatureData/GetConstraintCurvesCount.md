---
type: method
interface: IFillSurfaceFeatureData
member: GetConstraintCurvesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFillSurfaceFeatureData.GetConstraintCurvesCount

Gets the number of entities used to create the constraint curves for this fill-surface feature.

## Signature

```csharp
System.Int32 GetConstraintCurvesCount()
```

## Return Value

Number of entities

## Remarks

Call this method before calling IFillSurfaceFeatureData::IGetConstraintCurves.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Fill-surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_CSharp.htm)
- [Insert Fill-surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VBNET.htm)
- [Insert Fill-surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VB.htm)

## See Also

- `IFillSurfaceFeatureData.GetConstraintCurves`
- `IFillSurfaceFeatureData.ISetConstraintCurves`
- `IFillSurfaceFeatureData.SetConstraintCurves`
