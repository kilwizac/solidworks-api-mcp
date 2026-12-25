---
type: method
interface: IBody2
member: MakeOffset
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents, geometry]
---

# IBody2.MakeOffset

Creates a new temporary body by offsetting the selected surface body by the specified distance and in the specified direction.

## Signature

```csharp
Body2 MakeOffset(System.Double Distance, System.Boolean Direction)
```

## Parameters

- `Distance` (System.Double): Distance by which to offset the selected surface body
- `Direction` (System.Boolean):

  True to offset the selected surface body in the opposite direction, false to offset
  the surface body along the normal

## Return Value

Pointer to the newly created body

## Remarks

This method only supports surface bodies.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14

## Examples

- [Create Temporary Bodies by Offsetting Surface Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Bodies_by_Offsetting_Surface_Body_Example_CSharp.htm)
- [Create Temporary Bodies by Offsetting Surface Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Bodies_by_Offsetting_Surface_Body_Example_VBNET.htm)
- [Create Temporary Bodies By Offsetting a Surface Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Temporary_Bodies_by_Offsetting_Surface_Body_Example_VB.htm)
