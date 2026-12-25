---
type: method
interface: IModelDocExtension
member: GetAnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.GetAnnotationCount

Gets the number of annotations on this part.

## Signature

```csharp
System.Int32 GetAnnotationCount()
```

## Return Value

Number of annotations

## Remarks

Call this method before calling IModelDocExtension::IGetAnnotations.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IModelDocExtension.GetAnnotations`
- `IAnnotation`
- `IView.GetAnnotationCount`
- `IModelDocExtension.GetAnnotationsByType`
