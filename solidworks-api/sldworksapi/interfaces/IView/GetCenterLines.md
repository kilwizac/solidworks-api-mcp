---
type: method
interface: IView
member: GetCenterLines
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetCenterLines

Gets all of the centerline annotations on this drawing view.

## Signature

```csharp
System.Object GetCenterLines()
```

## Return Value

Array of centerlines

## Remarks

Use this method to obtain the array of centerlines all at once instead of calling IView::GetFirstCenterLine and then repeatedly calling ICenterLine::GetNext to obtain the remaining centerlines in the drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetCenterLineCount`
- `IView.IGetCenterLines`
