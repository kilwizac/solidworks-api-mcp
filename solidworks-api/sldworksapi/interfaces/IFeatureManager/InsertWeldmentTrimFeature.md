---
type: method
interface: IFeatureManager
member: InsertWeldmentTrimFeature
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.InsertWeldmentTrimFeature

Inserts a weldment trim feature.

## Signature

```csharp
Feature InsertWeldmentTrimFeature(System.Int32 EndCond)
```

## Parameters

- `EndCond` (System.Int32): End condition as defined by swSolidworksWeldmentEndCondOptions_e

## Return Value

Pointer to the IFeature object

## Remarks

Use IModelDocExtension::SelectByID2 and specify the following marks to select the body, or bodies, to trim and the trimming boundaries:
- 1 = Body or bodies to trim
- 2 = Trimming boundaries (body or face)

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IWeldmentTrimExtendFeatureData`
- `IFeatureManager.InsertWeldmentTrimFeature2`
