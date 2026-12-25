---
type: method
interface: IView
member: GetDisplayDimensions
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [dimensions, drawings, ui]
---

# IView.GetDisplayDimensions

Gets all of the display dimension on this drawing view.

## Signature

```csharp
System.Object GetDisplayDimensions()
```

## Return Value

Array of display dimensions

## Remarks

Use this method to obtain the array of display dimensions all at once instead of calling IView::GetFirstDisplayDimension5 and then repeatedly calling IDisplayDimension::GetNext5 to obtain the remaining display dimensions on this drawing view.

NOTE: Display dimensions are not the same as actual model dimensions.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `IView.GetDisplayDimensionCount`
- `IView.IGetDisplayDimensions`
