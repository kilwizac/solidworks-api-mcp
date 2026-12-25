---
type: property
interface: IMateInPlace
member: MateEntityType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMateInPlace.MateEntityType

Gets the type of entity in this Inplace mate.

## Signature

```csharp
System.Int32 MateEntityType(System.Int32 NIndex) {get;}
```

## Parameters

- `NIndex` (System.Int32): 0-based index associated with this entity

## Return Value

Type of entity as defined by swSelectType_e

## Remarks

To get the name of the entity, call IMateInPlace::MateEntity.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Component Names and Types for Inplace Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Component_Names_and_Types_for_Inplace_Mate_Example_VB.htm)
- [Get Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_CSharp.htm)
- [Get Mates (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VBNET.htm)
- [Get Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_Example_VB.htm)
