---
type: method
interface: IAnnotationView
member: IGetViewRotation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [dimensions, documents, ui]
---

# IAnnotationView.IGetViewRotation

Gets the rotation matrix of the annotation view relative to the X-Y plane of the model.

## Signature

```csharp
System.Double IGetViewRotation()
```

## Return Value

- in-process, unmanaged C++: Pointer to an array of 9 doubles of the rotation matrix of the annotation view relative to the X-Y plane of the model

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IAnnotationView.GetViewRotation`
- `IAnnotation.GetPlane`
