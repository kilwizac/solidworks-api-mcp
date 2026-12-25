---
type: method
interface: IFeatureManager
member: InsertCosmeticThread2
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.InsertCosmeticThread2

Obsolete. Superseded by IFeatureManager::InsertCosmeticThread3.

## Signature

```csharp
Feature InsertCosmeticThread2(System.Int16 Type, System.Double Depth, System.Double Length, System.String Note)
```

## Parameters

- `Type` (System.Int16): Type as defined in swCosmeticThreadType_e
- `Depth` (System.Double): Diameter of the cosmetic thread
- `Length` (System.Double): Length of the cosmetic thread
- `Note` (System.String): Callout text to display in the drawing document

## Return Value

Pointer to the IFeature object

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ICosmeticThreadFeatureData`
