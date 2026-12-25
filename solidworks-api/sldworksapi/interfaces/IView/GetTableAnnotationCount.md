---
type: method
interface: IView
member: GetTableAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [dimensions, drawings, ui]
---

# IView.GetTableAnnotationCount

Gets the number of table annotations in this drawing view.

## Signature

```csharp
System.Int32 GetTableAnnotationCount()
```

## Return Value

Total number of table annotations on this drawing view

## Remarks

Call this method before calling IView::IGetTableAnnotations to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetTableAnnotations`
