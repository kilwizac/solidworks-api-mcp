---
type: method
interface: IAnnotationView
member: IGetAnnotations
returns: Annotation
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [dimensions, documents, ui]
---

# IAnnotationView.IGetAnnotations

Obsolete. Superseded by IAnnotationView::GetAnnotations2.

## Signature

```csharp
Annotation IGetAnnotations(System.Int32 AnnotationCount)
```

## Parameters

- `AnnotationCount` (System.Int32): Number of annotations

## Return Value

- in-process, unmanaged C++: Pointer to an array of annotations

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IAnnotationView::AnnotationCount to get the value for AnnotationCount.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IAnnotationView.Annotations`
