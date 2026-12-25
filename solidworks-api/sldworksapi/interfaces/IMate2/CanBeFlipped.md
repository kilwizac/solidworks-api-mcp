---
type: property
interface: IMate2
member: CanBeFlipped
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMate2.CanBeFlipped

Gets whether this distance or angle mate can be flipped.

## Signature

```csharp
System.Boolean CanBeFlipped {get;}
```

## Return Value

True if mate can be flipped, false if not

## Remarks

Use IMate2::Type to determine the type of mate.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Get Mate Definition (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Definition_Example_VB.htm)
- [Get Mates and Mate Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_CSharp.htm)
- [Get Mates and Mate Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VBNET.htm)
- [Get Mates and Mate Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VB.htm)

## See Also

- `IMate2.Flipped`
