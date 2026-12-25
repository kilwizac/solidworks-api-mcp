---
type: method
interface: ICosmeticWeldBeadFeatureData
member: GetEntitiesWeldFrom
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ICosmeticWeldBeadFeatureData.GetEntitiesWeldFrom

Gets the weld-from entity type and weld-from entities for this cosmetic weld bead, which was created using weld geometry.

## Signature

```csharp
System.Object GetEntitiesWeldFrom(out System.Int32 EntType)
```

## Parameters

- `EntType` (System.Int32): Weld-from entity type as defined in swSelectType_e; i.e., either swSelFACES or swSelEDGES

## Return Value

Array of weld-from entities of faces or edges

## Availability

SOLIDWORKS 2105 FCS, Revision Number 23.0

## Examples

- [Insert Cosmetic Weld Bead Using Geometric Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cosmetic_Weld_Bead_Using_Geometric_Entities_Example_CSharp.htm)
- [Insert Cosmetic Weld Bead Using Geometric Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cosmetic_Weld_Bead_Using_Geometric_Entities_Example_VBNET.htm)
- [Insert Cosmetic Weld Bead Using Geometric Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Cosmetic_Weld_Bead_Using_Geometric_Entities_Example_VB.htm)

## See Also

- `ICosmeticWeldBeadFeatureData.SetEntitiesWeldFrom`
- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldTo`
- `ICosmeticWeldBeadFeatureData.SetEntitiesWeldTo`
