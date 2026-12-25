---
type: method
interface: IView
member: GetAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, drawings, ui]
---

# IView.GetAnnotationCount

Gets the number of annotations in this view.

## Signature

```csharp
System.Int32 GetAnnotationCount()
```

## Return Value

Number of annotations

## Remarks

Call this method before IView::GetAnnotations to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IView.GetAnnotations`
