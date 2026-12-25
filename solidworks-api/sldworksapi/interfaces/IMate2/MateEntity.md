---
type: method
interface: IMate2
member: MateEntity
returns: MateEntity2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IMate2.MateEntity

Gets an entity associated with a mate.

## Signature

```csharp
MateEntity2 MateEntity(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of the entity associated with the mate

## Return Value

Mate entity

## Remarks

To get the number of entities for this mate, call IMate2::GetMateEntityCount.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Get Mates and Mate Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_CSharp.htm)
- [Get Mates and Mate Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VBNET.htm)
- [Get Mates and Mate Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VB.htm)
