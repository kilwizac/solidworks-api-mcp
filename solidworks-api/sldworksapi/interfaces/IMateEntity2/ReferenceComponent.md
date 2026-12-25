---
type: property
interface: IMateEntity2
member: ReferenceComponent
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
readonly: true
---

# IMateEntity2.ReferenceComponent

Gets the reference component for this mate entity.

## Signature

```csharp
Component2 ReferenceComponent {get;}
```

## Return Value

Component

## Remarks

The component instance tree of a subassembly is not loaded because a subassembly does not have a view of its own. Thus, this property returns Nothing or null if the Inplace mate is in a subassembly.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Edit Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Mate_Example_VB.htm)
- [Get Mate Definition (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mate_Definition_Example_VB.htm)
- [Get Mates and Mate Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_CSharp.htm)
- [Get Mates and Mate Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VBNET.htm)
- [Get Mates and Mate Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VB.htm)

## See Also

- `IMateEntity2.Reference`
- `IMateEntity2.ReferenceType2`
