---
type: method
interface: IBody2
member: DeleteBlends3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [documents, geometry]
---

# IBody2.DeleteBlends3

Removes a set of fillet faces from a temporary body and heals the body.

## Signature

```csharp
System.Boolean DeleteBlends3(System.Object FaceList, System.Boolean DoLocalCheck, System.Boolean UsePlanarCap)
```

## Parameters

- `FaceList` (System.Object): List of faces to delete
- `DoLocalCheck` (System.Boolean): True to perform a local check, false to not
- `UsePlanarCap` (System.Boolean): True to use planar caps, false to not (see Remarks)

## Return Value

True if the set of fillet faces are removed, false if not

## Remarks

Typically when deleting blends, an entire chain of blends is deleted. However, if only a few blends are deleted from a chain of blends and the UsePlanarCap parameter is not set to true, then the resultant body might be invalid.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Delete Blended Faces (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_CSharp.htm)
- [Delete Blended Faces (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_VBNET.htm)
- [Delete Blended Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Delete_Blended_Faces_Example_VB.htm)

## See Also

- `IBody2.IDeleteBlends3`
- `IBody2.DeleteFaces5`
