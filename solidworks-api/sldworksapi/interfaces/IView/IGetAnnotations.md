---
type: method
interface: IView
member: IGetAnnotations
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, drawings, ui]
---

# IView.IGetAnnotations

Gets the annotations in this view.

## Signature

```csharp
Annotation IGetAnnotations(System.Int32 NumAnnotations)
```

## Parameters

- `NumAnnotations` (System.Int32): Number of annotations

## Return Value

- in-process, unmanaged C++: Pointer to an array of annotations

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IView::GetAnnotationCount before calling this method to get the value for NumAnnotations.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IView.GetAnnotations`
- `IView.GetFirstAnnotation3`
