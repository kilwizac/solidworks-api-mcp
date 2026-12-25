---
type: method
interface: IFeatureManager
member: InsertMateReference
returns: Feature
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [features]
---

# IFeatureManager.InsertMateReference

Obsolete. Superseded by IFeatureManager::InsertMateReference2.

## Signature

```csharp
Feature InsertMateReference(System.String BstrMateReferenceName, Entity PrimaryReferenceEntity, System.Int32 PrimaryReferenceType, System.Int32 PrimaryReferenceAlignment, Entity SecondaryReferenceEntity, System.Int32 SecondaryReferenceType, System.Int32 SecondaryReferenceAlignment, Entity TertiaryReferenceEntity, System.Int32 TertiaryReferenceType, System.Int32 TertiaryReferenceAlignment)
```

## Parameters

- `BstrMateReferenceName` (System.String): Name of mate reference
- `PrimaryReferenceEntity` (Entity): Pointer to the primary mate, the IEntity object
- `PrimaryReferenceType` (System.Int32): Primary mate's reference type as defined by swMateReferenceType_e
- `PrimaryReferenceAlignment` (System.Int32): Primary mate's reference alignment type as defined swMateReferenceAlignment_e
- `SecondaryReferenceEntity` (Entity): Pointer to the secondary mate, the IEntity object
- `SecondaryReferenceType` (System.Int32): Secondary mate's reference type as defined by swMateReferenceType_e
- `SecondaryReferenceAlignment` (System.Int32): Secondary mate's alignment type as defined swMateReferenceAlignment_e
- `TertiaryReferenceEntity` (Entity): Pointer to the tertiary mate, the IEntity object
- `TertiaryReferenceType` (System.Int32): Tertiary mate's reference type as defined by swMateReferenceType_e
- `TertiaryReferenceAlignment` (System.Int32): Tertiary mate's reference alignment as defined by swMateReferenceAlignment_e

## Return Value

Pointer to the IFeature object

## Remarks

Either select the mate references interactively or select them programmatically using IModelDocExtension::SelectByID2 with marks of 1, 2, and 4. If the mate references are interactively selected, then specify NOTHING for PrimaryReferenceEntity, SecondaryReferenceEntity, and TertiaryReferenceEntity.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IMateReference`
