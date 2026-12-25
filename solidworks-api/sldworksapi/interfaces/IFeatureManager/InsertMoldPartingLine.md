---
type: method
interface: IFeatureManager
member: InsertMoldPartingLine
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.InsertMoldPartingLine

Inserts a mold parting line feature.

## Signature

```csharp
Feature InsertMoldPartingLine(System.Boolean BFlipDir)
```

## Parameters

- `BFlipDir` (System.Boolean): True to flip the direction of the pull, false to not

## Return Value

Pointer to the IFeature object

## Remarks

Before calling this method, you must select the direction of pull and the edges for the parting line by calling IModelDocExtension::SelectByID2 with the following Marks:

| Selection | Mark |
|---|---|
| Direction of pull | 1 |
| Parting line edges | 4 |

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IPartingLineFeatureData`
- `IFeatureManager.InsertMoldCoreCavitySolids`
- `IFeatureManager.InsertMoldShutOffSurface`
