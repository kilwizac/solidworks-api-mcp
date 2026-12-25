---
type: method
interface: IModelDocExtension
member: GetAnnotationsByType
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2025 SP2
categories: [core, dimensions, ui]
---

# IModelDocExtension.GetAnnotationsByType

Gets the annotations of the specified type in this document.

## Signature

```csharp
System.Object GetAnnotationsByType(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Annotation type as defined by swAnnotationType_e (see Remarks)

## Return Value

Array of annotations

## Remarks

This method does not support swAnnotationType_e.swCThread for parts and assemblies, because in those models cosmetic threads are added as sub-features of holes, not annotations.

## Availability

SOLIDWORKS 2025 SP02, Revision Number 33.2

## See Also

- `IModelDocExtension.GetAnnotations`
- `IModelDocExtension.GetAnnotationCount`
- `IView.GetAnnotationsByType`
