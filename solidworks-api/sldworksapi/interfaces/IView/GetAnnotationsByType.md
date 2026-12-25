---
type: method
interface: IView
member: GetAnnotationsByType
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [dimensions, drawings, ui]
---

# IView.GetAnnotationsByType

Gets the annotations of the specified type in this view.

## Signature

```csharp
System.Object GetAnnotationsByType(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Annotation type as defined by swAnnotationType_e

## Return Value

Array of annotations

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2

## See Also

- `IView.GetAnnotations`
- `IView.GetFirstAnnotation3`
