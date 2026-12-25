---
type: method
interface: IBody2
member: GetFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.GetFaceCount

Gets the number of faces in this body.

## Signature

```csharp
System.Int32 GetFaceCount()
```

## Return Value

Number of faces

## Remarks

Call this method before calling IBody2::IGetFaces to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Process Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Process_Body_Example_CSharp.htm)
- [Process Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Process_Body_Example_VBNET.htm)
- [Process Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Process_Body_Example_VB.htm)
- [Fill Holes in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_CSharp.htm)
- [Fill Holes in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VBNET.htm)
- [Fill Holes in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VB.htm)

## See Also

- `IBody2.GetFirstFace`
- `IBody2.IGetFirstFace`
- `IBody2.EnumFaces`
- `IBody2.IDeleteFaces3`
- `IBody2.IDeleteBlends2`
- `IBody2.DeleteBlends2`
- `IBody2.GetFaces`
- `IBody2.IGetFaces`
