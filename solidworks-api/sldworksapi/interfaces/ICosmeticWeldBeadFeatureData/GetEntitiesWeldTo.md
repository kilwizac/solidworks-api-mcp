---
type: method
interface: ICosmeticWeldBeadFeatureData
member: GetEntitiesWeldTo
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ICosmeticWeldBeadFeatureData.GetEntitiesWeldTo

Gets the weld-to entity type and weld-to entities for this cosmetic weld bead, which was created using weld geometry.

## Signature

```csharp
System.Object GetEntitiesWeldTo(out System.Int32 EntType)
```

## Parameters

- `EntType` (System.Int32): Weld-to entity type as defined in swSelectType_e; i.e., either swSelFACES or swSelEDGES

## Return Value

Array of weld-to entities of faces or edges

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Insert Cosmetic Weld Bead Using Geometric Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cosmetic_Weld_Bead_Using_Geometric_Entities_Example_CSharp.htm)
- [Insert Cosmetic Weld Bead Using Geometric Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cosmetic_Weld_Bead_Using_Geometric_Entities_Example_VBNET.htm)
- [Insert Cosmetic Weld Bead Using Geometric Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cosmetic_Weld_Bead_Using_Geometric_Entities_Example_VB.htm)

## See Also

- `ICosmeticWeldBeadFeatureData.SetEntitiesWeldTo`
- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldFrom`
- `ICosmeticWeldBeadFeatureData.SetEntitiesWeldFrom`
