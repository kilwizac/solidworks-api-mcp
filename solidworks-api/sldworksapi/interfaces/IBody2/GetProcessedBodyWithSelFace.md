---
type: method
interface: IBody2
member: GetProcessedBodyWithSelFace
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IBody2.GetProcessedBodyWithSelFace

Gets a processed body.

## Signature

```csharp
System.Object GetProcessedBodyWithSelFace()
```

## Return Value

Body, which is a copy of the body for this part

## Remarks

This method requires that you preselect one or more faces.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Selected Faces on Processed Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_CSharp.htm)
- [Get Selected Faces on Processed Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_VBNET.htm)
- [Get Selected Faces on Processed Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Faces_on_Process_Body_Example_VB.htm)

## See Also

- `IBody2.GetProcessedBody2`
- `IBody2.IGetProcessedBodyWithSelFace`
- `IBody2.GetFirstSelectedFace`
- `IBody2.GetNextSelectedFace`
- `IBody2.GetSelectedFaces`
- `IBody2.IGetFirstSelectedFace`
- `IBody2.IGetNextSelectedFace`
- `IBody2.IGetSelectedFaces`
- `IBody2.GetSelectedFaceCount`
