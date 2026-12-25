---
type: method
interface: IFeatureManager
member: InsertSplitLineIntersect
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.InsertSplitLineIntersect

Creates split lines using the selected intersecting tool and target entities.

## Signature

```csharp
Feature InsertSplitLineIntersect(System.Int32 CompleteOption)
```

## Parameters

- `CompleteOption` (System.Int32):

  - 1 = Linear
  - 7 = Natural
  - 9 = Split all and linear
  - 15 = Split all and natural

## Return Value

Pointer to the IFeature object

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData`
- `IModelDoc2.InsertSplitLineProject`
- `IModelDoc2.InsertSplitLineSil`
