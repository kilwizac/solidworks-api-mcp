---
type: method
interface: IPartDoc
member: GetBodies2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [core, parts, ui]
---

# IPartDoc.GetBodies2

Gets the bodies in this part.

## Signature

```csharp
System.Object GetBodies2(System.Int32 BodyType, System.Boolean BVisibleOnly)
```

## Parameters

- `BodyType` (System.Int32): Type of body as defined in swBodyType_e
- `BVisibleOnly` (System.Boolean): True gets only the visible bodies, false gets all of the bodies in the part

## Return Value

Array of bodies

## Remarks

This method:
- Only supports solid and sheet (surface) body types.
- May vary the order in which bodies are returned.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Bodies_Example_CPlusPlus_COM.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Set Body for View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Body_for_View_Example_CSharp.htm)
- [Set Body for Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Body_for_View_Example_VBNET.htm)
- [Set Body for Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Body_for_View_Example_VB.htm)

## See Also

- `IComponent2.GetBodies2`
- `IBodyFolder.GetBodies`
- `IBodyFolder.IGetBodies`
