---
type: method
interface: IView
member: GetFirstTableAnnotation2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP1
categories: [dimensions, drawings, ui]
---

# IView.GetFirstTableAnnotation2

Gets the first table annotation in this view.

## Signature

```csharp
System.Object GetFirstTableAnnotation2()
```

## Return Value

First table annotation

## Remarks

This method obsoletes IView::GetFirstTableAnnotation by supporting inactive sheets.

## Availability

SOLIDWORKS 2025 SP01, Revision Number 33.1

## Examples

- [Get Table Annotation and Contents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table_Annotation_and_Contents_Example_VB.htm)

## See Also

- `IView.GetTableAnnotations`
- `ITableAnnotation.GetNext`
