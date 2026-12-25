---
type: method
interface: IModelDocExtension
member: IGetAnnotations
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.IGetAnnotations

Gets the annotations on this model.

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

Call IModelDocExtension::GetAnnotationCount before calling this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.GetAnnotations`
