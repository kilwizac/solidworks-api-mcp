---
type: method
interface: IFace2
member: GetLoopCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetLoopCount

Gets the number of loops in this face.

## Signature

```csharp
System.Int32 GetLoopCount()
```

## Return Value

Number of loops in this face

## Remarks

Call this method before calling IFace2::IGetLoops to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Get Loops (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Loops_Example_VB.htm)

## See Also

- `ILoop2`
- `IFace2.GetFirstLoop`
- `IFace2.IGetFirstLoop`
- `ILoop2.GetNext`
- `ILoop2.IGetNext`
- `IFace2.GetLoops`
- `IFace2.IGetLoops`
