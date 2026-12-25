---
type: method
interface: IFeatureManager
member: InsertSubWeldFolder
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeatureManager.InsertSubWeldFolder

Creates a sub weld folder feature containing solid bodies that are pre-selected in the user interface.

## Signature

```csharp
Feature InsertSubWeldFolder()
```

## Return Value

IFeature

## Remarks

The part must contain a weldment folder (Solid Bodies or Cut List) to create a sub-weldment folder. See IFeatureManager::InsertWeldmentFeature.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeatureManager.InsertSubWeldFolder2`
