---
type: method
interface: IWizardHoleFeatureData2
member: IGetSketchPoints
returns: SketchPoint
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, sketches]
---

# IWizardHoleFeatureData2.IGetSketchPoints

Gets the center-hole sketch points in this Hole Wizard feature.

## Signature

```csharp
SketchPoint IGetSketchPoints(System.Int32 NCount)
```

## Parameters

- `NCount` (System.Int32): Number of center-hole sketch points

## Return Value

Array of center-hole sketch points

## Remarks

Before calling this method, call IWizardHoleFeatureData2::GetSketchPointCount to get NCount.

To add or remove sketch points in a Hole Wizard feature sketch (also called a location sketch), you must edit the sketch. After editing the sketch, update the Hole Wizard feature by calling IModelDoc2::ForceRebuild3.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IWizardHoleFeatureData2.GetSketchPoints`
