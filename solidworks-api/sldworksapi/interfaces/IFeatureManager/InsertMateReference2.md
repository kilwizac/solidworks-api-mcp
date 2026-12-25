---
type: method
interface: IFeatureManager
member: InsertMateReference2
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IFeatureManager.InsertMateReference2

Inserts a mate reference for a part or assembly document.

## Signature

```csharp
Feature InsertMateReference2(System.String BstrMateReferenceName, Entity PrimaryReferenceEntity, System.Int32 PrimaryReferenceType, System.Int32 PrimaryReferenceAlignment, System.Boolean PrimaryReferenceAlignAxes, Entity SecondaryReferenceEntity, System.Int32 SecondaryReferenceType, System.Int32 SecondaryReferenceAlignment, System.Boolean SecondaryReferenceAlignAxes, Entity TertiaryReferenceEntity, System.Int32 TertiaryReferenceType, System.Int32 TertiaryReferenceAlignment)
```

## Parameters

- `BstrMateReferenceName` (System.String): Name of mate reference
- `PrimaryReferenceEntity` (Entity): Pointer to the primary mate, the IEntity object
- `PrimaryReferenceType` (System.Int32): Primary mate's reference type as defined by swMateReferenceType_e
- `PrimaryReferenceAlignment` (System.Int32): Primary mate's reference alignment type as defined swMateReferenceAlignment_e
- `PrimaryReferenceAlignAxes` (System.Boolean): True to align with the axes of the coordinate system or origin when forming a mate, false to not
- `SecondaryReferenceEntity` (Entity): Pointer to the secondary mate, the IEntity object
- `SecondaryReferenceType` (System.Int32): Secondary mate's reference type as defined by swMateReferenceType_e
- `SecondaryReferenceAlignment` (System.Int32): Secondary mate's alignment type as defined swMateReferenceAlignment_e
- `SecondaryReferenceAlignAxes` (System.Boolean): True to align with the axes of the coordinate system or origin when forming a mate, false to not
- `TertiaryReferenceEntity` (Entity): Pointer to the tertiary mate, the IEntity object
- `TertiaryReferenceType` (System.Int32): Tertiary mate's reference type as defined by swMateReferenceType_e
- `TertiaryReferenceAlignment` (System.Int32): Tertiary mate's reference alignment as defined by swMateReferenceAlignment_e

## Return Value

IFeature

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Edit Mate Reference (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Reference_Example_CSharp.htm)
- [Edit Mate Reference (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Reference_Example_VBNET.htm)
- [Edit Mate Reference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Reference_Example_VB.htm)

## See Also

- `IMateReference`
