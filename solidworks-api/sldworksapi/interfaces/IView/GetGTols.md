---
type: method
interface: IView
member: GetGTols
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetGTols

Gets all of the geometric tolerances on this drawing view.

## Signature

```csharp
System.Object GetGTols()
```

## Return Value

Array of geometric tolerances

## Remarks

Use this method to obtain the array of geometric tolerances all at once instead of calling IView::GetFirstGTOL and then repeatedly calling IGtol::GetNextGTOL to obtain the remaining geometric tolerances in the drawing view.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetGTolCount`
- `IView.IGetGTols`
