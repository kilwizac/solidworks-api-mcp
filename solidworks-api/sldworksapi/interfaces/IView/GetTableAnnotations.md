---
type: method
interface: IView
member: GetTableAnnotations
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [dimensions, drawings, ui]
---

# IView.GetTableAnnotations

Gets all of the table annotations on this drawing view.

## Signature

```csharp
System.Object GetTableAnnotations()
```

## Return Value

Array of table annotations

## Remarks

This method can be used to obtain the array of table annotations all at once instead of calling IView::GetFirstTableAnnotation and then repeatedly calling ITableAnnotation::GetNext to obtain the table annotations.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## Examples

- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)

## See Also

- `IView.GetTableAnnotationCount`
- `IView.IGetTableAnnotations`
