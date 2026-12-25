---
type: method
interface: IMateReference
member: Edit
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [assemblies]
---

# IMateReference.Edit

Lets you edit the selected mate reference.

## Signature

```csharp
System.Boolean Edit(System.String BstrMateReferenceName, Entity PrimaryReferenceEntity, System.Int32 PrimaryReferenceType, System.Int32 PrimaryReferenceAlignment, Entity SecondaryReferenceEntity, System.Int32 SecondaryReferenceType, System.Int32 SecondaryReferenceAlignment, Entity TertiaryReferenceEntity, System.Int32 TertiaryReferenceType, System.Int32 TertiaryReferenceAlignment)
```

## Parameters

- `BstrMateReferenceName` (System.String): Name of the new mate reference, which replaces the selected mate reference
- `PrimaryReferenceEntity` (Entity): Primary mate reference entity, a pointer to an IEntity object
- `PrimaryReferenceType` (System.Int32): Type of mate as defined by swMateReferenceType_e for PrimaryReferenceEntity
- `PrimaryReferenceAlignment` (System.Int32): Type of alignment as defined by swMateReferenceAlignment_e for PrimaryReferenceEntity
- `SecondaryReferenceEntity` (Entity): Secondary mate reference entity, a pointer to an IEntity object
- `SecondaryReferenceType` (System.Int32): Type of mate as defined by swMateReferenceType_e for SecondaryReferenceEntity
- `SecondaryReferenceAlignment` (System.Int32): Type of alignment as defined by swMateReferenceAlignment_e for SecondaryReferenceEntity
- `TertiaryReferenceEntity` (Entity): Tertiary mate reference entity, a pointer to an IEntity object
- `TertiaryReferenceType` (System.Int32): Type of mate as defined by swMateReferenceType_e for TertiaryReferenceEntity
- `TertiaryReferenceAlignment` (System.Int32): Type of alignment as defined by swMateReferenceAlignment_e for TertiaryReferenceEntity

## Return Value

Always True

## Remarks

To clear the previous references, you can pass Nothing or null for the primary, secondary, or tertiary reference entities.

This method applies the parameters to the actual features. After calling this method, call IModelDoc2::EditRebuild to rebuild the model, and then call IModelDocExtension::NeedsRebuild to determine if the rebuild was successful.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Edit Mate Reference (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Reference_Example_CSharp.htm)
- [Edit Mate Reference (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Reference_Example_VBNET.htm)
- [Edit Mate Reference (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Reference_Example_VB.htm)
